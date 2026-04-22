import { MapPin, Mail, Code2, Rocket, Users, Coffee } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionTitle } from '../components/ui';

const STATS = [
  { value: '5+', label: 'Years of experience' },
  { value: '30+', label: 'Projects shipped' },
  { value: '800+', label: 'npm downloads / week' },
  { value: '4', label: 'Engineers mentored' },
];

const VALUES = [
  { icon: Code2, label: 'Clean Architecture', desc: 'SOLID, DRY, readable first — code is read more than it is written.' },
  { icon: Rocket, label: 'Ship Iteratively', desc: 'CI/CD, feature flags, and small PRs. Shipping beats perfecting.' },
  { icon: Users, label: 'Team-first Mindset', desc: 'Async docs, clear PR descriptions, and unblocking teammates quickly.' },
  { icon: Coffee, label: 'Lifelong Learner', desc: 'OSS contributions, tech writing, and attending local meetups.' },
];

export function About() {
  return (
    <section id="about" className="py-24 px-6 border-t border-[#27272a]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left col */}
          <div className="lg:col-span-5">
            <SectionTitle eyebrow="About" heading="A little about me." />

            <p className="text-[#71717a] leading-relaxed mb-6">{PROFILE.bio}</p>

            <div className="flex flex-col gap-2.5 mb-8">
              <div className="flex items-center gap-2.5 text-[#71717a] text-sm">
                <MapPin size={14} className="text-[#6366f1] shrink-0" />
                {PROFILE.location}
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Mail size={14} className="text-[#6366f1] shrink-0" />
                <a href={`mailto:${PROFILE.email}`} className="text-[#71717a] hover:text-[#a1a1aa] transition-colors">
                  {PROFILE.email}
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {STATS.map((s) => (
                <div key={s.label} className="bg-[#18181b] border border-[#27272a] rounded-xl p-4">
                  <p className="text-[#fafafa] text-2xl font-bold mb-0.5">{s.value}</p>
                  <p className="text-[#52525b] text-xs">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right col — values */}
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-4 mt-0 lg:mt-14">
              {VALUES.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="bg-[#18181b] border border-[#27272a] rounded-xl p-5 hover:border-[#3f3f46] transition-colors duration-200"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#6366f1]/10 border border-[#6366f1]/20 flex items-center justify-center mb-4">
                    <Icon size={16} className="text-[#818cf8]" />
                  </div>
                  <h3 className="text-[#d4d4d8] text-sm font-semibold mb-1.5">{label}</h3>
                  <p className="text-[#52525b] text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
