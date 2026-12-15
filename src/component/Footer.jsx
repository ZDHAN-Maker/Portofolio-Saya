import { translations } from "../translations";

const Footer = ({ lang }) => {
  const t = translations[lang];

  return (
    <footer className="mt-24 py-8 border-t border-white/10 flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center text-sm">
      <div className="flex flex-col md:items-start items-center gap-1">
        <a href="#beranda" className="text-xl font-bold text-white">
          Zidhan<span className="text-violet-400">.dev</span>
        </a>
        <p className="text-zinc-500 text-xs">{t.footer.note}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-6 text-zinc-400">
        <a href="#beranda" className="hover:text-white transition-colors duration-300">
          {t.nav.beranda}
        </a>
        <a href="#tentang" className="hover:text-white transition-colors duration-300">
          {t.nav.tentang}
        </a>
        <a href="#pengalaman" className="hover:text-white transition-colors duration-300">
          {t.nav.pengalaman}
        </a>
        <a href="#proyek" className="hover:text-white transition-colors duration-300">
          {t.nav.proyek}
        </a>
        <a href="#kontak" className="hover:text-white transition-colors duration-300">
          {t.nav.kontak}
        </a>
      </div>

      <div className="flex items-center gap-3">
        <a
          href="https://github.com/ZDHAN-Maker"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub M. Zidhan Apriansyah"
          className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-zinc-300 hover:text-white hover:border-violet-500/40 hover:bg-violet-600/10 transition-all duration-300"
        >
          <i className="ri-github-fill text-xl" />
        </a>
        <a
          href="https://www.linkedin.com/in/m-zidhan-apriansyah-0b05a033a/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn M. Zidhan Apriansyah"
          className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-zinc-300 hover:text-white hover:border-violet-500/40 hover:bg-violet-600/10 transition-all duration-300"
        >
          <i className="ri-linkedin-fill text-xl" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
