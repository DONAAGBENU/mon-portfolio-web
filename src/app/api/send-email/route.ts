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

export async function POST(request: NextRequest) {
  try {
    const rawApiKey = (process.env.RESEND_API_KEY || '').trim()
    const hasResendKey =
      rawApiKey.length > 0 &&
      rawApiKey !== 'your_resend_api_key_here' &&
      rawApiKey.startsWith('re_')

    const to = process.env.CONTACT_EMAIL || 'donaagbenu2000@gmail.com'
    
    // Default to onboarding@resend.dev if unconfigured or pointing to example.com
    let from = process.env.CONTACT_FROM || 'Portfolio Donatien <onboarding@resend.dev>'
    if (from.includes('example.com')) {
      from = 'Portfolio Donatien <onboarding@resend.dev>'
    }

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
      ? `[Portfolio] ${subject} — de ${name}`
      : `[Portfolio] Nouveau message de ${name}`

    // 1. Try Resend if a valid API key is present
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
            message: 'Votre message a été envoyé avec succès à Donatien AGBENU !',
          })
        }

        console.warn('Resend error, attempting fallback to FormSubmit:', result.error)
      } catch (resendErr) {
        console.warn('Resend exception, attempting fallback:', resendErr)
      }
    }

    // 2. Direct fallback to FormSubmit (works with zero API key directly to donaagbenu2000@gmail.com)
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 9000)

      const formSubmitUrl = `https://formsubmit.co/ajax/${encodeURIComponent(to)}`
      const fallbackResp = await fetch(formSubmitUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Referer': request.nextUrl.origin || 'http://localhost:3000',
          'Origin': request.nextUrl.origin || 'http://localhost:3000',
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: emailSubject,
          message: `Nouveau message depuis le portfolio:\n\nNom: ${name}\nEmail: ${email}\nSujet: ${subject || 'Non spécifié'}\n\nMessage:\n${message}`,
        }),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)
      const fallbackData = await fallbackResp.json().catch(() => ({}))

      if (fallbackResp.ok && (fallbackData.success === 'true' || fallbackData.success === true)) {
        return NextResponse.json({
          success: true,
          provider: 'formsubmit',
          message: 'Votre message a bien été transmis à Donatien AGBENU !',
        })
      }

      // If FormSubmit asks for activation:
      if (typeof fallbackData.message === 'string' && fallbackData.message.toLowerCase().includes('activation')) {
        return NextResponse.json({
          success: true,
          provider: 'formsubmit-pending',
          message: 'Message transmis ! Un email de confirmation a été envoyé à Donatien pour valider la boîte de réception.',
        })
      }
    } catch (fallbackErr) {
      console.error('Fallback error:', fallbackErr)
    }

    // 3. Fallback info for frontend if direct network delivery failed
    const mailtoLink = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(
      `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`

    return NextResponse.json(
      {
        error: 'Impossible d’expédier le message automatiquement pour l’instant.',
        fallbackMailto: mailtoLink,
      },
      { status: 502 }
    )
  } catch (error) {
    console.error('API send-email error:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur lors du traitement de l’envoi.' },
      { status: 500 }
    )
  }
}
