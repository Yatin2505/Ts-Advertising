import { CheckCircle2, FileBarChart2, MapPin, Clock } from 'lucide-react';

const HIGHLIGHTS = [
  {
    title: 'Real Leads & Sales',
    detail: 'Focused on phone calls, WhatsApp inquiries, and online orders.',
    icon: CheckCircle2,
  },
  {
    title: 'Clear Monthly Reports',
    detail: 'Simple numbers showing spend, leads, and return—no jargon.',
    icon: FileBarChart2,
  },
  {
    title: 'Built for India',
    detail: 'Campaigns tailored for Metro, Tier-2, and pan-India buyers.',
    icon: MapPin,
  },
  {
    title: '48-Hour Free Audit',
    detail: 'Fast review of your ads and website before you spend a rupee.',
    icon: Clock,
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Why Indian businesses choose TS-Advertising"
      className="border-y border-[#E6E4FA]/80 bg-white py-10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F3FE] text-[#5D54E8]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-[#111226]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E516B]">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
