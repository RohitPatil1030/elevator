# Enquiry form setup

The customer enquiry form sends email from the server through Resend to `INQUIRY_TO_EMAIL`. The recipient and Resend credentials are not included in the website bundle. If Supabase is configured, the form also saves an enquiry copy.

Configure email delivery without SMTP:

1. Create a Resend account, verify a domain you control, and create an API key in the Resend dashboard.
2. Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (an address on the verified domain), and `INQUIRY_TO_EMAIL` in `.env.local` for local development and as server-side environment variables in production. Never prefix these values with `NEXT_PUBLIC_`.
3. Restart the development server after editing `.env.local`; redeploy after changing production variables.

If enquiry copies are also wanted in Supabase, apply `supabase/migrations/20261220203239_contact_inquiries.sql`, `supabase/migrations/20261220211600_add_inquiry_details.sql`, and `supabase/migrations/20261221153000_add_structured_inquiry_address.sql` in order, then set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Supabase copies are stored in `public.contact_inquiries`; visitors can submit enquiries but cannot read submissions. Review copies in the Supabase Dashboard. There are no client or owner portal accounts or project records.
