import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { SocialIcon } from '../components/ui/SocialIcon';
import { PROJECTS } from '../data/portfolio';
import { SectionTitle, Badge } from '../components/ui';

function ProjectCard({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <article className="group bg-[#18181b] border border-[#27272a] rounded-xl p-6 hover:border-[#3f3f46] transition-colors duration-200 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-[#fafafa] font-semibold text-base leading-tight">
          {project.title}
        </h3>
        <div className="flex gap-2 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#52525b] hover:text-[#a1a1aa] transition-colors"
            >
              <SocialIcon name="github" size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live demo"
              className="text-[#52525b] hover:text-[#a1a1aa] transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      <p className="text-[#52525b] text-sm leading-relaxed flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#27272a]">
        {project.tags.map((tag) => (
          <Badge key={tag} label={tag} />
        ))}
      </div>
    </article>
  );
}

export function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-6 border-t border-[#27272a]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <SectionTitle eyebrow="Projects" heading="Selected work." />
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 text-sm text-[#52525b] hover:text-[#a1a1aa] transition-colors mb-12"
          >
            All projects
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>

        {others.length > 0 && (
          <div className="grid md:grid-cols-2 gap-4">
            {others.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
