import { motion } from 'framer-motion';
import {
  ShieldCheck,
  MapPin,
  Zap,
  MessageSquare,
  CheckCircle2,
  XCircle,
  PhoneCall,
  ArrowRight,
} from 'lucide-react';

const PRINCIPLES = [
  {
    title: 'Honesty & Clear Numbers',
    description:
      'No confusing dashboards or vanity impressions. Every week you see exact ad spend, total leads or orders, and cost per lead in ₹.',
    icon: ShieldCheck,
  },
  {
    title: 'Local & Pan-India Context',
    description:
      'From local clinics in Bengaluru to D2C brands shipping pan-India, we tailor language, offers, and targeting to how Indian buyers actually decide.',
    icon: MapPin,
  },
  {
    title: 'Fast Action Over Fluff',
    description:
      'Instead of 40-page strategy decks, we audit your funnel in 48 hours, fix leaks on your landing page, and launch testable ads quickly.',
    icon: Zap,
  },
  {
    title: 'Direct Communication',
    description:
      'You speak directly with the senior people running your ads and creatives—with quick updates on WhatsApp and scheduled review calls.',
    icon: MessageSquare,
  },
];

const GOOD_FIT = [
  'Indian MSMEs, D2C brands, clinics, and coaching institutes ready to grow steady leads or online orders.',
  'Founders who value clear weekly numbers over flashy marketing jargon.',
  'Businesses with a proven product or service and a realistic monthly ad budget (₹20,000+ / month).',
  'Teams willing to follow up quickly on phone calls and WhatsApp inquiries we generate.',
];

const NOT_A_FIT = [
  'Anyone looking for overnight viral tricks or guaranteed 10x results in 7 days.',
  'Businesses that want to hide true ad spend or avoid fixing slow, outdated landing pages.',
  'Teams not ready to answer incoming customer calls or WhatsApp messages promptly.',
];

export default function AboutPage({ onBookCall, onRequestAudit }) {
  return (
    <div className="bg-[#FCFCFF]">
      {/* Header / Intro Section */}
      <section className="border-b border-[#E6E4FA]/80 bg-white pt-12 pb-14 sm:pt-16 sm:pb-18">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E4FA] bg-[#F4F3FE] px-3.5 py-1.5 text-xs font-semibold text-[#5D54E8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5D54E8]" aria-hidden="true" />
                About TS-Advertising
              </span>

              <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#111226] sm:text-5xl">
                An Honest Growth Partner Built for{' '}
                <span className="text-[#5D54E8]">Indian Businesses.</span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4E516B] sm:text-lg">
                We help MSMEs, D2C brands, clinics, and coaching institutes get
                consistent calls, WhatsApp inquiries, and sales—without burning
                ad budget or hiding behind marketing jargon.
              </p>
            </motion.div>

            {/* Right: Clean Structured Highlight Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: 'easeOut' }}
              className="lg:col-span-5"
            >
              <div
                role="img"
                aria-label="TS-Advertising commitments: Senior team execution, direct Google and Meta billing, weekly WhatsApp updates, and 48-hour free audit"
                className="rounded-3xl border border-[#E6E4FA] bg-[#F4F3FE]/70 p-6 sm:p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5D54E8]">
                  How We Operate
                </p>
                <p className="mt-1 text-lg font-bold text-[#111226]">
                  Built on Clarity &amp; Accountability
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#E6E4FA] bg-white p-4">
                    <dt className="text-xs font-medium text-[#757894]">Audit Turnaround</dt>
                    <dd className="mt-1 text-xl font-bold text-[#111226]">48 Hours</dd>
                  </div>
                  <div className="rounded-2xl border border-[#E6E4FA] bg-white p-4">
                    <dt className="text-xs font-medium text-[#757894]">Ad Spend Billing</dt>
                    <dd className="mt-1 text-xl font-bold text-[#111226]">100% Direct</dd>
                  </div>
                  <div className="rounded-2xl border border-[#E6E4FA] bg-white p-4">
                    <dt className="text-xs font-medium text-[#757894]">Reporting</dt>
                    <dd className="mt-1 text-xl font-bold text-[#111226]">Weekly</dd>
                  </div>
                  <div className="rounded-2xl border border-[#E6E4FA] bg-white p-4">
                    <dt className="text-xs font-medium text-[#757894]">Execution</dt>
                    <dd className="mt-1 text-xl font-bold text-[#111226]">Senior-Led</dd>
                  </div>
                </dl>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story & Approach Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#5D54E8]">
                Why We Started
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#111226]">
                Stop Paying for Clicks That Never Become Customers.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-[#4E516B]">
              <p>
                Too many Indian business owners try Google or Instagram ads, spend
                ₹30,000 to ₹1,00,000, and end up with vague reports full of
                &ldquo;reach&rdquo; and &ldquo;impressions&rdquo;—while their phone
                barely rings.
              </p>
              <p>
                We built TS-Advertising to fix that gap. Before we run a single
                campaign, we check where your budget is leaking—whether it&apos;s
                broad keywords, weak ad creatives, or a slow mobile page—and fix
                those fundamentals first.
              </p>
              <p>
                Every week, you receive a short, plain-English update on WhatsApp
                or email showing what we spent, how many genuine calls, WhatsApp
                chats, or orders came in, and what we are improving next.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles / Values */}
      <section className="border-t border-[#E6E4FA]/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5D54E8]">
              Our Principles
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#111226]">
              How We Work With Every Client.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#E6E4FA] bg-[#FCFCFF] p-6 sm:p-7 transition-colors hover:border-[#5D54E8]/40 hover:bg-white"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F3FE] text-[#5D54E8]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold text-[#111226]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E516B]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Work Best With & When We Aren't a Fit */}
      <section className="border-t border-[#E6E4FA]/80 bg-[#FCFCFF] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5D54E8]">
              Clear Expectations
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#111226]">
              Who We Work Best With.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4E516B]">
              We prefer honest partnerships from day one. Here is a quick check
              to see if we are the right team for your stage of business.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-[#E6E4FA] bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#111226]">
                We Are a Great Fit If:
              </h3>
              <ul className="mt-5 space-y-3.5">
                {GOOD_FIT.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#4E516B]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5D54E8]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-[#E6E4FA] bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#111226]">
                We May Not Be the Right Fit If:
              </h3>
              <ul className="mt-5 space-y-3.5">
                {NOT_A_FIT.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#4E516B]"
                  >
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#757894]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[#E6E4FA]/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="rounded-3xl border border-[#E6E4FA] bg-[#F4F3FE] px-6 py-12 text-center sm:px-12 sm:py-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5D54E8]">
              Let&apos;s Talk
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#111226] sm:text-4xl">
              Want an Honest Second Opinion on Your Marketing?
            </h2>
            <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-[#4E516B]">
              Book a free 20-minute call or ask for a 48-hour growth audit. No
              pushy sales pitch—just practical next steps for your business.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={onBookCall}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5D54E8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(93,84,232,0.24)] transition-colors hover:bg-[#4B42D1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] focus-visible:ring-offset-2 cursor-pointer"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Book Free Call
              </button>
              <button
                type="button"
                onClick={() => onRequestAudit('Free Growth Audit')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E6E4FA] bg-white px-7 py-3.5 text-sm font-semibold text-[#111226] transition-colors hover:border-[#5D54E8]/45 hover:text-[#5D54E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] focus-visible:ring-offset-2 cursor-pointer"
              >
                Get Free Growth Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
