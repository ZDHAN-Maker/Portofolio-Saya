const Footer = () => {
  return (
    <footer className="mt-24 py-8 border-t border-zinc-800 flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center">
      <a href="#beranda" className="text-2xl font-bold text-white">
        Portofolio<span className="text-violet-500">.</span>
      </a>
      <div className="flex flex-wrap justify-center gap-6 text-zinc-400">
        <a href="#beranda" className="hover:text-white transition-colors">
          Beranda
        </a>
        <a href="#tentang" className="hover:text-white transition-colors">
          Tentang
        </a>
        <a href="#proyek" className="hover:text-white transition-colors">
          Proyek
        </a>
        <a href="#kontak" className="hover:text-white transition-colors">
          Kontak
        </a>
      </div>
      <div className="flex items-center gap-4 text-zinc-300">
        <a
          href="https://github.com/ZDHAN-Maker"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub M. Zidhan Apriansyah"
          className="hover:text-violet-400 transition-colors"
        >
          <i className="ri-github-fill ri-2x" />
        </a>
        <a
          href="https://www.linkedin.com/in/m-zidhan-apriansyah-0b05a033a/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn M. Zidhan Apriansyah"
          className="hover:text-violet-400 transition-colors"
        >
          <i className="ri-linkedin-fill ri-2x" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
