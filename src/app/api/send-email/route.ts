import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function asText(value: unknown, max = 5000) {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, max)
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function createMailto(to: string, subject: string, name: string, email: string, message: string) {
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  )}`
}

export async function POST(request: NextRequest) {
  try {
    const rawApiKey = (process.env.RESEND_API_KEY || '').trim()
    const to = process.env.CONTACT_EMAIL || 'donaagbenu2000@gmail.com'
    const from = process.env.CONTACT_FROM?.trim() || 'Portfolio Donatien <onboarding@resend.dev>'

    const body = await request.json()
    const name = asText(body.name, 120)
    const email = asText(body.email, 200)
    const subject = asText(body.subject, 200)
    const message = asText(body.message, 8000)

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Tous les champs requis doivent être remplis.' },
        { status: 400 }
      )
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: 'L’adresse email n’est pas valide.' },
        { status: 400 }
      )
    }

    const emailSubject = subject
      ? `[Portfolio] ${subject.replace(/[\r\n]+/g, ' ')} — de ${name.replace(/[\r\n]+/g, ' ')}`
      : `[Portfolio] Nouveau message de ${name.replace(/[\r\n]+/g, ' ')}`
    const mailto = createMailto(to, emailSubject, name, email, message)

    if (!EMAIL_RE.test(to)) {
      console.error('Email delivery is not configured: CONTACT_EMAIL is invalid.')
      return NextResponse.json(
        { error: 'La réception des messages est mal configurée. Merci de me contacter directement par email.', fallbackMailto: mailto },
        { status: 503 }
      )
    }

    const hasResendKey =
      rawApiKey.startsWith('re_') &&
      rawApiKey !== 'your_resend_api_key_here' &&
      !/^re_x+$/i.test(rawApiKey)

    if (hasResendKey) {
      try {
        const resend = new Resend(rawApiKey)
        const safeName = escapeHtml(name)
        const safeEmail = escapeHtml(email)
        const safeSubject = escapeHtml(subject)
        const safeMessage = escapeHtml(message).replace(/\n/g, '<br>')

        const result = await resend.emails.send({
          from,
          to,
          replyTo: email,
          subject: emailSubject,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #17211d; max-width: 600px; margin: 0 auto; padding: 24px 16px; background: #ffffff;">
              <div style="border-bottom: 2px solid #a8472d; padding-bottom: 12px; margin-bottom: 20px;">
                <span style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #a8472d; font-weight: 700;">
                  Message depuis votre Portfolio Web
                </span>
                <h2 style="font-size: 22px; color: #17211d; margin: 8px 0 0 0;">
                  ${safeName} vous a envoyé un message
                </h2>
              </div>

              <div style="background: #f5f5f0; padding: 16px 18px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #a8472d;">
                <p style="margin: 0 0 8px; font-size: 14px;"><strong>Expéditeur :</strong> ${safeName}</p>
                <p style="margin: 0 0 8px; font-size: 14px;"><strong>Email :</strong> <a href="mailto:${safeEmail}" style="color: #a8472d; font-weight: 600;">${safeEmail}</a></p>
                ${safeSubject ? `<p style="margin: 0; font-size: 14px;"><strong>Sujet :</strong> ${safeSubject}</p>` : ''}
              </div>

              <div style="margin-bottom: 24px;">
                <p style="margin: 0 0 8px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #58635d; font-weight: 600;">Message :</p>
                <div style="background: #ffffff; padding: 18px; border: 1px solid #e1e3dd; border-radius: 8px; line-height: 1.65; font-size: 15px; color: #26352d;">
                  ${safeMessage}
                </div>
              </div>

              <div style="border-top: 1px solid #e1e3dd; padding-top: 16px; font-size: 13px; color: #58635d; line-height: 1.5;">
                <p style="margin: 0;">💡 <em>Vous pouvez répondre directement à cet email pour contacter ${safeName} (${safeEmail}).</em></p>
              </div>
            </div>
          `,
        })

        if (!result.error) {
          return NextResponse.json({
            success: true,
            provider: 'resend',
            message: 'Votre message a été accepté par le service email et envoyé à Donatien AGBENU.',
          })
        }

        console.error('Resend email delivery failed; requesting browser fallback:', result.error)
      } catch (error) {
        console.error('Resend request failed; requesting browser fallback:', error)
      }
    } else {
      console.warn('Resend API key missing or placeholder; requesting browser fallback.')
    }

    return NextResponse.json(
      {
        error: 'La configuration email automatique est indisponible. Tentative d’envoi direct depuis votre navigateur…',
        retryWithBrowser: true,
        fallbackMailto: mailto,
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('API send-email error:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur lors du traitement de l’envoi.' },
      { status: 500 }
    )
  }
}
