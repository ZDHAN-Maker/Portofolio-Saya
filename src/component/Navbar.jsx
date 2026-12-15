import { useState, useEffect } from "react";

const navLinks = [
  { href: "#beranda", id: "beranda", label: "Beranda" },
  { href: "#tentang", id: "tentang", label: "Tentang" },
  { href: "#proyek", id: "proyek", label: "Proyek" },
  { href: "#kontak", id: "kontak", label: "Kontak" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("beranda");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const scrollPos = window.scrollY + 140;
      let current = "beranda";
      for (const item of navLinks) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 pt-3 sm:pt-4">
      <nav
        className={`flex items-center justify-between px-4 sm:px-6 py-3 rounded-2xl transition-all duration-500 ${
          scrolled || menuOpen
            ? "bg-zinc-900/80 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/30"
            : "bg-transparent border border-transparent"
        }`}
      >
        <a
          href="#beranda"
          className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-1"
        >
          <span>Zidhan</span>
          <span className="text-violet-400">.dev</span>
        </a>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-1.5">
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-violet-600/20 text-violet-300 border border-violet-500/30"
                      : "text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center gap-2">
          <a
            href="#kontak"
            className="px-4 py-2 rounded-xl text-sm font-medium bg-violet-600 hover:bg-violet-500 text-white transition-colors duration-300"
          >
            Hubungi Saya
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-xl border border-white/10 bg-white/5 text-zinc-200 hover:bg-white/10 transition-colors cursor-pointer"
        >
          <i className={`${menuOpen ? "ri-close-line" : "ri-menu-3-line"} text-xl`} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
          menuOpen ? "max-h-72 opacity-100 mt-2" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-1 p-3 rounded-2xl border border-white/10 bg-zinc-900/95 backdrop-blur-xl shadow-xl shadow-black/40">
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-2.5 px-3.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-violet-600/20 text-violet-300"
                      : "text-zinc-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
