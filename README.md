This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Contact email

The contact form tries [Resend](https://resend.com) first. If Resend is not configured or rejects the message, it tries [FormSubmit](https://formsubmit.co) directly from the visitor's browser so the server does not need outbound access to FormSubmit. FormSubmit sends an activation email the first time it is used; confirm that email in the `CONTACT_EMAIL` inbox before expecting messages to arrive.

For Resend, copy `.env.example` to `.env.local`, then configure:

- `RESEND_API_KEY`: a real API key from your Resend account, not the example placeholder.
- `CONTACT_EMAIL`: the inbox that should receive portfolio messages.
- `CONTACT_FROM`: a sender address verified in Resend. `Portfolio Donatien <onboarding@resend.dev>` can be used for testing, but Resend restricts test sending to the account's verified recipient. To deliver to another inbox in production, verify a domain in Resend and use an address on that domain.

Restart the local server after changing `.env.local`. For a deployed site, add the same variables to the hosting provider's environment settings and redeploy. A message is only reported as sent when the selected provider confirms it; a missing FormSubmit activation or a delivery failure is reported as an error instead. The browser must also be able to connect to FormSubmit for the fallback to work.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
