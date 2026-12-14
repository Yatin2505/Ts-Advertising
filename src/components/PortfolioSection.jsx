import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const CASE_STUDIES = [
  {
    category: 'D2C Skincare · Mumbai',
    title: 'Scaled Instagram & Meta Ads Without Losing Profit',
    challenge: 'Ad return dropped below 1.8x whenever daily budget increased.',
    action: 'Launched fresh UGC Reels ads and a faster mobile product page.',
    outcome: [
      { value: '3.9x', label: 'Return on Ad Spend' },
      { value: '+85%', label: 'Monthly Orders' },
    ],
  },
  {
    category: 'Dental & Skin Clinic · Bengaluru',
    title: 'Steady Patient Bookings via Google Search & Maps',
    challenge: 'Too few local calls and high cost per inquiry from broad ads.',
    action: 'Fixed Google Business Profile and ran city-specific search ads.',
    outcome: [
      { value: '160+', label: 'Monthly Bookings' },
      { value: '₹185', label: 'Cost per Inquiry' },
    ],
  },
  {
    category: 'B2B Packaging MSME · Pune',
    title: 'More Bulk Buyer Inquiries From Decision Makers',
    challenge: 'Website brought traffic but very few serious wholesale leads.',
    action: 'Built a simple quote landing page and targeted Google Search ads.',
    outcome: [
      { value: '+140%', label: 'Genuine Inquiries' },
      { value: '-34%', label: 'Cost per Lead' },
    ],
  },
];

export default function PortfolioSection({ onDiscussCaseStudy, onOpenCaseStudiesPage }) {
  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-t border-[#E6E4FA]/70 bg-white py-18 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5D54E8]">
              Client Results
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#111226] sm:text-4xl">
              How Indian Businesses Grow With Us.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4E516B]">
              Real examples of how better ads and search visibility turn into
              calls, bookings, and sales.
            </p>
          </motion.div>

          <a
            href="#case-studies-page"
            onClick={(e) => {
              if (onOpenCaseStudiesPage) {
                e.preventDefault();
                onOpenCaseStudiesPage();
              } else {
                onDiscussCaseStudy('Free Growth Audit');
              }
            }}
            className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-auto rounded-full border border-[#E6E4FA] bg-[#FCFCFF] px-5 py-2.5 text-sm font-semibold text-[#111226] transition-colors hover:border-[#5D54E8]/45 hover:bg-[#F4F3FE] hover:text-[#5D54E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8]"
          >
            View all case studies
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CASE_STUDIES.map((study, index) => (
            <motion.article
              key={study.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
              className="flex flex-col justify-between rounded-2xl border border-[#E6E4FA] bg-[#FCFCFF] p-6 transition-all duration-200 hover:border-[#5D54E8]/45 hover:bg-white hover:shadow-[0_14px_34px_rgba(93,84,232,0.07)]"
            >
              <div>
                <span className="inline-block rounded-full bg-[#F4F3FE] px-3 py-1 text-xs font-semibold text-[#5D54E8]">
                  {study.category}
                </span>

                <h3 className="mt-3.5 text-lg font-bold leading-snug text-[#111226]">
                  {study.title}
                </h3>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#E6E4FA] bg-white p-3.5">
                  {study.outcome.map((item) => (
                    <div key={item.label}>
                      <p className="text-2xl font-bold tracking-tight text-[#5D54E8]">
                        {item.value}
                      </p>
                      <p className="text-xs font-medium text-[#4E516B]">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <dl className="mt-4 space-y-2.5 text-sm leading-relaxed">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#757894]">
                      Challenge
                    </dt>
                    <dd className="mt-0.5 text-[#4E516B]">{study.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#757894]">
                      What We Did
                    </dt>
                    <dd className="mt-0.5 text-[#4E516B]">{study.action}</dd>
                  </div>
                </dl>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
