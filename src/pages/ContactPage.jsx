import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PhoneCall,
  MessageCircle,
  Mail,
  Clock,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

const SERVICE_OPTIONS = [
  'Free 48-Hour Growth Audit',
  'Google & Instagram / Meta Ads',
  'Google Search & Local SEO (Maps)',
  'Landing Page & WhatsApp Funnel',
  'Ad Creatives & Reels',
];

const BUDGET_OPTIONS = [
  'Not running ads yet (Need advice)',
  '₹20,000 – ₹50,000 / month',
  '₹50,000 – ₹1,50,000 / month',
  '₹1,50,000+ / month',
];

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Quick Review',
    detail: 'We check your website, Google listing, or current ads within 24 hours.',
  },
  {
    step: '02',
    title: '20-Minute Call or WhatsApp Chat',
    detail: 'We discuss your target city, customer type, and monthly budget.',
  },
  {
    step: '03',
    title: 'Clear Action Plan',
    detail: 'You get honest recommendations and expected lead costs in ₹—no obligation.',
  },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [business, setBusiness] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      nextErrors.message = 'Please share briefly what you want to grow.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setName('');
    setPhone('');
    setBusiness('');
    setEmail('');
    setService(SERVICE_OPTIONS[0]);
    setBudget(BUDGET_OPTIONS[1]);
    setMessage('');
  };

  return (
    <div className="bg-[#FCFCFF]">
      {/* Header / Intro */}
      <section className="border-b border-[#E6E4FA]/80 bg-white pt-12 pb-12 sm:pt-16 sm:pb-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E4FA] bg-[#F4F3FE] px-3.5 py-1.5 text-xs font-semibold text-[#5D54E8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5D54E8]" aria-hidden="true" />
              Contact TS-Advertising
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#111226] sm:text-5xl">
              Let&apos;s Talk About Growing{' '}
              <span className="text-[#5D54E8]">Your Business.</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#4E516B] sm:text-lg">
              Have a question or want a free 48-hour audit of your ads and
              website? Message us on WhatsApp, call us, or fill out the short
              form below. We reply within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Direct Channels & What Happens Next */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-[#E6E4FA] bg-white p-6 sm:p-7 space-y-4">
                <h2 className="text-lg font-bold text-[#111226]">
                  Reach Us Directly
                </h2>

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with TS-Advertising on WhatsApp"
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E6E4FA] bg-[#FCFCFF] p-4 transition-colors hover:border-[#5D54E8]/45 hover:bg-[#F4F3FE]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F3FE] text-[#5D54E8]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#111226]">
                      WhatsApp Chat (Fastest)
                    </p>
                    <p className="mt-0.5 text-xs text-[#4E516B]">
                      +91 98765 43210 · Quick replies Mon–Sat
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+919876543210"
                  aria-label="Call TS-Advertising at +91 98765 43210"
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E6E4FA] bg-[#FCFCFF] p-4 transition-colors hover:border-[#5D54E8]/45 hover:bg-[#F4F3FE]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F3FE] text-[#5D54E8]">
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#111226]">
                      Phone Call
                    </p>
                    <p className="mt-0.5 text-xs text-[#4E516B]">
                      +91 98765 43210 · 10:00 AM – 7:00 PM IST
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:hello@ts-advertising.com"
                  aria-label="Email TS-Advertising at hello@ts-advertising.com"
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E6E4FA] bg-[#FCFCFF] p-4 transition-colors hover:border-[#5D54E8]/45 hover:bg-[#F4F3FE]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F3FE] text-[#5D54E8]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#111226]">
                      Email Us
                    </p>
                    <p className="mt-0.5 text-xs text-[#4E516B]">
                      hello@ts-advertising.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-2 pt-1 text-xs text-[#757894]">
                  <Clock className="h-4 w-4 text-[#5D54E8]" aria-hidden="true" />
                  <span>Typical response time: Under 24 hours (Mon–Sat)</span>
                </div>
              </div>

              {/* What Happens Next */}
              <div className="rounded-3xl border border-[#E6E4FA] bg-[#F4F3FE]/65 p-6 sm:p-7">
                <h2 className="text-base font-bold text-[#111226]">
                  What Happens After You Message Us
                </h2>
                <ol className="mt-4 space-y-3.5">
                  {NEXT_STEPS.map((item) => (
                    <li key={item.step} className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#5D54E8] text-xs font-bold text-white">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#111226]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#4E516B]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right Column: Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <div className="rounded-3xl border border-[#E6E4FA] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_14px_40px_rgba(17,18,38,0.05)]">
                {submitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-2xl border border-[#E6E4FA] bg-[#F4F3FE] p-8 text-center"
                  >
                    <CheckCircle2
                      className="mx-auto h-12 w-12 text-[#5D54E8]"
                      aria-hidden="true"
                    />
                    <h2 className="mt-4 text-2xl font-bold text-[#111226]">
                      Inquiry Received
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E516B]">
                      Thank you, <span className="font-semibold text-[#111226]">{name}</span>.
                      We&apos;ve received your request for{' '}
                      <span className="font-semibold text-[#111226]">{service}</span>{' '}
                      and will reach out on <span className="font-semibold text-[#111226]">{phone}</span>{' '}
                      within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex items-center justify-center rounded-full bg-[#5D54E8] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4B42D1] cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-[#111226]">
                      Book Your Free Call or Audit
                    </h2>
                    <p className="mt-1.5 text-sm text-[#4E516B]">
                      Share a few quick details—no long forms or pushy follow-ups.
                    </p>

                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold text-[#111226]"
                          >
                            Your Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'contact-name-error' : undefined}
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                            }}
                            placeholder="Rohan Sharma"
                            className={`mt-1.5 w-full rounded-xl border bg-[#FCFCFF] px-3.5 py-2.5 text-sm text-[#111226] placeholder:text-[#757894] focus:bg-white focus:outline-none ${errors.name
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-[#E6E4FA] focus:border-[#5D54E8]'
                              }`}
                          />
                          {errors.name && (
                            <p id="contact-name-error" className="mt-1 text-xs font-medium text-red-600">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-xs font-semibold text-[#111226]"
                          >
                            Phone / WhatsApp Number *
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            required
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                            }}
                            placeholder="+91 98765 43210"
                            className={`mt-1.5 w-full rounded-xl border bg-[#FCFCFF] px-3.5 py-2.5 text-sm text-[#111226] placeholder:text-[#757894] focus:bg-white focus:outline-none ${errors.phone
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-[#E6E4FA] focus:border-[#5D54E8]'
                              }`}
                          />
                          {errors.phone && (
                            <p id="contact-phone-error" className="mt-1 text-xs font-medium text-red-600">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-business"
                            className="block text-xs font-semibold text-[#111226]"
                          >
                            Business Name &amp; City
                          </label>
                          <input
                            id="contact-business"
                            type="text"
                            value={business}
                            onChange={(e) => setBusiness(e.target.value)}
                            placeholder="Apex Dental Clinic, Pune"
                            className="mt-1.5 w-full rounded-xl border border-[#E6E4FA] bg-[#FCFCFF] px-3.5 py-2.5 text-sm text-[#111226] placeholder:text-[#757894] focus:border-[#5D54E8] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold text-[#111226]"
                          >
                            Email (Optional)
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'contact-email-error' : undefined}
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                            }}
                            placeholder="rohan@company.in"
                            className={`mt-1.5 w-full rounded-xl border bg-[#FCFCFF] px-3.5 py-2.5 text-sm text-[#111226] placeholder:text-[#757894] focus:bg-white focus:outline-none ${errors.email
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-[#E6E4FA] focus:border-[#5D54E8]'
                              }`}
                          />
                          {errors.email && (
                            <p id="contact-email-error" className="mt-1 text-xs font-medium text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-service"
                            className="block text-xs font-semibold text-[#111226]"
                          >
                            What do you need help with?
                          </label>
                          <select
                            id="contact-service"
                            value={service}
                            onChange={(e) => setService(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#E6E4FA] bg-[#FCFCFF] px-3.5 py-2.5 text-sm text-[#111226] focus:border-[#5D54E8] focus:bg-white focus:outline-none"
                          >
                            {SERVICE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-budget"
                            className="block text-xs font-semibold text-[#111226]"
                          >
                            Monthly Ad Budget
                          </label>
                          <select
                            id="contact-budget"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#E6E4FA] bg-[#FCFCFF] px-3.5 py-2.5 text-sm text-[#111226] focus:border-[#5D54E8] focus:bg-white focus:outline-none"
                          >
                            {BUDGET_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold text-[#111226]"
                        >
                          Tell us briefly about your goals *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'contact-message-error' : undefined}
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                          }}
                          placeholder="E.g. We want 100+ monthly WhatsApp inquiries for our clinic, or better ROAS on our D2C store..."
                          className={`mt-1.5 w-full resize-none rounded-xl border bg-[#FCFCFF] px-3.5 py-2.5 text-sm text-[#111226] placeholder:text-[#757894] focus:bg-white focus:outline-none ${errors.message
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#E6E4FA] focus:border-[#5D54E8]'
                            }`}
                        />
                        {errors.message && (
                          <p id="contact-message-error" className="mt-1 text-xs font-medium text-red-600">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5D54E8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(93,84,232,0.22)] transition-colors hover:bg-[#4B42D1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D54E8] focus-visible:ring-offset-2 cursor-pointer"
                      >
                        Send Inquiry
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
