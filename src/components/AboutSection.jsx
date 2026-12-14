import { motion } from 'framer-motion';

const STEPS = [
  {
    step: '01',
    title: 'Free 48-Hour Audit',
    detail: 'We check your current ads, website, and Google listing to find where budget is being wasted.',
  },
  {
    step: '02',
    title: 'Simple Growth Plan',
    detail: 'You get a clear plan showing which channels to focus on, expected lead cost, and monthly targets.',
  },
  {
    step: '03',
    title: 'Launch & Weekly Updates',
    detail: 'We create ads, run campaigns, and send easy-to-read reports every week on WhatsApp or email.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-[#E6E4FA]/70 bg-[#FCFCFF] py-18 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5D54E8]">
              How We Work
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#111226] sm:text-4xl">
              Honest Marketing. No Confusing Jargon.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4E516B]">
              Many Indian businesses burn money on clicks that never turn into
              customers. At TS-Advertising, you work directly with a senior team
              that speaks plain business English and focuses on one thing: real
              leads and profitable sales.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <ol className="space-y-4">
              {STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex items-start gap-4 rounded-2xl border border-[#E6E4FA] bg-white p-5 transition-colors hover:border-[#5D54E8]/40"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#5D54E8] text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#111226]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4E516B]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
