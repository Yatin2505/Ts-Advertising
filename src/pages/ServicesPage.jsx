import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Megaphone,
  Search,
  MessageSquareText,
  Clapperboard,
  CheckCircle2,
  PhoneCall,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'ads', label: 'Ads & Growth' },
  { id: 'seo', label: 'Search & Maps' },
  { id: 'creative', label: 'Creatives & Funnels' },
];

const SERVICES_LIST = [
  {
    id: 'performance-ads',
    category: 'ads',
    badge: 'Ads & Growth',
    title: 'Google & Instagram / Meta Ads',
    summary:
      'Put your business in front of buyers who are actively searching on Google or scrolling Instagram—with strict daily budget control.',
    bestFor:
      'D2C brands, dental & skin clinics, coaching institutes, and B2B MSMEs that want leads and orders quickly.',
    deliverables: [
      'Google Search, Shopping & YouTube ad setup',
      'Instagram & Facebook lead, WhatsApp & sales campaigns',
      'Metro, Tier-2 & pan-India audience targeting',
      'Daily budget checks to stop wasted clicks',
    ],
    measuredBy: [
      'Genuine phone calls & WhatsApp leads',
      'Cost per Lead (₹)',
      'Return on Ad Spend (ROAS)',
    ],
    icon: Megaphone,
    visual: {
      title: 'Live Ad Control',
      statLabel: 'Avg. Cost per Lead',
      statValue: '₹185',
      subStat: '3.9x Ad Return · Daily Spend Capped',
      bars: [
        { name: 'Google Search', pct: '86%', tag: 'High Intent' },
        { name: 'Instagram Reels', pct: '74%', tag: '3.9x ROAS' },
      ],
    },
  },
  {
    id: 'local-seo',
    category: 'seo',
    badge: 'Search & Maps',
    title: 'Google Search & Local SEO (Google Maps)',
    summary:
      'Show up at the top when local or national customers search for your service on Google—without paying for every single click.',
    bestFor:
      'Clinics, salons, local service businesses, real estate, and B2B suppliers across India.',
    deliverables: [
      'Google Business Profile & Google Maps optimization',
      'City-wise & service-wise pages that rank on Google',
      'Technical speed & mobile-friendly fixes',
      'Clean tracking for Map calls & direction clicks',
    ],
    measuredBy: [
      'Direct Google Maps calls & walk-ins',
      'Top-3 rankings for buyer keywords',
      'Free organic website inquiries',
    ],
    icon: Search,
    visual: {
      title: 'Google Maps & Search',
      statLabel: 'Monthly Map Calls',
      statValue: '95+',
      subStat: 'Top 3 Local Pack · ₹0 Ad Spend',
      bars: [
        { name: 'Google Maps Calls', pct: '90%', tag: '#1–#3 Rank' },
        { name: 'Organic Search', pct: '76%', tag: '+190% Visits' },
      ],
    },
  },
  {
    id: 'landing-pages',
    category: 'creative',
    badge: 'Creatives & Funnels',
    title: 'Landing Pages & WhatsApp Funnels',
    summary:
      'Stop sending paid ad clicks to a slow homepage. We build fast, focused pages designed to turn visitors into WhatsApp chats and calls.',
    bestFor:
      'Businesses getting website traffic that does not convert into serious inquiries or bookings.',
    deliverables: [
      'Fast, mobile-first landing page design & copy',
      'One-tap WhatsApp & click-to-call buttons',
      'Short, friction-free quote or booking forms',
      'Lead tracking so you know which ad brought each lead',
    ],
    measuredBy: [
      'Visitor-to-lead conversion rate (%)',
      'Total WhatsApp chats & calls started',
      'Lower cost per qualified inquiry',
    ],
    icon: MessageSquareText,
    visual: {
      title: 'Click-to-Lead Funnel',
      statLabel: 'Page Conversion Rate',
      statValue: '4.2%',
      subStat: 'Loads in < 1.5s on 4G Mobile',
      bars: [
        { name: 'WhatsApp Tap Rate', pct: '84%', tag: 'Instant Chat' },
        { name: 'Form Completions', pct: '68%', tag: 'Verified Leads' },
      ],
    },
  },
  {
    id: 'ad-creatives',
    category: 'creative',
    badge: 'Creatives & Funnels',
    title: 'Ad Creatives & Reels',
    summary:
      'Fresh, scroll-stopping static ads and short videos tailored for Indian audiences so your ad costs stay low month after month.',
    bestFor:
      'D2C & consumer brands whose ad performance drops because audiences get tired of seeing the same creative.',
    deliverables: [
      'Scroll-stopping static & carousel ad designs',
      'Reels & short-form video hooks and scripts',
      'Clear offer framing (bundles, trials, demos)',
      'Weekly creative refreshes based on real data',
    ],
    measuredBy: [
      'Higher click-through rate (CTR)',
      'Lower cost per click & cost per order',
      'Winning ad creatives that can scale budget',
    ],
    icon: Clapperboard,
    visual: {
      title: 'Creative Testing Sprint',
      statLabel: 'Click-Through Lift',
      statValue: '+48%',
      subStat: '12 Fresh Ad Variants / Month',
      bars: [
        { name: 'UGC Reels Hooks', pct: '88%', tag: 'Top Winner' },
        { name: 'Offer Carousels', pct: '72%', tag: '-26% CPC' },
      ],
    },
  },
];

