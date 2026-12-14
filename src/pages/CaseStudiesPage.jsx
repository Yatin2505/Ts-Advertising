import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, PhoneCall, ArrowRight, TrendingUp } from 'lucide-react';

const INDUSTRIES = [
  { id: 'all', label: 'All' },
  { id: 'd2c', label: 'D2C & Retail' },
  { id: 'local', label: 'Clinics & Local' },
  { id: 'b2b', label: 'B2B & MSMEs' },
];

const CASE_STUDIES = [
  {
    id: 'mumbai-d2c',
    industry: 'd2c',
    badge: 'D2C & Retail · Mumbai',
    caseType: 'Illustrative Client Case',
    title: 'Scaling Instagram & Meta Ads Profitably for a Skincare Brand',
    problem:
      'Whenever daily ad spend went above ₹3,000, return on ad spend dropped below 1.8x and order volume stalled.',
    actions: [
      'Replaced generic product photos with 12 short Reels hooks showing real customer routines.',
      'Simplified the mobile product page with Cash-on-Delivery trust badges and bundle offers.',
      'Cut underperforming ad sets every 5 days and moved budget to winning creatives.',
    ],
    outcomes: [
      { value: '3.9x', label: 'Return on Ad Spend' },
      { value: '+85%', label: 'Monthly Orders' },
      { value: '₹240', label: 'Cost per Order' },
    ],
    visual: {
      beforeLabel: 'Before: 1.8x ROAS',
      afterLabel: 'After 90 Days: 3.9x ROAS',
      beforePct: '46%',
      afterPct: '92%',
    },
  },
  {
    id: 'bengaluru-clinic',
    industry: 'local',
    badge: 'Clinics & Local · Bengaluru',
    caseType: 'Illustrative Client Case',
    title: 'Steady Monthly Patient Bookings via Google Search & Maps',
    problem:
      'The clinic relied only on word-of-mouth and spent ₹25,000/month on broad ads that brought irrelevant clicks.',
    actions: [
      'Cleaned up Google Business Profile with treatment categories, photos, and local reviews.',
      'Ran high-intent Google Search ads strictly within a 10 km radius of the clinic.',
      'Added one-tap WhatsApp booking and call buttons on treatment pages.',
    ],
    outcomes: [
      { value: '160+', label: 'Monthly Bookings' },
      { value: '₹185', label: 'Cost per Inquiry' },
      { value: 'Top 3', label: 'Google Maps Rank' },
    ],
    visual: {
      beforeLabel: 'Before: 42 Calls / mo',
      afterLabel: 'After 60 Days: 160+ Bookings / mo',
      beforePct: '28%',
      afterPct: '88%',
    },
  },
  {
    id: 'pune-msme',
    industry: 'b2b',
    badge: 'B2B & MSMEs · Pune',
    caseType: 'Illustrative Client Case',
    title: 'Turning Website Visits Into Bulk Wholesale & Dealer Inquiries',
    problem:
      'A packaging manufacturer got website visitors every day, but very few serious bulk buyers filled out the contact form.',
    actions: [
      'Built a dedicated quote landing page with minimum order details and sample kit offers.',
      'Targeted specific pan-India B2B search terms instead of broad industry keywords.',
      'Connected inquiry forms directly to the sales team’s WhatsApp for fast follow-up.',
    ],
    outcomes: [
      { value: '+140%', label: 'Genuine Inquiries' },
      { value: '₹210', label: 'Cost per Lead' },
      { value: '-34%', label: 'Lower Ad Waste' },
    ],
    visual: {
      beforeLabel: 'Before: ₹320 / Lead',
      afterLabel: 'After 90 Days: ₹210 / Lead',
      beforePct: '52%',
      afterPct: '86%',
    },
  },
  {
    id: 'jaipur-coaching',
    industry: 'local',
    badge: 'Coaching Institute · Jaipur',
    caseType: 'Illustrative Client Case',
    title: 'Consistent Student Counseling Calls Before New Batch Admissions',
    problem:
      'Lead costs spiked every admission season, and most Facebook leads were students who did not pick up the phone.',
    actions: [
      'Switched from instant lead forms to a short 2-step landing page with fee & batch clarity.',
      'Ran targeted Instagram Reels and Google Search ads for parents and students in Rajasthan.',
      'Tracked every phone call and walk-in counseling visit weekly.',
    ],
    outcomes: [
      { value: '220+', label: 'Monthly Inquiries' },
      { value: '₹145', label: 'Cost per Lead' },
      { value: '2.8x', label: 'Batch Admissions' },
    ],
    visual: {
      beforeLabel: 'Before: 75 Inquiries / mo',
      afterLabel: 'After 60 Days: 220+ Inquiries / mo',
      beforePct: '34%',
      afterPct: '90%',
    },
  },
];

