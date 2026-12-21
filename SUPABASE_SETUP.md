# Enquiry form setup

The customer enquiry form sends directly from the server to the `INQUIRY_TO_EMAIL` address (`wintechelevator22@gmail.com`). The recipient address is not included in the website bundle. If Supabase is configured, the form also saves an enquiry copy.

The API can send through Gmail SMTP when `INQUIRY_GMAIL_ADDRESS` and `INQUIRY_GMAIL_APP_PASSWORD` are set. This works locally and in production environments that allow outbound SMTP on port 465:

1. Enable 2-Step Verification on the Gmail account and create an App Password in your Google Account security settings.
2. Set `INQUIRY_GMAIL_ADDRESS`, `INQUIRY_GMAIL_APP_PASSWORD`, and `INQUIRY_TO_EMAIL` in `.env.local` for local development, or as server-side environment variables in your production hosting settings. Use the App Password, not your regular Google password.
3. Restart the development server after editing `.env.local` and redeploy after changing production variables. Keep the App Password private and never prefix it with `NEXT_PUBLIC_`.

If your production host blocks outbound SMTP, use Cloudflare Email Sending instead:

1. Enable Cloudflare Email Sending for a domain you control and choose a sender address on that verified domain.
2. Set `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN` (with Email Sending Write permission), `INQUIRY_FROM_EMAIL`, and `INQUIRY_TO_EMAIL` as server-side environment variables in your deployment environment. Never prefix these with `NEXT_PUBLIC_` or expose the API token.

If enquiry copies are also wanted in Supabase, apply `supabase/migrations/20261220203239_contact_inquiries.sql`, `supabase/migrations/20261220211600_add_inquiry_details.sql`, and `supabase/migrations/20261221153000_add_structured_inquiry_address.sql` in order, then set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Supabase copies are stored in `public.contact_inquiries`; visitors can submit enquiries but cannot read submissions. Review copies in the Supabase Dashboard. There are no client or owner portal accounts or project records.
