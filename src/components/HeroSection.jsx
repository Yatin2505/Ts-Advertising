import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, BarChart2 } from 'lucide-react';

const CHANNEL_DATA = {
  all: {
    label: 'All Channels',
    subtitle: 'Sample 90-Day Growth Snapshot',
    metrics: [
      { label: 'Genuine Leads', value: '145+', note: 'Per month avg.' },
      { label: 'Ad Return', value: '3.9x', note: 'On ad spend' },
      { label: 'Cost per Lead', value: '₹195', note: 'Down by 32%' },
    ],
    bars: [
      { channel: 'Google Search Ads', share: 88, result: 'High-intent calls' },
      { channel: 'Instagram & Meta Ads', share: 78, result: '3.9x ad return' },
      { channel: 'Google Maps & SEO', share: 70, result: 'Free organic leads' },
    ],
  },
  ads: {
    label: 'Google & Meta Ads',
    subtitle: 'Paid Ads Performance',
    metrics: [
      { label: 'Monthly Inquiries', value: '180+', note: 'Calls & WhatsApp' },
      { label: 'Ad Return', value: '4.2x', note: 'Better ad targeting' },
      { label: 'Cost per Lead', value: '₹175', note: 'Lowered in 60 days' },
    ],
    bars: [
      { channel: 'Google Search Ads', share: 92, result: '4.5x return' },
      { channel: 'Instagram Reels Ads', share: 82, result: '3.8x return' },
      { channel: 'WhatsApp Click Ads', share: 74, result: '₹160 / chat lead' },
    ],
  },
  seo: {
    label: 'SEO & Local Search',
    subtitle: 'Free Google Search Growth',
    metrics: [
      { label: 'Google Visits', value: '+190%', note: 'In 6 months' },
      { label: 'Top 3 Rankings', value: '45+', note: 'Buyer keywords' },
      { label: 'Map Calls', value: '95+', note: 'Local monthly calls' },
    ],
    bars: [
      { channel: 'Google Business Profile', share: 90, result: 'Top local pack' },
      { channel: 'Service Pages', share: 80, result: '3.5% inquiry rate' },
      { channel: 'City & Blog Guides', share: 68, result: '+160% search clicks' },
    ],
  },
};

export default function HeroSection({ onRequestAudit }) {
  const [activeChannel, setActiveChannel] = useState('all');
  const current = CHANNEL_DATA[activeChannel];

  return (
    <section
      id="home"
      className="scroll-mt-20 relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Simple, clear copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E4FA] bg-[#F4F3FE] px-3.5 py-1.5 text-xs font-semibold text-[#5D54E8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5D54E8]" aria-hidden="true" />
              Digital Marketing &amp; Growth Partner for Indian Brands
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#111226] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Get More Genuine Customers From{' '}
              <span className="text-[#5D54E8]">Ads &amp; Google Search.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4E516B] sm:text-lg">
              We help Indian MSMEs, D2C brands, and clinics run profitable Google
              and Instagram ads, rank higher on search, and grow without wasting
              ad budget.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <motion.button
                type="button"
                onClick={onRequestAudit}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#5D54E8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(93,84,232,0.24)] transition-colors hover:bg-[#4B42D1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] focus-visible:ring-offset-2 cursor-pointer"
              >
                Get Free Growth Audit
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.a
                href="#portfolio"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center rounded-full border border-[#E6E4FA] bg-white px-7 py-3.5 text-sm font-semibold text-[#111226] transition-colors hover:border-[#5D54E8]/40 hover:bg-[#F4F3FE]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] focus-visible:ring-offset-2"
              >
                See Client Results
              </motion.a>
            </div>
          </motion.div>

          {/* Right column: Clean, easy-to-read campaign growth card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative overflow-hidden rounded-3xl border border-[#E6E4FA] bg-white p-6 sm:p-7 shadow-[0_20px_50px_rgba(17,18,38,0.06)]">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EFFD] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F3FE] text-[#5D54E8]">
                      <TrendingUp className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#757894]">
                        Campaign Growth
                      </p>
                      <p className="text-sm font-semibold text-[#111226]">
                        {current.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F3FE] px-3 py-1 text-xs font-medium text-[#5D54E8]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#5D54E8]" aria-hidden="true" />
                    Illustrative Results
                  </span>
                </div>

                {/* Channel tabs */}
                <div
                  className="mt-4 flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="Choose marketing channel"
                >
                  {Object.entries(CHANNEL_DATA).map(([key, item]) => {
                    const isActive = activeChannel === key;
                    return (
                      <button
                        key={key}
                        id={`hero-tab-${key}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls="hero-tabpanel"
                        onClick={() => setActiveChannel(key)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] ${
                          isActive
                            ? 'bg-[#5D54E8] text-white shadow-xs'
                            : 'bg-[#F4F3FE] text-[#4E516B] hover:bg-[#E6E4FA]/70 hover:text-[#111226]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  id="hero-tabpanel"
                  role="tabpanel"
                  aria-labelledby={`hero-tab-${activeChannel}`}
                >
                  {/* 3 simple KPI cards with zero text clipping */}
                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {current.metrics.map((metric) => (
                      <motion.div
                        key={`${activeChannel}-${metric.label}`}
                        initial={{ opacity: 0.4, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="min-w-0 rounded-2xl border border-[#E6E4FA] bg-[#FCFCFF] p-3.5 transition-all duration-200 hover:border-[#5D54E8]/45 hover:bg-white hover:shadow-xs"
                      >
                        <p className="text-xs font-medium leading-snug text-[#4E516B]">
                          {metric.label}
                        </p>
                        <p className="mt-1 text-xl font-bold tracking-tight text-[#111226] sm:text-2xl">
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium leading-snug text-[#5D54E8]">
                          {metric.note}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Simple channel bars */}
                  <div className="mt-5 rounded-2xl border border-[#E6E4FA]/80 bg-[#F4F3FE]/55 p-4 sm:p-5">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#111226]">
                      <span className="inline-flex items-center gap-1.5">
                        <BarChart2 className="h-3.5 w-3.5 text-[#5D54E8]" aria-hidden="true" />
                        Where Your Leads Come From
                      </span>
                    </div>

                    <div className="mt-4 space-y-3.5">
                      {current.bars.map((bar) => (
                        <div key={bar.channel}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[#111226]">{bar.channel}</span>
                            <span className="font-semibold text-[#5D54E8]">{bar.result}</span>
                          </div>
                          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E6E4FA]">
                            <motion.div
                              key={`${activeChannel}-${bar.channel}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${bar.share}%` }}
                              transition={{ duration: 0.45, ease: 'easeOut' }}
                              className="h-full rounded-full bg-[#5D54E8]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
