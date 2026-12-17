import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  FiX,
  FiGithub,
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiLayers,
  FiImage,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const ProjectModal = ({ project, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const dialogRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const dialog = dialogRef.current;
    const controls = () => [...dialog.querySelectorAll("button, a[href]")];
    controls()[0]?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const buttons = controls();
      const first = buttons[0];
      const last = buttons.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [onClose]);

  const hasImages = project?.images && project.images.length > 0;

  return (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Dark Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#050b0e]/80 backdrop-blur-sm"
      />

      {/* Modal Dialog */}
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-primary/20 bg-card p-6 text-foreground shadow-2xl sm:p-9"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 bg-foreground/5 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-foreground"
        >
          <FiX size={20} />
        </button>

        {/* Header Info */}
        <div className="pr-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {project.category}
          </span>
          <h3
            id="modal-project-title"
            className="mt-2 text-2xl font-bold sm:text-3xl"
          >
            {project.title}
          </h3>
        </div>

        {/* CONDITIONAL VIEW: Full Details vs Coming Soon */}
        {project.hasDetails ? (
          <div className="mt-7 space-y-8">
            {/* 1. Image Gallery Section */}
            {hasImages ? (
              <div className="space-y-3">
                <div className="gallery-frame">
                  <motion.img
                    key={activeImageIndex}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}
                    src={project.images[activeImageIndex]}
                    alt={`${project.title} screenshot ${activeImageIndex + 1}`}
                    className="h-full w-full object-contain"
                  />
                </div>

                {project.images.length > 1 && (
                  <div className="gallery-controls">
                    <button type="button" aria-label="Previous screenshot"
                      onClick={() => setActiveImageIndex(index => (index + project.images.length - 1) % project.images.length)}>
                      <FiChevronLeft />
                    </button>
                    <span aria-live="polite">{activeImageIndex + 1} / {project.images.length}</span>
                    <button type="button" aria-label="Next screenshot"
                      onClick={() => setActiveImageIndex(index => (index + 1) % project.images.length)}>
                      <FiChevronRight />
                    </button>
                  </div>
                )}

                {/* Thumbnails (if more than 1 image) */}
                {project.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {project.images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Show screenshot ${idx + 1}`}
                        aria-pressed={activeImageIndex === idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                          activeImageIndex === idx
                            ? "border-primary opacity-100"
                            : "border-transparent opacity-50 hover:opacity-80"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3 rounded-2xl border border-dashed border-foreground/15 bg-foreground/[0.02] p-5 text-sm text-muted-foreground">
                <FiImage className="shrink-0 text-primary" size={20} />
                <span>Project preview screenshots will be uploaded soon.</span>
              </div>
            )}

            {/* 2. Project Overview */}
            <div>
              <h4 className="mb-2.5 text-sm font-semibold uppercase tracking-wider text-secondary-foreground">
                Project Overview
              </h4>
              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                {project.overview || project.description}
              </p>
            </div>

            {/* 3. Key Features */}
            {project.highlights && (
              <div>
                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary-foreground">
                  Key Features
                </h4>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-foreground/5 bg-foreground/[0.03] p-3 text-sm text-secondary-foreground"
                    >
                      <FiCheck className="mt-0.5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 4. Future Updates / Roadmap */}
            {project.futureUpdates && project.futureUpdates.length > 0 && (
              <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5">
                <div className="mb-3 flex items-center gap-2 text-primary">
                  <FiClock size={18} />
                  <h4 className="text-sm font-semibold uppercase tracking-wider">
                    Future Updates & Roadmap
                  </h4>
                </div>
                <ul className="space-y-2.5">
                  {project.futureUpdates.map((update) => (
                    <li
                      key={update}
                      className="flex items-start gap-2.5 text-sm text-secondary-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{update}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          /* COMING SOON VIEW */
          <div className="my-8 flex flex-col items-center rounded-2xl border border-dashed border-primary/25 bg-background/60 px-6 py-12 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <FiLayers size={26} />
            </div>
            <span className="mb-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-medium text-primary">
              Case Study Coming Soon
            </span>
            <h4 className="mt-2 text-xl font-semibold text-foreground">
              Detailed documentation & screenshots are on the way
            </h4>
            <p className="mt-2.5 max-w-md text-sm leading-6 text-muted-foreground">
              {project.description}
            </p>
          </div>
        )}

        {/* Footer: Tech Stack & Links */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-foreground/10 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-foreground/10 bg-foreground/[0.04] px-3 py-1 text-xs text-secondary-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.githubLinks?.map(({ label, url }) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-foreground/10 bg-foreground/[0.05] px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <FiGithub size={15} />
                {label}
              </a>
            ))}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary"
              >
                Live Demo
                <FiArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;