export default function CaseStudiesPage({ onBookCall, onRequestAudit }) {
  const [activeIndustry, setActiveIndustry] = useState('all');

  const visibleStudies =
    activeIndustry === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.industry === activeIndustry);

  return (
    <div className="bg-[#FCFCFF]">
      {/* Header / Intro Section */}
      <section className="border-b border-[#E6E4FA]/80 bg-white pt-12 pb-12 sm:pt-16 sm:pb-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E4FA] bg-[#F4F3FE] px-3.5 py-1.5 text-xs font-semibold text-[#5D54E8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5D54E8]" aria-hidden="true" />
              Case Studies · Indian Businesses
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#111226] sm:text-5xl">
              Real Growth Stories From{' '}
              <span className="text-[#5D54E8]">Indian Brands &amp; MSMEs.</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#4E516B] sm:text-lg">
              See how we help D2C brands, clinics, coaching institutes, and B2B
              businesses turn ad spend and Google search into steady calls,
              bookings, and orders.
            </p>
          </div>

          {/* Industry Filter Buttons */}
          <div
            className="mt-8 flex flex-wrap gap-2.5"
            role="tablist"
            aria-label="Filter case studies by industry"
          >
            {INDUSTRIES.map((tab) => {
              const isActive = activeIndustry === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndustry(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] sm:text-sm ${
                    isActive
                      ? 'bg-[#5D54E8] text-white shadow-xs'
                      : 'border border-[#E6E4FA] bg-[#FCFCFF] text-[#4E516B] hover:border-[#5D54E8]/40 hover:text-[#111226]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Study Cards */}
      <section className="py-14 sm:py-18" aria-label="Case study list">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8">
          {visibleStudies.map((study, index) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: 'easeOut' }}
              className="rounded-3xl border border-[#E6E4FA] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_12px_36px_rgba(17,18,38,0.04)]"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                {/* Left: Problem & Execution */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#F4F3FE] px-3 py-1 text-xs font-semibold text-[#5D54E8]">
                      {study.badge}
                    </span>
                    <span className="rounded-full border border-[#E6E4FA] bg-[#FCFCFF] px-3 py-1 text-xs font-medium text-[#757894]">
                      {study.caseType}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#111226] sm:text-3xl">
                    {study.title}
                  </h2>

                  <div className="mt-5 rounded-2xl border border-[#E6E4FA]/80 bg-[#FCFCFF] p-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#757894]">
                      Before: The Challenge
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4E516B]">
                      {study.problem}
                    </p>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#757894]">
                      What We Changed
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {study.actions.map((action) => (
                        <li
                          key={action}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4E516B]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#5D54E8]"
                            aria-hidden="true"
                          />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right: Outcome Metrics & Visual Comparison */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                    {study.outcomes.map((item) => (
                      <div
                        key={item.label}
                        className="min-w-0 rounded-2xl border border-[#E6E4FA] bg-[#FCFCFF] p-4"
                      >
                        <p className="text-2xl font-bold tracking-tight text-[#5D54E8]">
                          {item.value}
                        </p>
                        <p className="mt-1 text-xs font-medium leading-snug text-[#4E516B]">
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Clean Visual Before vs After Comparison */}
                  <div
                    role="img"
                    aria-label={`${study.title}: ${study.visual.beforeLabel} compared to ${study.visual.afterLabel}`}
                    className="rounded-2xl border border-[#E6E4FA] bg-[#F4F3FE]/65 p-5"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#111226]">
                      <TrendingUp className="h-4 w-4 text-[#5D54E8]" aria-hidden="true" />
                      <span>Before vs. After Snapshot</span>
                    </div>

                    <div className="mt-4 space-y-3.5">
                      <div>
                        <p className="text-xs font-medium text-[#757894]">
                          {study.visual.beforeLabel}
                        </p>
                        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E6E4FA]">
                          <div
                            className="h-full rounded-full bg-[#A39CF7]"
                            style={{ width: study.visual.beforePct }}
                          />
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-[#5D54E8]">
                          {study.visual.afterLabel}
                        </p>
                        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E6E4FA]">
                          <div
                            className="h-full rounded-full bg-[#5D54E8]"
                            style={{ width: study.visual.afterPct }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[#E6E4FA]/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="rounded-3xl border border-[#E6E4FA] bg-[#F4F3FE] px-6 py-12 text-center sm:px-12 sm:py-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5D54E8]">
              Ready for Similar Results?
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#111226] sm:text-4xl">
              Let&apos;s Review Your Business &amp; Ad Account.
            </h2>
            <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-[#4E516B]">
              Book a free 20-minute call or request a 48-hour growth audit. We&apos;ll
              show you clearly where your next leads and orders can come from.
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
