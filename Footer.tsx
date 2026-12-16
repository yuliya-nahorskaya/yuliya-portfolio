export default function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-white">
      <div className="container-wide section-pad flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 text-xs font-bold text-white">
            Y
          </span>
          <span className="text-sm font-semibold text-ink">Yuliya</span>
        </a>

        <p className="text-sm text-ink-muted">
          © 2026 Yuliya — Graphic Designer
        </p>

        <nav className="flex items-center gap-5">
          {[
            { href: "#portfolio", label: "Работы" },
            { href: "#services", label: "Услуги" },
            { href: "#contacts", label: "Контакты" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-muted transition hover:text-teal-700"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