const ENGAGEMENT_MODES = [
  {
    step: '01',
    title: 'Free 48-Hour Audit',
    tag: 'Zero Cost',
    detail:
      'We inspect your ad account, Google listing, and landing page first and tell you honestly what can be improved.',
  },
  {
    step: '02',
    title: 'One-Time Setup / Landing Page',
    tag: 'Fixed Scope',
    detail:
      'Need just a high-converting landing page, Google Maps fix, or ad account restructure? Start with a clear one-time project.',
  },
  {
    step: '03',
    title: 'Monthly Growth Retainer',
    tag: 'Ongoing',
    detail:
      'Full management of ads, creatives, SEO, and weekly WhatsApp/email reports. Your ad budget is paid directly to Google or Meta.',
  },
];

const FAQS = [
  {
    q: 'What minimum monthly ad budget should we start with?',
    a: 'For local clinics or service businesses, ₹20,000–₹35,000/month in ad spend is enough to test and generate steady leads. For D2C or pan-India campaigns, we usually recommend ₹50,000+/month.',
  },
  {
    q: 'Do we pay the ad spend to you or directly to Google and Meta?',
    a: 'You pay your ad spend directly to Google or Meta from your own card or GST billing account. You only pay TS-Advertising our transparent service fee.',
  },
  {
    q: 'How soon do we start seeing leads or calls?',
    a: 'Google & Instagram ads typically start bringing calls and WhatsApp inquiries within the first 7–10 days of launch. SEO and Google Maps growth compounds steadily over 60–90 days.',
  },
];

