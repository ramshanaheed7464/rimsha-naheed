import { ArrowRight, Download, ArrowDown } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { SocialIcon } from '../components/ui';

function CodeTerminal() {
  return (
    <div className="bg-[#18181b] border border-[#27272a] rounded-xl overflow-hidden shadow-2xl">
      {/* Terminal bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-[#1f1f23] border-b border-[#27272a]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-auto text-[#52525b] text-xs font-mono">developer.ts</span>
      </div>

      {/* Code body */}
      <pre className="p-6 text-sm font-mono leading-relaxed overflow-x-auto">
        <code>
          <span className="text-[#818cf8]">const </span>
          <span className="text-[#fafafa]">developer </span>
          <span className="text-[#818cf8]">= </span>
          <span className="text-[#71717a]">&#123;</span>{'\n'}
          {'  '}
          <span className="text-[#fafafa]">name</span>
          <span className="text-[#71717a]">: </span>
          <span className="text-[#86efac]">"{PROFILE.name}"</span>
          <span className="text-[#71717a]">,</span>{'\n'}
          {'  '}
          <span className="text-[#fafafa]">role</span>
          <span className="text-[#71717a]">: </span>
          <span className="text-[#86efac]">"Flutter &amp; Full Stack Dev"</span>
          <span className="text-[#71717a]">,</span>{'\n'}
          {'  '}
          <span className="text-[#fafafa]">mobile</span>
          <span className="text-[#71717a]">: [</span>
          <span className="text-[#86efac]">"Flutter"</span>
          <span className="text-[#71717a]">, </span>
          <span className="text-[#86efac]">"Dart"</span>
          <span className="text-[#71717a]">, </span>
          <span className="text-[#86efac]">"GetX"</span>
          <span className="text-[#71717a]">, </span>
          <span className="text-[#86efac]">"BLoC"</span>
          <span className="text-[#71717a]">],</span>{'\n'}
          {'  '}
          <span className="text-[#fafafa]">web</span>
          <span className="text-[#71717a]">: [</span>
          <span className="text-[#86efac]">"React"</span>
          <span className="text-[#71717a]">, </span>
          <span className="text-[#86efac]">"Spring Boot"</span>
          <span className="text-[#71717a]">, </span>
          <span className="text-[#86efac]">"MySQL"</span>
          <span className="text-[#71717a]">],</span>{'\n'}
          {'  '}
          <span className="text-[#fafafa]">principles</span>
          <span className="text-[#71717a]">: [</span>
          <span className="text-[#86efac]">"Clean Arch"</span>
          <span className="text-[#71717a]">, </span>
          <span className="text-[#86efac]">"SOLID"</span>
          <span className="text-[#71717a]">, </span>
          <span className="text-[#86efac]">"MVVM"</span>
          <span className="text-[#71717a]">],</span>{'\n'}
          {'  '}
          <span className="text-[#fafafa]">available</span>
          <span className="text-[#71717a]">: </span>
          <span className="text-[#818cf8]">true</span>{'\n'}
          <span className="text-[#71717a]">&#125;</span>
        </code>
      </pre>

      {/* Status bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#6366f1]/10 border-t border-[#6366f1]/20">
        <span className="flex items-center gap-1.5 text-[#818cf8] text-xs font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
          open to opportunities
        </span>
        <span className="text-[#52525b] text-xs font-mono">Dart / TypeScript</span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Dot-grid background */}
      <div className="absolute inset-0 dot-grid dot-grid-fade opacity-60 pointer-events-none" />

      {/* Subtle top gradient */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#6366f1]/30 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6 py-32 w-full grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — text */}
        <div>
          {/* Availability pill */}
          {PROFILE.available && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181b] border border-[#27272a] text-[#a1a1aa] text-xs mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
              Available for new roles
            </div>
          )}

          <h1 className="text-[#fafafa] text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-5">
            {PROFILE.name.split(' ')[0]}{' '}
            {PROFILE.name.split(' ')[1]}.
          </h1>

          <p className="text-[#6366f1] text-lg font-medium mb-5 tracking-tight">
            {PROFILE.title}
          </p>

          <p className="text-[#71717a] text-base leading-relaxed max-w-lg mb-8">
            {PROFILE.tagline}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-10">
            <button
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-[#6366f1] hover:bg-[#4f46e5] text-white transition-colors duration-150"
            >
              View Projects
              <ArrowRight size={15} />
            </button>
            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-[#18181b] border border-[#3f3f46] text-[#d4d4d8] hover:border-[#6366f1] hover:text-white transition-all duration-150"
            >
              Download CV
              <Download size={15} />
            </a>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <span className="text-[#3f3f46] text-xs font-medium uppercase tracking-widest">
              Find me
            </span>
            <div className="h-px w-6 bg-[#3f3f46]" />
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#52525b] hover:text-[#a1a1aa] hover:bg-[#18181b] border border-transparent hover:border-[#27272a] transition-all duration-150"
              >
                <SocialIcon name={link.icon} size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Right — code terminal */}
        <div className="hidden lg:block">
          <CodeTerminal />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#3f3f46]">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </div>
    </section>
  );
}
