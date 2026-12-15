import { useState, useEffect } from "react";

const PreLoader = () => {
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 550);
    const removeTimer = setTimeout(() => setRemoved(true), 950);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[#09090b] transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative flex items-center justify-center">
        <div className="absolute h-16 w-16 rounded-full bg-violet-600/20 blur-xl" />
        <div
          role="status"
          className="h-10 w-10 rounded-full border-2 border-zinc-800 border-t-violet-500 animate-spin"
        >
          <span className="sr-only">Loading...</span>
        </div>
      </div>
      <p className="text-xs font-mono tracking-widest uppercase text-zinc-500">
        ZDHAN.DEV
      </p>
    </div>
  );
};

export default PreLoader;
