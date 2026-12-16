import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';

const FOCUS_OPTIONS = [
  'Free Growth Audit',
  'Google & Instagram Ads',
  'Google Search & Local SEO',
  'Landing Page & Ad Creatives',
];

export default function ContactModal({ open, initialTopic = '', onClose }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [selectedFocus, setSelectedFocus] = useState(null);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const focus =
    selectedFocus ??
    (FOCUS_OPTIONS.includes(initialTopic) ? initialTopic : FOCUS_OPTIONS[0]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setContact('');
    setSelectedFocus(null);
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-[#111226]/40 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#E6E4FA] bg-white p-5 sm:p-8 shadow-[0_24px_60px_rgba(17,18,38,0.16)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#5D54E8]">
                  TS-Advertising
                </p>
                <h2
                  id="contact-modal-title"
                  className="mt-1 text-2xl font-bold text-[#111226]"
                >
                  Book Your Free Call
                </h2>
                <p className="mt-1 text-xs text-[#757894]">
                  We reply within 24 hours on WhatsApp or email.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close inquiry dialog"
                className="rounded-full border border-[#E6E4FA] p-2 text-[#4E516B] transition-colors hover:border-[#5D54E8]/40 hover:text-[#111226] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#E6E4FA] bg-[#F4F3FE] p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#5D54E8]" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold text-[#111226]">
                  Request Received
                </h3>
                <p className="mt-2 text-sm text-[#4E516B]">
                  Thank you, {name}. We&apos;ve received your{' '}
                  <span className="font-semibold text-[#111226]">{focus}</span>{' '}
                  request and will reach out on {contact} within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-[#5D54E8] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4B42D1] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold text-[#111226]"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rohan Sharma"
                    className="mt-1.5 w-full rounded-xl border border-[#E6E4FA] bg-[#FCFCFF] px-3.5 py-2.5 text-sm text-[#111226] placeholder:text-[#757894] focus:border-[#5D54E8] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="block text-xs font-semibold text-[#111226]"
                  >
                    Phone / WhatsApp or Email
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98765 43210 or rohan@brand.in"
                    className="mt-1.5 w-full rounded-xl border border-[#E6E4FA] bg-[#FCFCFF] px-3.5 py-2.5 text-sm text-[#111226] placeholder:text-[#757894] focus:border-[#5D54E8] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-focus"
                    className="block text-xs font-semibold text-[#111226]"
                  >
                    What do you want to grow?
                  </label>
                  <select
                    id="inquiry-focus"
                    value={focus}
                    onChange={(e) => setSelectedFocus(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E6E4FA] bg-[#FCFCFF] px-3.5 py-2.5 text-sm text-[#111226] focus:border-[#5D54E8] focus:bg-white focus:outline-none"
                  >
                    {FOCUS_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold text-[#111226]"
                  >
                    Tell us briefly about your business
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="E.g. Dental clinic in Pune looking for more monthly patient bookings..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#E6E4FA] bg-[#FCFCFF] px-3.5 py-2.5 text-sm text-[#111226] placeholder:text-[#757894] focus:border-[#5D54E8] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#5D54E8] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(93,84,232,0.22)] transition-colors hover:bg-[#4B42D1] cursor-pointer"
                >
                  Request Free Call
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
