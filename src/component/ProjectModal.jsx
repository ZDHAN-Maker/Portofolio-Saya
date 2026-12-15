import { useEffect } from "react";

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-zinc-900/95 p-5 sm:p-6 shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail proyek"
          className="absolute top-4 right-4 z-10 h-9 w-9 rounded-xl border border-white/10 bg-zinc-800/90 text-zinc-300 hover:text-white hover:bg-zinc-700 transition-colors flex items-center justify-center cursor-pointer"
        >
          <i className="ri-close-line text-xl" />
        </button>

        <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-950 mb-5">
          <img
            src={project.gambar}
            alt={project.nama}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-lg text-xs font-mono bg-violet-500/15 text-violet-300 border border-violet-500/25">
            {project.kategori}
          </span>
          {project.demoUrl && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          )}
        </div>

        <h3 id="project-modal-title" className="text-2xl font-bold text-white mb-3">
          {project.nama}
        </h3>
        <p className="text-sm sm:text-base/relaxed text-zinc-300 mb-5">
          {project.desk}
        </p>

        <div className="mb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
            Teknologi yang Digunakan
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool, index) => (
              <span
                key={index}
                className="py-1 px-2.5 text-xs rounded-lg border border-white/10 bg-white/5 text-zinc-200 font-medium"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] bg-violet-600 hover:bg-violet-500 py-2.5 px-4 rounded-xl text-sm font-medium text-white transition-colors inline-flex items-center justify-center gap-2"
            >
              <i className="ri-external-link-line" />
              {project.demoLabel || "Live Demo"}
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] bg-white/5 hover:bg-white/10 border border-white/10 py-2.5 px-4 rounded-xl text-sm font-medium text-white transition-colors inline-flex items-center justify-center gap-2"
            >
              <i className="ri-github-fill text-lg" />
              Repository GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