export default function ServicesPage({ onBookCall, onRequestAudit }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-[#FCFCFF]">
      {/* Header / Intro Section */}
      <section className="border-b border-[#E6E4FA]/80 bg-white pt-12 pb-12 sm:pt-16 sm:pb-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E4FA] bg-[#F4F3FE] px-3.5 py-1.5 text-xs font-semibold text-[#5D54E8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5D54E8]" aria-hidden="true" />
              Services for Indian Businesses
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#111226] sm:text-5xl">
              Practical Marketing Services That Bring{' '}
              <span className="text-[#5D54E8]">Calls, Leads &amp; Sales.</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#4E516B] sm:text-lg">
              Clear deliverables, simple weekly reporting, and zero agency jargon.
              Choose the service that fits your current stage of growth.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            className="mt-8 flex flex-wrap gap-2.5"
            role="tablist"
            aria-label="Filter services by category"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] sm:text-sm ${
                    isActive
                      ? 'bg-[#5D54E8] text-white shadow-xs'
                      : 'border border-[#E6E4FA] bg-[#FCFCFF] text-[#4E516B] hover:border-[#5D54E8]/40 hover:text-[#111226]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="py-14 sm:py-18" aria-label="Service details">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8">
          {visibleServices.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: 'easeOut' }}
                className="rounded-3xl border border-[#E6E4FA] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_12px_36px_rgba(17,18,38,0.04)]"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                  {/* Left: Service Copy & Structured Details */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F3FE] text-[#5D54E8]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#F4F3FE] px-3 py-1 text-xs font-semibold text-[#5D54E8]">
                        {service.badge}
                      </span>
                    </div>

                    <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#111226] sm:text-3xl">
                      {service.title}
                    </h2>

                    <p className="mt-3 text-base leading-relaxed text-[#4E516B]">
                      {service.summary}
                    </p>

                    <div className="mt-5 rounded-2xl border border-[#E6E4FA]/80 bg-[#FCFCFF] p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#5D54E8]">
                        Best For
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#111226]">
                        {service.bestFor}
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#757894]">
                          What You Get
                        </h3>
                        <ul className="mt-2.5 space-y-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-[#4E516B]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#5D54E8]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#757894]">
                          How We Track Success
                        </h3>
                        <ul className="mt-2.5 space-y-2">
                          {service.measuredBy.map((metric) => (
                            <li
                              key={metric}
                              className="flex items-start gap-2 text-sm font-medium text-[#111226]"
                            >
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5D54E8]"
                                aria-hidden="true"
                              />
                              <span>{metric}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => onRequestAudit(service.title)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#5D54E8] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4B42D1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] focus-visible:ring-offset-2 cursor-pointer"
                      >
                        Get a Plan for This Service
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Right: Clean Visual Preview Card */}
                  <div className="lg:col-span-5">
                    <div
                      role="img"
                      aria-label={`${service.title} performance preview showing ${service.visual.statValue} ${service.visual.statLabel}`}
                      className="rounded-2xl border border-[#E6E4FA] bg-[#F4F3FE]/65 p-5 sm:p-6"
                    >
                      <div className="flex items-center justify-between border-b border-[#E6E4FA] pb-3.5">
                        <span className="text-xs font-semibold text-[#111226]">
                          {service.visual.title}
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#5D54E8] border border-[#E6E4FA]">
                          Sample Benchmark
                        </span>
                      </div>

                      <div className="mt-4 rounded-xl border border-[#E6E4FA] bg-white p-4">
                        <p className="text-xs font-medium text-[#757894]">
                          {service.visual.statLabel}
                        </p>
                        <p className="mt-1 text-3xl font-bold tracking-tight text-[#111226]">
                          {service.visual.statValue}
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#5D54E8]">
                          {service.visual.subStat}
                        </p>
                      </div>

                      <div className="mt-4 space-y-3">
                        {service.visual.bars.map((bar) => (
                          <div key={bar.name}>
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-[#111226]">
                                {bar.name}
                              </span>
                              <span className="font-semibold text-[#5D54E8]">
                                {bar.tag}
                              </span>
                            </div>
                            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E6E4FA]">
                              <div
                                className="h-full rounded-full bg-[#5D54E8]"
                                style={{ width: bar.pct }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* How Engagement Works */}
      <section className="border-t border-[#E6E4FA]/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5D54E8]">
              Simple Engagement
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#111226]">
              Audit, One-Time Setup, or Monthly Growth.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4E516B]">
              Start with a free 48-hour audit. Whether you need a single landing
              page or ongoing monthly ad management, pricing is clear upfront.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ENGAGEMENT_MODES.map((mode) => (
              <div
                key={mode.step}
                className="rounded-2xl border border-[#E6E4FA] bg-[#FCFCFF] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5D54E8] text-xs font-bold text-white">
                    {mode.step}
                  </span>
                  <span className="rounded-full bg-[#F4F3FE] px-3 py-1 text-xs font-semibold text-[#5D54E8]">
                    {mode.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#111226]">
                  {mode.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4E516B]">
                  {mode.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical FAQ + Closing CTA */}
      <section className="border-t border-[#E6E4FA]/80 bg-[#FCFCFF] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold tracking-tight text-[#111226] sm:text-3xl">
                Common Questions From Founders
              </h2>
              <div className="mt-6 space-y-3">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="rounded-2xl border border-[#E6E4FA] bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#111226] hover:bg-[#FCFCFF] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8]"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#5D54E8] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#F1EFFD] px-5 py-4 text-sm leading-relaxed text-[#4E516B]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E6E4FA] bg-[#F4F3FE] p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#5D54E8]">
                  Not Sure Where to Start?
                </p>
                <h2 className="mt-2.5 text-2xl font-bold text-[#111226]">
                  Get a Free 48-Hour Growth Audit.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4E516B]">
                  Share your website or ad goals. We&apos;ll send back simple,
                  actionable ideas on how to get more leads at a lower cost.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <button
                    type="button"
                    onClick={onBookCall}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5D54E8] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(93,84,232,0.22)] transition-colors hover:bg-[#4B42D1] cursor-pointer"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    Book Free Call
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestAudit('Free Growth Audit')}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E6E4FA] bg-white px-6 py-3 text-sm font-semibold text-[#111226] transition-colors hover:border-[#5D54E8]/45 hover:text-[#5D54E8] cursor-pointer"
                  >
                    Get Free Growth Audit
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
