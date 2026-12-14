import { motion } from 'framer-motion';
import { Megaphone, Search, Layout, Video, ArrowRight } from 'lucide-react';

const SERVICES = [
  {
    title: 'Google & Instagram Ads',
    description:
      'Reach ready-to-buy customers on Google Search, Instagram, and Facebook with daily budget control.',
    icon: Megaphone,
  },
  {
    title: 'Google Search & Local SEO',
    description:
      'Rank higher on Google Search and Google Maps so local and national buyers find you organically.',
    icon: Search,
  },
  {
    title: 'Landing Pages That Convert',
    description:
      'Clean, mobile-first pages built to turn ad clicks into WhatsApp chats, calls, and form leads.',
    icon: Layout,
  },
  {
    title: 'Ad Creatives & Reels',
    description:
      'Scroll-stopping static ads and short videos designed to lower your cost per lead.',
    icon: Video,
  },
];

export default function ServicesSection({ onRequestAudit, onOpenServicesPage }) {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-[#FCFCFF] py-18 sm:py-22"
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
              Core Services
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#111226] sm:text-4xl">
              Simple Services That Bring Real Business.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4E516B]">
              Everything you need to attract customers, track every rupee spent,
              and grow steadily.
            </p>
          </motion.div>

          <a
            href="#services-page"
            onClick={(e) => {
              if (onOpenServicesPage) {
                e.preventDefault();
                onOpenServicesPage();
              } else {
                onRequestAudit('Google & Instagram Ads');
              }
            }}
            className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-auto text-sm font-semibold text-[#5D54E8] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] rounded-sm"
          >
            View all services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
                className="group rounded-2xl border border-[#E6E4FA] bg-white p-6 transition-all duration-200 hover:border-[#5D54E8]/45 hover:shadow-[0_12px_30px_rgba(93,84,232,0.07)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F3FE] text-[#5D54E8] transition-colors duration-200 group-hover:bg-[#5D54E8] group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#111226]">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#4E516B]">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
