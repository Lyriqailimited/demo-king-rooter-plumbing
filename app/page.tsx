import VoiceWidget from "@/components/VoiceWidget";

const SERVICES = [
  {
    title: "Drain Cleaning & Camera Inspection",
    desc: "Cabling, hydro jetting, and in-line cameras. We clear the toughest clogs same day — and show you what caused them.",
    icon: "drain",
  },
  {
    title: "Water Heater Install & Repair",
    desc: "Conventional and tankless. Sized right, installed fast, guaranteed. If it heats your water, we handle it.",
    icon: "heater",
  },
  {
    title: "Sewer Repair & Pipe Lining",
    desc: "Trenchless Nu-Flow technology, full sewer scope inspections, and complete replacement when lining won't cut it.",
    icon: "sewer",
  },
  {
    title: "Emergency Plumbing — 7 Days",
    desc: "Water flooding your basement at 2 AM? We answer. Same-day dispatch, every day of the week.",
    icon: "emergency",
  },
  {
    title: "Leak Detection & Repair",
    desc: "Pinpoint leaks without tearing up your walls. Precision equipment, minimal disruption, permanent fix.",
    icon: "leak",
  },
  {
    title: "Water Line Repair & Replacement",
    desc: "Main breaks, low pressure, discolored water. We diagnose the source — not the symptom.",
    icon: "waterline",
  },
];

const TRUST_STATS = [
  { value: "711", label: "Google Reviews" },
  { value: "4.7★", label: "Average Rating" },
  { value: "17+", label: "Years Serving Denver" },
  { value: "50+", label: "Years Combined Exp." },
];

function ServiceIcon({ type }: { type: string }) {
  const cls = "w-8 h-8";
  switch (type) {
    case "drain":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={cls}>
          <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 6v10l6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="16" r="3" fill="currentColor" opacity="0.2" />
        </svg>
      );
    case "heater":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={cls}>
          <rect x="8" y="4" width="16" height="24" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 20c0-2 2-3 2-5s-2-3-2-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16 20c0-2 2-3 2-5s-2-3-2-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M20 20c0-2 2-3 2-5s-2-3-2-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "sewer":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={cls}>
          <path d="M4 16h8v-6h8v6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="16" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20" cy="10" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 18v10M20 12v14" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    case "emergency":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={cls}>
          <path d="M17 2L5 18h11l-2 12 12-16H15l2-12z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M17 2L5 18h11l-2 12 12-16H15l2-12z" fill="currentColor" opacity="0.15" />
        </svg>
      );
    case "leak":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={cls}>
          <path d="M16 3l8 10a10 10 0 11-16 0l8-10z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 3l8 10a10 10 0 11-16 0l8-10z" fill="currentColor" opacity="0.1" />
          <circle cx="14" cy="18" r="2" fill="currentColor" opacity="0.3" />
        </svg>
      );
    case "waterline":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={cls}>
          <path d="M4 10h24M4 16h24M4 22h24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="22" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="16" cy="22" r="3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    default:
      return null;
  }
}

function CrownIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 24" fill="none" className={className}>
      <path
        d="M4 20L8 8l8 6 8-12 8 12 8-6 4 12H4z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M4 20L8 8l8 6 8-12 8 12 8-6 4 12H4z" fill="currentColor" opacity="0.15" />
      <circle cx="8" cy="8" r="2" fill="currentColor" />
      <circle cx="24" cy="2" r="2" fill="currentColor" />
      <circle cx="40" cy="8" r="2" fill="currentColor" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
      <path
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MicIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
      <path d="M19 10v2a7 7 0 01-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* ═══════ HERO ═══════ */}
      <section className="hero-blueprint relative flex min-h-screen items-center px-6 py-20 lg:px-12">
        <div className="watermark-711" aria-hidden="true">711</div>

        <svg className="crown-accent" width="240" height="120" viewBox="0 0 48 24" aria-hidden="true">
          <path
            d="M4 20L8 8l8 6 8-12 8 12 8-6 4 12H4z"
            stroke="#C9A227"
            strokeWidth="0.5"
            fill="none"
          />
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr,auto]">
            <div>
              <div className="delay-1 mb-6 flex animate-slide-up items-center gap-4 opacity-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/kingrooterandplumbing.com/wp-content/uploads/2025/08/logo-kingrooter-contact.webp"
                  alt="King Rooter & Plumbing"
                  className="h-14 w-auto drop-shadow-lg"
                />
                <div className="h-10 w-px bg-gold/30" />
                <span className="font-body text-sm italic text-white/50">
                  Master Plumber &middot; Denver, CO
                </span>
              </div>

              <h1 className="delay-2 animate-slide-up font-display text-5xl font-700 uppercase leading-[0.95] tracking-tight text-white opacity-0 sm:text-6xl md:text-7xl lg:text-8xl">
                Denver&apos;s
                <br />
                <span className="shimmer-text">Most Reviewed</span>
                <br />
                Plumber
              </h1>

              <p className="delay-3 mt-8 max-w-lg animate-slide-up font-body text-lg leading-relaxed text-white/50 opacity-0 md:text-xl">
                Jeff Lane has been fixing Denver&apos;s pipes since 2007.
                Same-day service. Straight pricing. No surprises — just fixed.
              </p>

              <div className="delay-4 mt-6 flex animate-slide-up items-center gap-6 opacity-0">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="h-4 w-4 text-gold" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                      </svg>
                    ))}
                  </div>
                  <span className="font-display text-sm font-600 text-gold">4.7</span>
                  <span className="font-body text-sm text-white/40">from 711 reviews</span>
                </div>
              </div>

              <div className="delay-5 mt-10 flex animate-slide-up flex-wrap items-center gap-4 opacity-0">
                <a
                  href="tel:+13039492593"
                  className="group inline-flex items-center gap-3 bg-gold px-8 py-4 font-display text-base font-700 uppercase tracking-wider text-navy-950 transition-all hover:bg-gold-light hover:shadow-[0_0_40px_rgba(201,162,39,0.3)]"
                >
                  <PhoneIcon className="h-5 w-5 transition-transform group-hover:rotate-12" />
                  (303) 949-2593
                </a>
                <a
                  href="#ai-receptionist"
                  className="inline-flex items-center gap-3 border-2 border-white/10 px-8 py-4 font-display text-base font-600 uppercase tracking-wider text-white transition-all hover:border-gold/40 hover:bg-white/5"
                >
                  <MicIcon className="h-5 w-5 text-gold" />
                  Talk to Our AI
                </a>
              </div>

              <div className="delay-6 mt-8 animate-slide-up opacity-0">
                <div className="inline-flex items-center gap-2 font-body text-sm text-white/30">
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                  Emergency service available right now
                </div>
              </div>
            </div>

            <div className="delay-3 hidden animate-slide-in-right opacity-0 lg:block">
              <div className="relative">
                <div className="flex flex-col gap-6">
                  {TRUST_STATS.map((stat) => (
                    <div key={stat.label} className="flex items-baseline gap-4">
                      <span className="font-display text-5xl font-700 text-gold xl:text-6xl">
                        {stat.value}
                      </span>
                      <span className="font-body text-sm uppercase tracking-widest text-white/30">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="font-body text-xs uppercase tracking-[0.3em] text-white/20">Scroll</span>
            <div className="h-8 w-px bg-gradient-to-b from-gold/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* ═══════ DIAGONAL DIVIDER ═══════ */}
      <div className="slash-divider" />

      {/* ═══════ SERVICES ═══════ */}
      <section className="grain relative bg-cream px-6 py-24 lg:py-32">
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-16 max-w-2xl">
            <CrownIcon className="mb-4 h-6 w-12 text-gold" />
            <h2 className="font-display text-4xl font-700 uppercase tracking-tight text-navy-900 md:text-5xl lg:text-6xl">
              Full-Service Plumbing
            </h2>
            <p className="mt-4 font-body text-lg text-navy-800/60 md:text-xl">
              From a dripping faucet to a full sewer replacement — one call
              covers it all. Free estimates on every job.
            </p>
          </div>

          <div className="pipe-grid grid gap-4 lg:grid-cols-2">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="service-card flex gap-5 rounded-none border-l-0 bg-white p-6 shadow-sm lg:p-8"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-navy-900/5 text-navy-700">
                  <ServiceIcon type={service.icon} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-600 uppercase tracking-wide text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 font-body text-base leading-relaxed text-navy-800/50">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t-2 border-navy-900/10 pt-8">
            {["Free Estimates", "Same-Day Service", "10% Off (up to $200)", "Emergency 7 Days/Week"].map(
              (offer) => (
                <div key={offer} className="flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 bg-gold" />
                  <span className="font-body text-sm font-500 text-navy-800/60">{offer}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ═══════ DIAGONAL DIVIDER ═══════ */}
      <div className="slash-divider-reverse" />

      {/* ═══════ TRUST / PROOF ═══════ */}
      <section className="relative overflow-hidden bg-navy-950 px-6 py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(45deg, transparent 48%, #C9A227 49%, #C9A227 51%, transparent 52%)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-20 text-center">
            <CrownIcon className="mx-auto mb-4 h-6 w-12 text-gold" />
            <h2 className="font-display text-4xl font-700 uppercase tracking-tight text-white md:text-5xl lg:text-6xl">
              Trust Built Over{" "}
              <span className="shimmer-text">17 Years</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-body text-lg italic text-white/40">
              We don&apos;t run ads. We earn referrals. Here&apos;s what
              showing up on time for 17 years looks like.
            </p>
          </div>

          {/* Mobile stats (hidden on lg) */}
          <div className="mb-16 grid grid-cols-2 gap-8 lg:hidden">
            {TRUST_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl font-700 text-gold sm:text-5xl">{stat.value}</div>
                <div className="mt-1 font-body text-xs uppercase tracking-widest text-white/30">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { badge: "Master Plumber License", detail: "#MP-00600245" },
              { badge: "BBB Accredited", detail: "A+ Rating" },
              { badge: "HomeAdvisor", detail: "Best of Award" },
              { badge: "Locally Owned", detail: "Since 2007" },
            ].map((item) => (
              <div
                key={item.badge}
                className="trust-badge flex flex-col items-center gap-3 border border-white/5 bg-white/[0.02] p-6 text-center"
              >
                <ShieldIcon />
                <div>
                  <p className="font-display text-sm font-600 uppercase tracking-wider text-gold">
                    {item.badge}
                  </p>
                  <p className="mt-0.5 font-body text-xs text-white/40">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-white/5 pt-8 text-center">
            <p className="font-body text-sm italic text-white/30">
              &ldquo;Jeff and his crew showed up same day, diagnosed the
              problem in 20 minutes, and had it fixed by lunch. This is
              the only plumber I&apos;ll ever call.&rdquo;
            </p>
            <p className="mt-3 font-display text-xs font-600 uppercase tracking-widest text-gold/60">
              — Verified Google Review
            </p>
          </div>
        </div>
      </section>

      {/* ═══════ AI RECEPTIONIST ═══════ */}
      <section id="ai-receptionist" className="relative bg-cream px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <span className="mb-2 inline-block font-display text-xs font-600 uppercase tracking-[0.3em] text-gold">
                Always Available
              </span>
              <h2 className="font-display text-4xl font-700 uppercase leading-tight tracking-tight text-navy-900 md:text-5xl">
                Never Miss
                <br />
                <span className="text-gold">Another Call</span>
              </h2>
              <p className="mt-6 font-body text-lg leading-relaxed text-navy-800/60">
                Our AI receptionist picks up every call — day or night. It
                knows our services, checks your area, and books you into
                Jeff&apos;s schedule. No hold music. No voicemail.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Answers 24/7 — even holidays",
                  "Triages emergencies for fastest response",
                  "Books appointments directly",
                  "Callers can't tell it's AI",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <span className="inline-block h-1.5 w-1.5 bg-gold" />
                    <span className="font-body text-base text-navy-800/60">{point}</span>
                  </div>
                ))}
              </div>

              <a
                href="tel:+13039492593"
                className="mt-10 inline-flex items-center gap-3 bg-navy-900 px-8 py-4 font-display text-sm font-700 uppercase tracking-wider text-white transition-all hover:bg-navy-700"
              >
                <PhoneIcon className="h-4 w-4" />
                Try It — (303) 949-2593
              </a>
            </div>

            <div className="relative">
              <div className="border-2 border-navy-900/10 bg-navy-950 p-8 shadow-2xl">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center bg-gold/20">
                    <MicIcon className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-600 uppercase tracking-wide text-white">
                      King Rooter AI
                    </p>
                    <p className="font-body text-xs text-white/40">Active now</p>
                  </div>
                  <div className="ml-auto h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                </div>

                <div className="space-y-3">
                  <div className="bg-white/10 px-4 py-3">
                    <p className="font-body text-sm text-white/80">
                      &ldquo;Hi, you&apos;ve reached King Rooter and Plumbing.
                      Jeff Lane&apos;s team is ready to help. Is this an
                      emergency, or would you like to schedule service?&rdquo;
                    </p>
                  </div>
                  <div className="ml-auto max-w-[75%] bg-gold/20 px-4 py-3">
                    <p className="font-body text-sm text-gold-light">
                      &ldquo;My water heater is leaking in the basement&rdquo;
                    </p>
                  </div>
                  <div className="bg-white/10 px-4 py-3">
                    <p className="font-body text-sm text-white/80">
                      &ldquo;That sounds urgent. Let me get a plumber
                      dispatched to you. Can I get your name and address?&rdquo;
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 bg-white/5 px-4 py-3">
                  <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
                  <div className="h-1.5 w-10 animate-pulse rounded-full bg-gold/60" style={{ animationDelay: "0.2s" }} />
                  <div className="h-1.5 w-6 animate-pulse rounded-full bg-gold/40" style={{ animationDelay: "0.4s" }} />
                  <span className="ml-auto font-body text-xs text-white/30">
                    AI listening...
                  </span>
                </div>
              </div>

              <div className="absolute -right-3 -top-3 bg-gold px-4 py-2 shadow-lg">
                <span className="font-display text-xs font-700 uppercase tracking-wider text-navy-950">
                  24/7 Live
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ CTA / BOOKING ═══════ */}
      <section className="relative bg-gold px-6 py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(45deg, transparent 48%, #04091a 49%, #04091a 51%, transparent 52%)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <CrownIcon className="mx-auto mb-6 h-6 w-12 text-navy-950" />
          <h2 className="font-display text-4xl font-700 uppercase tracking-tight text-navy-950 md:text-5xl lg:text-6xl">
            Ready to Get It Fixed?
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-body text-lg text-navy-900/70">
            No trip charges. No hidden fees. Jeff and his team give you a
            straight answer and a fair price — every time.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="tel:+13039492593"
              className="group inline-flex items-center gap-3 bg-navy-950 px-10 py-5 font-display text-lg font-700 uppercase tracking-wider text-gold transition-all hover:shadow-[0_0_40px_rgba(4,9,26,0.4)]"
            >
              <PhoneIcon className="h-6 w-6 transition-transform group-hover:rotate-12" />
              Call (303) 949-2593
            </a>
          </div>

          <p className="mt-6 font-body text-sm text-navy-900/50">
            Or tap the microphone button to talk to our AI receptionist — available 24/7.
          </p>

          <div className="mt-10 flex items-center justify-center gap-8">
            {["Licensed & Insured", "4.7 Stars / 711 Reviews", "Same-Day Service"].map((item) => (
              <span key={item} className="font-body text-xs font-500 uppercase tracking-widest text-navy-900/40">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="border-t border-white/5 bg-navy-950 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <h3 className="font-display text-xl font-700 uppercase tracking-wide text-white">
                King Rooter &amp; Plumbing
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-white/35">
                Denver&apos;s most reviewed local plumber. Owner Jeff Lane,
                Master Plumber since 2007. Serving the entire Denver metro
                area and Castle Rock.
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-display text-sm font-600 uppercase tracking-[0.2em] text-gold">
                Contact
              </h4>
              <div className="space-y-3 font-body text-sm text-white/40">
                <p>
                  <a href="tel:+13039492593" className="transition-colors hover:text-gold">
                    (303) 949-2593
                  </a>
                </p>
                <p>
                  <a href="mailto:kingrooterplumbing@gmail.com" className="transition-colors hover:text-gold">
                    kingrooterplumbing@gmail.com
                  </a>
                </p>
                <p>100 Fillmore St. #500, Denver, CO 80206</p>
              </div>
            </div>

            <div>
              <h4 className="mb-4 font-display text-sm font-600 uppercase tracking-[0.2em] text-gold">
                Credentials
              </h4>
              <div className="space-y-2 font-body text-sm text-white/40">
                <p>Master Plumber License #MP-00600245</p>
                <p>BBB Accredited — A+ Rating</p>
                <p>HomeAdvisor Best of Award</p>
                <p>Serving Denver Since 2007</p>
              </div>
            </div>
          </div>

          <div className="mt-12 h-px w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

          <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="font-body text-xs text-white/20">
              &copy; 2025 King Rooter &amp; Plumbing. All rights reserved.
            </p>
            <p className="font-body text-xs text-white/15">
              Denver, CO &middot; Castle Rock, CO &middot; Denver Metro Area
            </p>
          </div>
        </div>
      </footer>

      <VoiceWidget />
    </main>
  );
}
