export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-bronze/40 bg-deep px-6 py-8 text-sm text-muted">
      <span className="font-serif text-2xl tracking-[0.14em] text-cream">FERRO</span>
      <nav className="flex gap-6"><a href="#/impressum">Impressum</a><a href="#/datenschutz">Datenschutz</a><a href="#/admin">Admin</a></nav>
    </footer>
  )
}
