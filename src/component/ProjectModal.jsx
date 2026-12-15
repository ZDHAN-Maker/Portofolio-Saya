import { useEffect } from "react";
import { translations } from "../translations";

const ProjectModal = ({
  project,
  lang,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) => {
  const t = translations[lang];

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onPrev();
      if (e.key === "ArrowRight" && hasNext) onNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!project) return null;

  const description = lang === "en" && project.deskEn ? project.deskEn : project.desk;
  const role = lang === "en" ? project.roleEn : project.roleId;
  const features = lang === "en" ? project.featuresEn : project.featuresId;
  const demoText =
    lang === "en"
      ? project.demoLabelEn || t.projects.liveDemo
      : project.demoLabel || t.projects.liveDemo;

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
          aria-label={t.modal.closeLabel}
          className="sticky top-0 float-right z-10 h-9 w-9 rounded-xl border border-white/10 bg-zinc-800/90 text-zinc-300 hover:text-white hover:bg-zinc-700 transition-colors flex items-center justify-center cursor-pointer"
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
          {project.year && (
            <span className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 text-zinc-400 border border-white/10">
              {project.year}
            </span>
          )}
        </div>

        <h3 id="project-modal-title" className="text-2xl font-bold text-white mb-2">
          {project.nama}
        </h3>

        {role && (
          <p className="text-xs font-mono text-zinc-400 mb-4">
            {t.modal.role}: <span className="text-zinc-200">{role}</span>
          </p>
        )}

        <p className="text-sm sm:text-base/relaxed text-zinc-300 mb-5">
          {description}
        </p>

        {features && features.length > 0 && (
          <div className="mb-5 p-4 rounded-xl border border-white/10 bg-white/[0.03]">
            <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2.5">
              {t.modal.features}
            </p>
            <ul className="space-y-2">
              {features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300"
                >
                  <i className="ri-checkbox-circle-line text-violet-400 text-base shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-6">
          <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
            {t.modal.tech}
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
              {demoText}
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
              {t.modal.repo}
            </a>
          )}
        </div>

        {(hasPrev || hasNext) && (
          <div className="flex items-center justify-between gap-3 mt-4 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed text-zinc-200 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <i className="ri-arrow-left-s-line text-base" />
              {t.modal.prev}
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed text-zinc-200 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              {t.modal.next}
              <i className="ri-arrow-right-s-line text-base" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectModal;
