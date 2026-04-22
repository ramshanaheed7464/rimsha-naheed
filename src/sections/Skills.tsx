import { useState } from 'react';
import { SKILLS } from '../data/portfolio';
import type { SkillCategory } from '../types';
import { SectionTitle } from '../components/ui';

const CATEGORIES: { key: SkillCategory | 'all'; label: string }[] = [
  { key: 'all',      label: 'All'           },
  { key: 'mobile',   label: 'Mobile'        },
  { key: 'frontend', label: 'Web / Frontend' },
  { key: 'backend',  label: 'Backend'       },
  { key: 'tools',    label: 'Tools & Arch'  },
];

function SkillRow({ name, level }: { name: string; level: number }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-[#a1a1aa] text-sm w-44 shrink-0">{name}</span>
      <div className="flex-1 h-1.5 bg-[#27272a] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-[#6366f1] transition-all duration-500"
          style={{ width: `${level}%` }}
        />
      </div>
      <span className="text-[#52525b] text-xs w-8 text-right tabular-nums">{level}%</span>
    </div>
  );
}

export function Skills() {
  const [active, setActive] = useState<SkillCategory | 'all'>('all');
  const filtered = active === 'all' ? SKILLS : SKILLS.filter((s) => s.category === active);

  return (
    <section id="skills" className="py-24 px-6 border-t border-[#27272a]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Left heading + filters */}
          <div className="lg:col-span-4">
            <SectionTitle
              eyebrow="Skills"
              heading="What I work with."
              subheading="From Flutter mobile to full-stack web — built through real projects."
            />

            <div className="flex flex-col gap-1">
              {CATEGORIES.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-left transition-colors duration-150 ${
                    active === key
                      ? 'bg-[#18181b] border border-[#3f3f46] text-[#fafafa]'
                      : 'text-[#52525b] hover:text-[#a1a1aa] border border-transparent'
                  }`}
                >
                  {active === key && (
                    <span className="w-1 h-4 rounded-full bg-[#6366f1]" />
                  )}
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Right — skill bars */}
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-5 pt-0 lg:pt-14">
              {filtered.map((skill) => (
                <SkillRow key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
