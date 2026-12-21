import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Enquiry submitted | Wintech Elevators",
  description: "Your enquiry has been submitted successfully.",
};

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <section className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <Link href="/" aria-label="Wintech Elevators home" className="mx-auto inline-flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-engineering text-white">
            <Building2 size={21} />
          </span>
          <span className="text-sm font-extrabold tracking-tight text-navy">
            WINTECH<span className="text-engineering">.</span>
          </span>
        </Link>

        <div className="mx-auto mt-10 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={34} aria-hidden="true" />
        </div>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-navy">
          Thank you for your enquiry!
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Your response has been submitted successfully. Our team will contact you soon.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-xl bg-navy px-5 text-sm font-bold text-white transition hover:bg-slate-700"
        >
          Return to home
        </Link>
      </section>
    </main>
  );
}
