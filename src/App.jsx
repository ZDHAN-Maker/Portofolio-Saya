import DataImage, { listTools, listProyek } from "./data";

function App() {
  return (
    <>
      {/* Hero / Beranda */}
      <section
        id="beranda"
        className="hero grid md:grid-cols-2 items-center pt-8 sm:pt-12 gap-8 lg:gap-12 grid-cols-1 w-full"
      >
        <div className="min-w-0 animate__animated animate__fadeInUp">
          <div className="flex items-center gap-3 mb-6 bg-zinc-800/90 border border-zinc-700/60 w-fit max-w-full px-4 py-3 rounded-2xl">
            <img
              src={DataImage.HeroImage}
              alt="M. Zidhan Apriansyah"
              className="w-10 h-10 object-cover rounded-md shrink-0"
              loading="lazy"
            />
            <p className="text-sm sm:text-base lg:text-lg text-zinc-200 min-w-0">
              &ldquo;Error is not the end, but the beginning of learning.&rdquo; 😊
            </p>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl/tight font-bold mb-5">
            Hi, Nama Saya M. Zidhan Apriansyah
          </h1>
          <p className="text-sm sm:text-base/loose mb-7 text-zinc-400">
            Selalu mencapai target dalam menjalankan tugas, memiliki keterampilan interpersonal yang baik, dan menjunjung tinggi etos kerja yang positif; berpengalaman dalam pengembangan perangkat lunak, pemeliharaan server, pemecahan masalah TI, dan integrasi API, dengan keahlian di bidang UI/UX, pengembangan front-end dan back-end, basis data, serta analisis data; cepat belajar, mudah beradaptasi, mampu bekerja baik dalam tim maupun secara mandiri, serta bersedia ditugaskan ke lokasi mana pun.
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="/CV M. Zidhan Apriansyah.pdf"
              download
              className="bg-violet-700 px-5 py-3.5 rounded-xl font-medium hover:bg-violet-600 transition-colors inline-flex items-center gap-2"
            >
              Download CV <i className="ri-download-line ri-lg" />
            </a>
            <a
              href="#proyek"
              className="bg-zinc-800 border border-zinc-700 px-5 py-3.5 rounded-xl font-medium hover:bg-zinc-700 transition-colors inline-flex items-center gap-2"
            >
              Lihat Proyek <i className="ri-arrow-down-line ri-lg" />
            </a>
          </div>
        </div>
        <img
          src={DataImage.HeroImage}
          alt="Foto profil M. Zidhan Apriansyah"
          className="w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[500px] mx-auto md:ml-auto rounded-2xl animate__animated animate__fadeInUp"
          loading="lazy"
        />
      </section>

      {/* Tentang */}
      <section className="tentang mt-24 sm:mt-32 py-10" id="tentang">
        <div
          className="w-full p-6 sm:p-10 bg-zinc-800/90 border border-zinc-700/50 rounded-xl"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-once="true"
        >
          <img
            src={DataImage.HeroImage}
            alt="M. Zidhan Apriansyah"
            className="w-12 h-12 object-cover rounded-md mb-6 sm:hidden"
            loading="lazy"
          />
          <p className="text-base sm:text-xl/loose mb-8 text-zinc-200">
            Saya senang mengeksplorasi ide-ide baru dan terus mencari peluang untuk berkembang, terutama di bidang-bidang seperti analisis data, pemrograman, dan pengembangan aplikasi. Saya percaya bahwa mempelajari teknologi bukan hanya sekadar keterampilan, tetapi juga cara untuk membentuk masa depan. Saya didorong oleh rasa ingin tahu, dipandu oleh tujuan, dan selalu ingin terhubung dengan orang lain di industri teknologi yang memiliki visi yang sama untuk menciptakan dampak yang berarti melalui inovasi digital.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <img
              src={DataImage.HeroImage}
              alt="M. Zidhan Apriansyah"
              className="w-12 h-12 object-cover rounded-md sm:block hidden"
              loading="lazy"
            />
            <div className="flex items-center gap-8">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-1">
                  {listProyek.length} <span className="text-violet-500">+</span>
                </h2>
                <p className="text-sm sm:text-base text-zinc-400">Proyek Selesai</p>
              </div>
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-1">
                  2 <span className="text-violet-500">+</span>
                </h2>
                <p className="text-sm sm:text-base text-zinc-400">Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tools */}
        <div className="tools mt-24 sm:mt-32">
          <h2
            className="text-3xl sm:text-4xl/snug font-bold mb-3"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-once="true"
          >
            Tools yang Dipakai
          </h2>
          <p
            className="w-full max-w-4xl text-base/loose text-zinc-400"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="150"
            data-aos-once="true"
          >
            Berikut ini beberapa tools dan teknologi yang biasa saya gunakan dalam pengembangan aplikasi
          </p>
          <div className="tools-box mt-10 sm:mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((tool, index) => (
              <div
                className="flex items-center gap-3 p-3 border border-zinc-700/80 rounded-lg hover:bg-zinc-800 hover:border-zinc-600 transition-colors group"
                key={tool.id}
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay={(index % 4) * 80}
                data-aos-once="true"
              >
                <img
                  src={tool.gambar}
                  alt={tool.nama}
                  className="w-12 h-12 object-contain bg-zinc-800 p-1.5 rounded-md group-hover:bg-zinc-900 shrink-0"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <h3 className="font-bold truncate">{tool.nama}</h3>
                  <p className="text-sm text-zinc-400 truncate">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proyek */}
      <section className="proyek mt-24 sm:mt-32 py-10" id="proyek">
        <h2
          className="text-center text-3xl sm:text-4xl font-bold mb-2"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-once="true"
        >
          Proyek
        </h2>
        <p
          className="text-base/loose text-center text-zinc-400 max-w-2xl mx-auto"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-once="true"
        >
          Berikut ini beberapa proyek pilihan yang telah saya bangun beserta live demo dan repository GitHub-nya
        </p>

        <div className="proyek-box mt-10 sm:mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {listProyek.map((proyek) => (
            <article
              key={proyek.id}
              className="p-4 bg-zinc-800/90 border border-zinc-700/50 rounded-xl flex flex-col hover:border-violet-500/50 transition-colors"
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-once="true"
            >
              <div className="aspect-video w-full overflow-hidden rounded-lg bg-zinc-900">
                <img
                  src={proyek.gambar}
                  alt={proyek.nama}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-col flex-1 pt-4">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">{proyek.nama}</h3>
                <p className="text-sm sm:text-base/relaxed text-zinc-300 mb-4 flex-1">
                  {proyek.desk}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {proyek.tools.map((tool, index) => (
                    <span
                      className="py-1 px-2.5 text-xs sm:text-sm border border-zinc-600 bg-zinc-700/70 rounded-md font-medium text-zinc-200"
                      key={index}
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-2.5">
                  {proyek.demoUrl && (
                    <a
                      href={proyek.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[120px] bg-violet-700 py-2.5 px-3 rounded-lg text-center text-sm font-medium border border-violet-500/40 hover:bg-violet-600 transition-colors inline-flex items-center justify-center gap-1.5"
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
                      className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-lg text-center text-sm font-medium border transition-colors inline-flex items-center justify-center gap-1.5 ${
                        proyek.demoUrl
                          ? "bg-zinc-700/80 border-zinc-600 hover:bg-zinc-700 text-white"
                          : "bg-violet-700 border-violet-500/40 hover:bg-violet-600 text-white"
                      }`}
                    >
                      <i className="ri-github-fill text-base" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Kontak Saya */}
      <section className="kontak mt-24 sm:mt-32 py-10" id="kontak">
        <h2
          className="text-3xl sm:text-4xl mb-2 font-bold text-center"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-once="true"
        >
          Kontak
        </h2>
        <p
          className="text-base/loose text-center mb-10 text-zinc-400"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="150"
          data-aos-once="true"
        >
          Terhubung atau kolaborasi dengan saya
        </p>
        <form
          action="https://formsubmit.co/zidanapriansyah23@gmail.com"
          method="POST"
          className="bg-zinc-800/90 border border-zinc-700/50 p-6 sm:p-10 w-full max-w-3xl mx-auto rounded-xl"
          autoComplete="off"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="250"
          data-aos-once="true"
        >
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="nama" className="font-semibold">
                Nama Lengkap
              </label>
              <input
                id="nama"
                type="text"
                name="nama"
                placeholder="Masukkan Nama"
                className="w-full border border-zinc-600 bg-zinc-900/60 p-3 rounded-lg focus:outline-none focus:border-violet-500"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-semibold">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Masukkan Email"
                className="w-full border border-zinc-600 bg-zinc-900/60 p-3 rounded-lg focus:outline-none focus:border-violet-500"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="pesan" className="font-semibold">
                Pesan
              </label>
              <textarea
                name="pesan"
                id="pesan"
                rows="6"
                className="w-full border border-zinc-600 bg-zinc-900/60 p-3 rounded-lg focus:outline-none focus:border-violet-500"
                placeholder="Tulis pesan..."
                required
              />
            </div>
          </div>
          <div className="text-center mt-6">
            <button
              type="submit"
              className="bg-violet-700 p-3.5 rounded-lg w-full font-semibold cursor-pointer border border-violet-500/40 hover:bg-violet-600 transition-colors"
            >
              Kirim Pesan
            </button>
          </div>
        </form>
      </section>
    </>
  );
}

export default App;
