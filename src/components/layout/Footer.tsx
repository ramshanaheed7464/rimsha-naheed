import { PROFILE, NAV_ITEMS } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#27272a] py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[#3f3f46] text-sm">
          © {new Date().getFullYear()}{' '}
          <span className="text-[#52525b]">{PROFILE.name}</span>
        </p>

        <nav className="flex flex-wrap gap-5 justify-center">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[#3f3f46] text-sm hover:text-[#71717a] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="text-[#3f3f46] text-sm">
          Built with React &amp; TypeScript
        </p>
      </div>
    </footer>
  );
}
