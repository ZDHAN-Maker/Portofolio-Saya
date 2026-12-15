import { useState, useEffect } from "react";
import DataImage, {
  listTools,
  toolCategories,
  listProyek,
  projectCategories,
  expertiseList,
} from "./data";
import ProjectModal from "./component/ProjectModal";

const EMAIL = "zidanapriansyah23@gmail.com";

function App() {
  const [selectedToolCat, setSelectedToolCat] = useState("Semua");
  const [selectedProjectCat, setSelectedProjectCat] = useState("Semua");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [formData, setFormData] = useState({ nama: "", email: "", pesan: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 450);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredTools =
    selectedToolCat === "Semua"
      ? listTools
      : listTools.filter((tool) => tool.kategori === selectedToolCat);

  const filteredProjects =
    selectedProjectCat === "Semua"
      ? listProyek
      : listProyek.filter((proyek) => proyek.kategori === selectedProjectCat);

  const visibleProjects =
    selectedProjectCat === "Semua" && !showAllProjects
      ? filteredProjects.slice(0, 6)
      : filteredProjects;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          nama: formData.nama,
          email: formData.email,
          pesan: formData.pesan,
          _subject: `Pesan Portofolio dari ${formData.nama}`,
        }),
      });

      const result = await response.json();
      if (!response.ok || result.success === "false") {
        throw new Error("Gagal mengirim pesan");
      }

      setSubmitStatus({
        type: "success",
        message: "Pesan berhasil terkirim! Terima kasih sudah menghubungi saya.",
      });
      setFormData({ nama: "", email: "", pesan: "" });
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Gagal mengirim pesan lewat form. Silakan coba lagi atau salin email di samping.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero / Beranda */}
      <section
        id="beranda"
        className="pt-10 sm:pt-14 pb-12 grid lg:grid-cols-12 items-center gap-10 lg:gap-8"
      >
        <div className="lg:col-span-7 min-w-0 animate-fade-slow">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs sm:text-sm font-medium mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for Work · Full-Stack &amp; AI Developer
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem]/tight font-bold tracking-tight text-white mb-4">
            Hi, Saya{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-indigo-400 bg-clip-text text-transparent">
              M. Zidhan Apriansyah
            </span>
          </h1>

          <p className="text-base sm:text-lg/relaxed text-zinc-400 max-w-2xl mb-7">
            Pengembang perangkat lunak yang fokus membangun aplikasi web modern, PWA offline-first, sistem ERP, dan integrasi AI — cepat belajar, rapi secara arsitektur, dan siap berkolaborasi di tim maupun mandiri.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-7">
            <a
              href="/CV M. Zidhan Apriansyah.pdf"
              download
              className="bg-violet-600 hover:bg-violet-500 px-5 py-3 rounded-xl font-medium text-sm sm:text-base text-white transition-all duration-300 shadow-lg shadow-violet-600/25 inline-flex items-center gap-2"
            >
              <i className="ri-download-line text-lg" />
              Download CV
            </a>
            <a
              href="#proyek"
              className="bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-3 rounded-xl font-medium text-sm sm:text-base text-zinc-100 transition-all duration-300 inline-flex items-center gap-2"
            >
              Lihat Proyek
              <i className="ri-arrow-down-line text-lg" />
            </a>
            <div className="flex items-center gap-2 sm:ml-1">
              <a
                href="https://github.com/ZDHAN-Maker"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="h-11 w-11 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-violet-500/40 flex items-center justify-center text-zinc-300 hover:text-white transition-all duration-300"
              >
                <i className="ri-github-fill text-xl" />
              </a>
              <a
                href="https://www.linkedin.com/in/m-zidhan-apriansyah-0b05a033a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="h-11 w-11 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-violet-500/40 flex items-center justify-center text-zinc-300 hover:text-white transition-all duration-300"
              >
                <i className="ri-linkedin-fill text-xl" />
              </a>
            </div>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/10 bg-zinc-900/70 backdrop-blur-md text-xs sm:text-sm text-zinc-300">
            <i className="ri-double-quotes-l text-violet-400 text-base shrink-0" />
            <span>Error is not the end, but the beginning of learning.</span>
          </div>
        </div>

        {/* Modern Framed Profile */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-slow-delay">
          <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-violet-600/30 via-fuchsia-500/15 to-indigo-500/30 blur-2xl"
            />
            <div className="relative rounded-3xl border border-white/15 bg-zinc-900/80 p-3 backdrop-blur-xl shadow-2xl">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-zinc-800">
                <img
                  src={DataImage.HeroImage}
                  alt="Foto profil M. Zidhan Apriansyah"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <div>
                  <p className="text-sm font-semibold text-white">M. Zidhan Apriansyah</p>
                  <p className="text-xs text-zinc-400">Web, PWA &amp; AI Builder</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-mono">
                  {listProyek.length}+ Apps
                </span>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/15 bg-zinc-900/90 backdrop-blur-xl shadow-xl absolute -left-8 bottom-14 animate-float-slow">
              <i className="ri-code-s-slash-line text-violet-400 text-lg" />
              <span className="text-xs font-medium text-zinc-200">
                React · Next.js · Laravel
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Tentang (Bento Grid) */}
      <section className="mt-20 sm:mt-28 py-8" id="tentang">
        <div className="mb-8" data-aos="fade-up">
          <p className="text-xs font-mono uppercase tracking-widest text-violet-400 mb-2">
            Tentang Saya
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Membangun Produk Digital yang Fungsional &amp; Terukur
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Main Bio Card */}
          <div
            className="md:col-span-8 p-6 sm:p-8 rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur-md flex flex-col justify-between"
            data-aos="fade-up"
          >
            <p className="text-base sm:text-lg/relaxed text-zinc-300 mb-6">
              Saya senang mengeksplorasi ide baru di bidang pemrograman, pengembangan aplikasi, pemeliharaan server, integrasi API, dan analisis data. Saya percaya teknologi bukan sekadar keterampilan teknis, tetapi sarana menciptakan dampak nyata melalui inovasi digital yang rapi dan mudah digunakan.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <i className="ri-award-line text-violet-400" />
                Asah by Dicoding x Accenture
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <i className="ri-team-line text-violet-400" />
                Siap Tim &amp; Mandiri
              </span>
            </div>
          </div>

          {/* Stats Bento Cards */}
          <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4">
            <div
              className="p-6 rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur-md flex flex-col justify-center"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              <span className="text-3xl sm:text-4xl font-bold text-white mb-1">
                {listProyek.length}
                <span className="text-violet-400">+</span>
              </span>
              <p className="text-xs sm:text-sm text-zinc-400">Proyek Selesai</p>
            </div>
            <div
              className="p-6 rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur-md flex flex-col justify-center"
              data-aos="fade-up"
              data-aos-delay="250"
            >
              <span className="text-3xl sm:text-4xl font-bold text-white mb-1">
                2<span className="text-violet-400">+</span>
              </span>
              <p className="text-xs sm:text-sm text-zinc-400">Tahun Pengalaman</p>
            </div>
          </div>

          {/* Expertise Cards */}
          {expertiseList.map((item, idx) => (
            <div
              key={item.title}
              className="md:col-span-4 p-6 rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur-md hover:border-violet-500/40 transition-colors duration-500"
              data-aos="fade-up"
              data-aos-delay={idx * 120}
            >
              <div className="h-10 w-10 rounded-xl bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-violet-300 mb-4">
                <i className={`${item.icon} text-xl`} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm/relaxed text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Tools with Category Filter */}
        <div className="tools mt-20 sm:mt-24">
          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
            data-aos="fade-up"
          >
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-violet-400 mb-2">
                Tech Stack
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Tools &amp; Teknologi yang Dipakai
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {toolCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedToolCat(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                    selectedToolCat === cat
                      ? "bg-violet-600 text-white shadow-md shadow-violet-600/20"
                      : "bg-white/5 text-zinc-400 border border-white/10 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-3">
            {filteredTools.map((tool) => (
              <div
                key={tool.id}
                className="flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-zinc-900/60 backdrop-blur-sm hover:bg-zinc-800/80 hover:border-violet-500/35 transition-all duration-500 group"
              >
                <img
                  src={tool.gambar}
                  alt={tool.nama}
                  className="w-11 h-11 object-contain bg-zinc-800/90 p-1.5 rounded-lg group-hover:scale-105 transition-transform duration-500 shrink-0"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white truncate">
                    {tool.nama}
                  </h3>
                  <p className="text-xs text-zinc-400 truncate">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proyek */}
      <section className="mt-20 sm:mt-28 py-8" id="proyek">
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10"
          data-aos="fade-up"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-violet-400 mb-2">
              Portofolio Karya
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              Proyek Pilihan
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl">
              Klik kartu untuk melihat detail lengkap, atau kunjungi Live Demo dan repository GitHub secara langsung.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedProjectCat(cat);
                  setShowAllProjects(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                  selectedProjectCat === cat
                    ? "bg-violet-600 text-white shadow-md shadow-violet-600/20"
                    : "bg-white/5 text-zinc-400 border border-white/10 hover:text-white hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {visibleProjects.map((proyek, idx) => {
            const extraTools = proyek.tools.length > 4 ? proyek.tools.length - 4 : 0;
            return (
              <article
                key={proyek.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 120}
                onClick={() => setActiveProject(proyek)}
                className="group cursor-pointer p-4 rounded-2xl border border-white/10 bg-zinc-900/65 backdrop-blur-md flex flex-col hover:border-violet-500/50 hover:-translate-y-1 transition-all duration-500"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-zinc-950 border border-white/5">
                  <img
                    src={proyek.gambar}
                    alt={proyek.nama}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    {proyek.featured && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-zinc-950/85 text-violet-300 border border-violet-500/35 backdrop-blur-sm">
                        Featured
                      </span>
                    )}
                    {proyek.demoUrl && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono bg-zinc-950/85 text-emerald-300 border border-emerald-500/35 backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col flex-1 pt-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-violet-300 transition-colors duration-300">
                      {proyek.nama}
                    </h3>
                  </div>

                  <p className="text-sm/relaxed text-zinc-400 mb-4 line-clamp-3 flex-1">
                    {proyek.desk}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {proyek.tools.slice(0, 4).map((tool, index) => (
                      <span
                        className="py-1 px-2 text-xs border border-white/10 bg-white/5 rounded-md font-medium text-zinc-300"
                        key={index}
                      >
                        {tool}
                      </span>
                    ))}
                    {extraTools > 0 && (
                      <span className="py-1 px-2 text-xs border border-white/10 bg-white/5 rounded-md font-mono text-zinc-400">
                        +{extraTools}
                      </span>
                    )}
                  </div>

                  <div
                    className="mt-auto flex flex-wrap gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {proyek.demoUrl && (
                      <a
                        href={proyek.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[110px] bg-violet-600 hover:bg-violet-500 py-2.5 px-3 rounded-xl text-center text-xs sm:text-sm font-medium text-white transition-colors duration-300 inline-flex items-center justify-center gap-1.5"
                      >
                        <i className="ri-external-link-line" />
                        {proyek.demoLabel || "Live Demo"}
                      </a>
                    )}
                    {proyek.repoUrl && (
                      <a
                        href={proyek.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 min-w-[110px] py-2.5 px-3 rounded-xl text-center text-xs sm:text-sm font-medium border transition-colors duration-300 inline-flex items-center justify-center gap-1.5 ${
                          proyek.demoUrl
                            ? "bg-white/5 border-white/10 hover:bg-white/10 text-zinc-100"
                            : "bg-violet-600 border-violet-500/30 hover:bg-violet-500 text-white"
                        }`}
                      >
                        <i className="ri-github-fill text-base" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {selectedProjectCat === "Semua" && filteredProjects.length > 6 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAllProjects((prev) => !prev)}
              className="px-6 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-violet-500/40 text-sm font-medium text-zinc-200 transition-all duration-300 inline-flex items-center gap-2 cursor-pointer"
            >
              {showAllProjects
                ? "Tampilkan Lebih Sedikit"
                : `Lihat Semua Proyek (${filteredProjects.length})`}
              <i
                className={`${
                  showAllProjects ? "ri-arrow-up-s-line" : "ri-arrow-down-s-line"
                } text-lg`}
              />
            </button>
          </div>
        )}
      </section>

      {/* Kontak (2-Column Layout) */}
      <section className="mt-20 sm:mt-28 py-8" id="kontak">
        <div className="mb-10" data-aos="fade-up">
          <p className="text-xs font-mono uppercase tracking-widest text-violet-400 mb-2">
            Kontak
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Mari Berkolaborasi
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl">
            Punya ide proyek, peluang kerja, atau sekadar ingin berdiskusi? Kirim pesan langsung atau hubungi lewat kanal di bawah.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Info Column */}
          <div
            className="lg:col-span-5 flex flex-col gap-4"
            data-aos="fade-up"
          >
            <div className="p-6 rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur-md">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                Email Langsung
              </p>
              <p className="text-sm sm:text-base font-medium text-white break-all mb-4">
                {EMAIL}
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full py-2.5 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-medium text-zinc-200 transition-colors duration-300 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <i className={copiedEmail ? "ri-check-line text-emerald-400" : "ri-file-copy-line"} />
                {copiedEmail ? "Email Tersalin!" : "Salin Alamat Email"}
              </button>
            </div>

            <div className="p-6 rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur-md flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  Tautan Sosial
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href="https://github.com/ZDHAN-Maker"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/5 hover:border-violet-500/40 hover:bg-white/10 transition-all duration-300 text-sm text-zinc-200"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <i className="ri-github-fill text-xl" />
                      GitHub · ZDHAN-Maker
                    </span>
                    <i className="ri-arrow-right-up-line text-zinc-400" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/m-zidhan-apriansyah-0b05a033a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-white/5 hover:border-violet-500/40 hover:bg-white/10 transition-all duration-300 text-sm text-zinc-200"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <i className="ri-linkedin-fill text-xl text-sky-400" />
                      LinkedIn · M. Zidhan Apriansyah
                    </span>
                    <i className="ri-arrow-right-up-line text-zinc-400" />
                  </a>
                </div>
              </div>
              <p className="text-xs text-zinc-500">
                Terbuka untuk posisi Full-Stack Developer, Frontend Engineer, dan proyek freelance.
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <form
            onSubmit={handleContactSubmit}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur-md"
            autoComplete="off"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            <div className="flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="nama" className="text-sm font-medium text-zinc-200">
                    Nama Lengkap
                  </label>
                  <input
                    id="nama"
                    type="text"
                    name="nama"
                    value={formData.nama}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, nama: e.target.value }))
                    }
                    placeholder="Masukkan Nama"
                    className="w-full border border-white/10 bg-zinc-950/70 p-3 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-zinc-200">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="nama@email.com"
                    className="w-full border border-white/10 bg-zinc-950/70 p-3 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="pesan" className="text-sm font-medium text-zinc-200">
                  Pesan
                </label>
                <textarea
                  name="pesan"
                  id="pesan"
                  rows="5"
                  value={formData.pesan}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, pesan: e.target.value }))
                  }
                  className="w-full border border-white/10 bg-zinc-950/70 p-3 rounded-xl text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
                  placeholder="Ceritakan kebutuhan atau pesanmu di sini..."
                  required
                />
              </div>

              {submitStatus && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 p-3.5 rounded-xl text-sm border ${
                    submitStatus.type === "success"
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                      : "bg-rose-500/10 border-rose-500/30 text-rose-300"
                  }`}
                >
                  <i
                    className={`${
                      submitStatus.type === "success"
                        ? "ri-checkbox-circle-line"
                        : "ri-error-warning-line"
                    } text-lg shrink-0 mt-0.5`}
                  />
                  <span>{submitStatus.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="bg-violet-600 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed p-3.5 rounded-xl w-full font-semibold text-sm sm:text-base text-white cursor-pointer transition-colors duration-300 shadow-lg shadow-violet-600/20 inline-flex items-center justify-center gap-2"
              >
                <i
                  className={
                    submitting
                      ? "ri-loader-4-line animate-spin"
                      : "ri-send-plane-line"
                  }
                />
                {submitting ? "Mengirim Pesan..." : "Kirim Pesan"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

      {/* Back to Top Button */}
      {showTopBtn && (
        <a
          href="#beranda"
          aria-label="Kembali ke atas"
          className="fixed bottom-5 right-5 z-30 h-11 w-11 rounded-xl border border-white/15 bg-zinc-900/90 backdrop-blur-md text-zinc-200 hover:text-white hover:border-violet-500/50 hover:bg-violet-600/20 shadow-xl flex items-center justify-center transition-all duration-300"
        >
          <i className="ri-arrow-up-line text-xl" />
        </a>
      )}
    </>
  );
}

export default App;
