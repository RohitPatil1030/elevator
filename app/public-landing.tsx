import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronRight,
  Phone,
  ShieldCheck,
  Siren,
  Wrench,
} from "lucide-react";
import { ContactForm } from "./contact-form";

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-engineering text-white shadow-sm shadow-blue-200">
        <Building2 size={20} strokeWidth={2.2} />
      </div>
      <div className="leading-tight">
        <div className="text-[15px] font-extrabold tracking-tight text-navy">
          WINTECH<span className="text-engineering">.</span>
        </div>
        <div className="text-[9px] font-bold uppercase tracking-[0.19em] text-slate-400">
          Elevators
        </div>
      </div>
    </div>
  );
}

const services = [
  {
    icon: <Building2 size={20} />,
    title: "Passenger elevators",
    description: "Lift solutions for residential buildings, offices, and commercial properties.",
  },
  {
    icon: <Wrench size={20} />,
    title: "Maintenance and AMC",
    description: "Planned maintenance and service support to help keep your elevator dependable.",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "Safety and modernisation",
    description: "Safety upgrades, documentation, and practical guidance for existing lifts.",
  },
];

function HolidayElevator() {
  return (
    <svg
      className="holiday-elevator"
      viewBox="0 0 400 320"
      fill="none"
      aria-hidden="true"
    >
      <g className="holiday-sparkle holiday-sparkle-one" fill="#b28b43">
        <path d="M56 92c3-10 4-10 7 0 2 7 4 9 11 11-7 2-9 4-11 11-3 10-4 10-7 0-2-7-4-9-11-11 7-2 9-4 11-11Z" />
        <path d="M331 52c2-7 3-7 5 0 2 5 3 6 8 8-5 2-6 3-8 8-2 7-3 7-5 0-2-5-3-6-8-8 5-2 6-3 8-8Z" />
        <path d="M344 230c2-7 3-7 5 0 2 5 3 6 8 8-5 2-6 3-8 8-2 7-3 7-5 0-2-5-3-6-8-8 5-2 6-3 8-8Z" />
      </g>
      <g className="holiday-sparkle holiday-sparkle-two" fill="#2453ad">
        <circle cx="87" cy="169" r="3" />
        <circle cx="311" cy="112" r="3.5" />
        <circle cx="91" cy="244" r="2.5" />
        <circle cx="287" cy="268" r="2.5" />
      </g>
      <g className="holiday-rails" stroke="#2453ad" strokeWidth="7" strokeLinecap="round">
        <path d="M155 35v42M245 35v42M155 248v39M245 248v39" />
      </g>
      <g stroke="#d0ad68" strokeWidth="2" strokeLinecap="round">
        <path d="m155 45 8-7m-8 20 8-7m74-6 8-7m-8 20 8-7m-82 186 8-7m-8 20 8-7m66-6 8-7m-8 20 8-7" />
      </g>
      <g className="holiday-lift">
        <path
          d="M130 75h140l12 16v139l-12 15H130l-12-15V91l12-16Z"
          fill="#2453ad"
          stroke="#173d87"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path d="M148 81h104v11H148z" fill="#b28b43" stroke="#f1dfb8" strokeWidth="3" />
        <path d="M127 105h146M127 222h146" stroke="#d2b16f" strokeWidth="5" strokeLinecap="round" />
        <path d="M142 112h116v103H142z" fill="#f3eddf" stroke="#b28b43" strokeWidth="5" />
        <path className="holiday-door-left" d="M149 119h51v89h-51z" fill="#b28b43" />
        <path className="holiday-door-right" d="M200 119h51v89h-51z" fill="#d2b16f" />
        <path d="M200 119v89" stroke="#f3eddf" strokeWidth="4" />
        <path d="m162 190 24-31m28 30 20-25" stroke="#f3eddf" strokeWidth="4" strokeLinecap="round" opacity=".8" />
        <path d="M276 140v43" stroke="#f1dfb8" strokeWidth="3" strokeLinecap="round" />
        <path d="m270 150 6-8 6 8m-12 22 6 8 6-8" stroke="#f1dfb8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M131 240h138v8H131z" fill="#b28b43" />
      </g>
    </svg>
  );
}

