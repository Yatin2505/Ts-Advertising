import { motion } from 'framer-motion';
import { PhoneCall, MessageCircle, Mail } from 'lucide-react';

export default function CTASection({ onBookCall }) {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[#E6E4FA]/70 bg-white py-18 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl border border-[#E6E4FA] bg-[#F4F3FE] px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5D54E8]">
              Start a Conversation
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#111226] sm:text-4xl">
              Ready to Grow Your Business?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4E516B] sm:text-lg">
              Book a free 20-minute call or message us on WhatsApp. We&apos;ll
              review your current ads and website and share honest ideas—with zero
              pressure.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:flex-wrap">
              <motion.button
                type="button"
                onClick={onBookCall}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5D54E8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(93,84,232,0.24)] transition-colors hover:bg-[#4B42D1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] focus-visible:ring-offset-2 cursor-pointer"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Book Free Call
              </motion.button>

              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E6E4FA] bg-white px-6 py-3.5 text-sm font-semibold text-[#111226] transition-colors hover:border-[#5D54E8]/45 hover:text-[#5D54E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4 text-[#5D54E8]" aria-hidden="true" />
                WhatsApp Us
              </a>

              <a
                href="mailto:hello@ts-advertising.com"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E6E4FA] bg-white px-6 py-3.5 text-sm font-semibold text-[#111226] transition-colors hover:border-[#5D54E8]/45 hover:text-[#5D54E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 text-[#5D54E8]" aria-hidden="true" />
                hello@ts-advertising.com
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
