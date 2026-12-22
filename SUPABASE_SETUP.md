# Enquiry form setup

The customer enquiry form sends email from the server through Gmail to `wintechelevators22@gmail.com`. Gmail credentials are only used by the server route and are not included in the website bundle. If Supabase is configured, the form also saves an enquiry copy.

Configure Gmail SMTP email delivery:

1. Enable 2-Step Verification on `wintechelevators22@gmail.com` and create a Google App Password for that account.
2. Set `INQUIRY_GMAIL_APP_PASSWORD` in `.env.local` for local development and as a server-side environment variable in Vercel for the live site, then redeploy. The password cannot safely be used directly in browser code.
3. Restart the development server after editing `.env.local`. If the hosting platform blocks SMTP connections, Gmail SMTP cannot send from that platform.

If enquiry copies are also wanted in Supabase, apply `supabase/migrations/20261220203239_contact_inquiries.sql`, `supabase/migrations/20261220211600_add_inquiry_details.sql`, and `supabase/migrations/20261221153000_add_structured_inquiry_address.sql` in order, then set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Supabase copies are stored in `public.contact_inquiries`; visitors can submit enquiries but cannot read submissions. Review copies in the Supabase Dashboard. There are no client or owner portal accounts or project records.