export function PublicLanding() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" aria-label="Wintech Elevators home"><Logo /></a>
          <nav className="flex items-center gap-4 sm:gap-7" aria-label="Main navigation">
            <a href="#services" className="text-xs font-bold text-slate-500 transition hover:text-engineering">Services</a>
            <a href="#maintenance" className="hidden text-xs font-bold text-slate-500 transition hover:text-engineering sm:inline">Maintenance</a>
            <a href="#safety" className="hidden text-xs font-bold text-slate-500 transition hover:text-engineering md:inline">Safety</a>
            <a href="#contact" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-navy px-3.5 text-xs font-bold text-white transition hover:bg-slate-700">
              <Phone size={14} /> Contact us
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="holiday-greeting" aria-labelledby="holiday-title">
          <div className="holiday-card">
            <div className="holiday-copy">
              <span className="holiday-kicker">A little holiday magic from</span>
              <h1 id="holiday-title">Christmas Greetings</h1>
              <p>Wishing you a season filled with joy, warmth, and bright beginnings.</p>
            </div>
            <HolidayElevator />
            <div className="holiday-signoff">
              <span className="holiday-rule" />
              <p>Wintech Elevators</p>
              <span className="holiday-rule" />
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-navy text-white">
          <div className="absolute -right-36 -top-40 h-[480px] w-[480px] rounded-full border-[70px] border-white/[0.035]" />
          <div className="absolute bottom-[-250px] right-[22%] h-[460px] w-[460px] rounded-full border border-white/[0.08]" />
          <div className="relative mx-auto grid max-w-[1240px] gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-24">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-bold text-blue-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> LIFT INSTALLATION AND SERVICE
              </div>
              <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[58px]">
                A smoother ride.<br /><span className="text-blue-400">A safer building.</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Elevator installation, maintenance, and safety support for homes, residential communities, and commercial buildings.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-engineering px-5 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500">
                  Contact our team <ArrowRight size={16} />
                </a>
                <a href="#services" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-bold text-white transition hover:bg-white/10">
                  Explore our services
                </a>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-300">
                <span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-emerald-400" /> Safety-focused service</span>
                <span className="inline-flex items-center gap-2"><Siren size={15} className="text-amber-400" /> Support for your building</span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="rounded-[28px] border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur sm:p-6">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold uppercase tracking-[0.15em] text-slate-300">Elevator services</div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300"><Building2 size={18} /></div>
                </div>
                <div className="mt-5 space-y-3">
                  {[
                    { icon: <ArrowRight size={17} />, name: "New installations", note: "Residential and commercial" },
                    { icon: <Activity size={17} />, name: "Maintenance and AMC", note: "Discuss your requirements with us" },
                    { icon: <Siren size={17} />, name: "Safety and service", note: "Support for existing elevators" },
                  ].map((item) => (
                    <a key={item.name} href="#services" className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-navy/50 p-4 transition hover:border-blue-400/50 hover:bg-white/[0.08]">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">{item.icon}</div>
                      <div className="min-w-0 flex-1"><div className="text-sm font-bold">{item.name}</div><div className="mt-1 text-xs text-slate-400">{item.note}</div></div>
                      <ChevronRight size={16} className="text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-white" />
                    </a>
                  ))}
                </div>
                <a href="#contact" className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white text-sm font-extrabold text-navy transition hover:bg-blue-50">
                  <Phone size={16} className="text-engineering" /> Get in touch
                </a>
                <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-white">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300"><CheckCircle2 size={17} /></div>
                  <div><div className="text-xs font-extrabold">Care at every stage</div><div className="mt-0.5 text-[10px] text-slate-400">Installation to maintenance</div></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto mb-8 max-w-xl text-center">
            <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-engineering">What we do</div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Elevator services for your building</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Tell us about your requirements and our team will share suitable options and details.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-engineering">{service.icon}</div>
                <h3 className="mt-4 text-lg font-extrabold text-navy">{service.title}</h3>
                <p className="mt-2 min-h-[48px] text-xs leading-5 text-slate-500">{service.description}</p>
                <a href="#contact" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-engineering hover:text-blue-800">Ask us about this <ArrowRight size={13} /></a>
              </article>
            ))}
          </div>
        </section>

        <section id="maintenance" className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-engineering">Maintenance and AMC</div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy">Service plans discussed with you</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                AMC arrangements are made directly with our team. Contact us with your elevator and building requirements; the owner will share the relevant details after speaking with you.
              </p>
            </div>
            <a href="#contact" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-bold text-navy hover:border-blue-200 hover:text-engineering">
              Ask about maintenance <ArrowRight size={15} />
            </a>
          </div>
        </section>

        <section id="safety" className="mx-auto flex max-w-[1240px] flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><BadgeCheck size={20} /></div>
            <div><h2 className="text-sm font-extrabold text-navy">Safety, built into every handover</h2><p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500">Ask us about inspection documents, shaft clearances, warranty information, and safety upgrades for your elevator.</p></div>
          </div>
          <a href="#contact" className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl bg-navy px-4 text-xs font-bold text-white hover:bg-slate-700"><Phone size={14} /> Contact our team</a>
        </section>

        <section id="contact" className="border-t border-slate-200 bg-white">
          <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-engineering">Call us</div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy">Speak with our team</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Prefer to talk directly? Call us and our team will be happy to help.</p>
              <a href="tel:8487815361" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-bold text-navy transition hover:border-blue-200 hover:text-engineering">
                <Phone size={16} aria-hidden="true" />
                Call us: 8487815361
              </a>
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-engineering">Customer enquiry</div>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy">Send an enquiry</h2>
              <p className="mt-2 mb-4 text-sm leading-6 text-slate-500">Tell us about your building and the service you need. Our team will follow up and share the relevant details after speaking with you. No prices are listed on this website.</p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-2"><Logo /><span className="ml-2 hidden h-4 w-px bg-slate-200 sm:block" /><span className="hidden sm:inline">Elevator installation and service.</span></div>
          <div>© {new Date().getFullYear()} Wintech Elevators</div>
        </div>
      </footer>
    </>
  );
}
