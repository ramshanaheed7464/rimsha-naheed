import { EXPERIENCES } from '../data/portfolio';
import { SectionTitle, Badge } from '../components/ui';

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 border-t border-[#27272a]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <SectionTitle
              eyebrow="Experience"
              heading="Where I've worked."
              subheading="My professional journey building software at scale."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-col">
              {EXPERIENCES.map((exp, idx) => (
                <div
                  key={exp.id}
                  className={`relative pl-8 ${idx !== EXPERIENCES.length - 1 ? 'pb-10 mb-0' : ''}`}
                >
                  {/* Vertical line */}
                  {idx !== EXPERIENCES.length - 1 && (
                    <div className="absolute left-[5px] top-5 bottom-0 w-px bg-[#27272a]" />
                  )}
                  {/* Dot */}
                  <div className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-[#18181b] border-2 border-[#6366f1]" />

                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h3 className="text-[#fafafa] font-semibold text-base">{exp.role}</h3>
                    <span className="text-[#52525b] text-xs font-mono">{exp.period}</span>
                  </div>

                  <p className="text-[#6366f1] text-sm mb-4 font-medium">{exp.company}</p>

                  <ul className="flex flex-col gap-2 mb-4">
                    {exp.description.map((point, i) => (
                      <li key={i} className="flex gap-2.5 text-[#71717a] text-sm leading-relaxed">
                        <span className="mt-2 w-1 h-1 rounded-full bg-[#3f3f46] shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} label={tech} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
