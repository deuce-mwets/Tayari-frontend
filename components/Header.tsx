const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#how", label: "How It Works" },
  { href: "#motorcycles", label: "Motorcycles" },
  { href: "#requirements", label: "Requirements" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-[100] bg-white/85 backdrop-blur-md border-b border-[--line]">
      <nav className="max-w-[1180px] mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 font-display font-bold text-lg text-purple-deep">
          <div className="w-[34px] h-[34px] rounded-[9px] bg-gradient-to-br from-purple to-purple-deep flex items-center justify-center text-gold font-bold text-base">
            TR
          </div>
          Tayari Rides
        </a>
        <div className="hidden md:flex gap-8 items-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/75 hover:text-ink transition-opacity"
            >
              {link.label}
            </a>
          ))}
        </div>
        <a href="/apply" className="btn btn-gold">
          Apply Now
        </a>
      </nav>
    </header>
  );
}
