import { useState, useEffect } from "react";

const navLinks = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#proyek", label: "Proyek" },
  { href: "#kontak", label: "Kontak" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "bg-zinc-900/85 backdrop-blur-md border-b border-zinc-800/80"
          : "bg-transparent"
      }`}
    >
      <nav className="py-4 sm:py-5 flex items-center justify-between">
        <a href="#beranda" className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Portofolio<span className="text-violet-500">.</span>
        </a>

        <button
          type="button"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg border border-zinc-700 text-white hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <i className={`${menuOpen ? "ri-close-line" : "ri-menu-3-line"} text-xl`} />
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-base lg:text-lg font-medium text-zinc-300 hover:text-violet-400 transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-2 pb-4 pt-2 border-t border-zinc-800 bg-zinc-900/95 backdrop-blur-md">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 px-3 rounded-lg text-base font-medium text-zinc-200 hover:bg-zinc-800 hover:text-violet-400 transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;
