import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X, ArrowUpRight, Lock } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ProjectPreview from "./ProjectPreview";
import TechList from "./TechList";
import { ButtonLink } from "./Button";

const ease = [0.22, 1, 0.36, 1];

function useDialogBehaviour(panelRef, closeRef, onClose) {
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      // keep keyboard focus inside the dialog
      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = previousOverflow;
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [panelRef, closeRef, onClose]);
}

function ListBlock({ title, items }) {
  return (
    <div>
      <h4 className="type-label text-snow">{title}</h4>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="grid grid-cols-[0.875rem_1fr] gap-x-2.5 text-[15.5px] leading-relaxed text-haze">
            <span aria-hidden className="mt-[0.6em] size-1.5 rounded-full bg-marigold" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectDialog({ project, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  useDialogBehaviour(panelRef, closeRef, onClose);

  const titleId = `dialog-title-${project.slug}`;

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div aria-hidden onClick={onClose} className="absolute inset-0 bg-[#050a18]/80 backdrop-blur-sm" />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.45, ease }}
        className="relative max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-3xl border border-ridge bg-night shadow-2xl sm:max-w-3xl sm:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex justify-end bg-gradient-to-b from-night via-night/90 to-transparent p-3">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="grid size-10 place-items-center rounded-full border border-ridge bg-raised text-haze transition hover:text-snow"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <div className="-mt-10 px-5 pb-8 sm:px-8 sm:pb-10">
          <ProjectPreview project={project} sizes="(min-width: 768px) 720px, 100vw" eager className="mt-10" />

          <p className="mt-7 text-sm text-dim">
            {project.context}, {project.year}
          </p>
          <h3 id={titleId} className="type-heading mt-1 text-[clamp(1.9rem,4.5vw,2.6rem)] text-snow">
            {project.title}
          </h3>
          <p className="mt-2 text-lg text-snow/85">{project.tagline}</p>
          <p className="mt-5 max-w-[62ch] leading-relaxed text-haze">{project.problem}</p>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <ListBlock title="What it does" items={project.features} />
            {project.contributions && <ListBlock title="My part" items={project.contributions} />}
          </div>

          <div className="mt-8">
            <h4 className="type-label text-snow">Built with</h4>
            <TechList items={project.technologies} className="mt-3" />
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {project.live && (
              <ButtonLink href={project.live.url} external>
                {project.live.label}
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </ButtonLink>
            )}
            {project.github ? (
              <ButtonLink href={project.github} external variant="secondary">
                <FaGithub aria-hidden className="size-4" />
                Source code
              </ButtonLink>
            ) : (
              <span className="inline-flex items-center gap-2 px-2 text-sm text-dim">
                <Lock aria-hidden className="size-3.5" />
                {project.repoNote}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default ProjectDialog;
