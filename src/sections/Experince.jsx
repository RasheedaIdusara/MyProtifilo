import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { FiBookOpen, FiCode, FiArrowUpRight } from "react-icons/fi";
import { education, practicalExperience } from "../data/journey";
import { GlassSection, Reveal } from "../components/MotionPrimitives";

const Experience = () => {
  const [showDegreeStatus, setShowDegreeStatus] = useState(false);
  const [certificate, setCertificate] = useState(null);
  const preview = useRef(null);
  const timeline = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 80%", "end 65%"] });
  return (
    <GlassSection
      id="experience"
      className="scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <Reveal>
          <div className="mb-16 max-w-2xl">
            <p className="glass-kicker">My Journey</p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Learning. Building.
              <span className="text-primary"> Growing.</span>
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              A journey of continuous learning, practical software development,
              and exploring technologies through hands-on projects.
            </p>
          </div>
        </Reveal>

        {/* Two Column Layout */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* EDUCATION */}
          <div>
            <Reveal>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FiBookOpen size={22} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold">Education</h3>
              </div>
            </Reveal>

            {/* Animated Education Timeline */}
            <div ref={timeline} className="education-timeline">
              <motion.span aria-hidden="true" className="timeline-progress"
                style={{ scaleY: reduceMotion ? 1 : scrollYProgress }} />
              <ol className="relative pl-7">
                {education.map((item, idx) => (
                  <li key={item.id} className="relative pb-5 last:pb-0">
                    {/* Animated Timeline Dot */}
                    <motion.span
                      aria-hidden="true"
                      initial={reduceMotion ? false : { scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 20,
                        delay: 0.15 + idx * 0.15,
                      }}
                      className="absolute -left-[34px] top-7 h-3.5 w-3.5 rounded-full border-2 border-surface bg-primary shadow-[0_0_12px_rgba(45,212,191,0.7)]"
                    />

                    <Reveal delay={idx * 0.12}>
                      <div className="glass-panel education-card p-6">
                        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                          {item.level}
                        </span>

                        <h4 className="mt-3 text-lg font-semibold">
                          {item.certificatePending ? (
                            <button
                              type="button"
                              aria-expanded={showDegreeStatus}
                              aria-controls="degree-certificate-status"
                              onClick={() => setShowDegreeStatus((visible) => !visible)}
                              className="inline-flex cursor-pointer items-center gap-2 text-left hover:text-primary after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline"
                            >
                              {item.qualification}
                              <FiBookOpen size={16} className="text-primary" aria-hidden="true" />
                            </button>
                          ) : item.qualification}
                        </h4>

                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                          {item.description}
                        </p>
                        {item.certificatePending && (
                          <p id="degree-certificate-status" hidden={!showDegreeStatus} className="mt-4 text-sm font-medium text-primary">
                            Coming soon
                          </p>
                        )}
                        {item.certificateUrl && (
                          <button
                            type="button"
                            aria-haspopup="dialog"
                            onClick={() => {
                              setCertificate(item);
                              preview.current.showModal();
                            }}
                            aria-label={`View ${item.qualification} certificate`}
                            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline"
                          >
                            View certificate <FiArrowUpRight aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* PRACTICAL EXPERIENCE */}
          <div>
            <Reveal>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FiCode size={22} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold">Practical Experience</h3>
              </div>
            </Reveal>

            <div className="space-y-5">
              {practicalExperience.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.09} x={18} y={8}>
                  <div className="glass-panel group experience-card p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="text-lg font-semibold">{item.title}</h4>
                      <FiCode
                        size={19}
                        className="shrink-0 text-primary transition-transform duration-300 group-hover:rotate-12"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-2 text-sm font-medium text-primary">
                      {item.project}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-foreground/10 bg-foreground/[0.04] px-3 py-1.5 text-xs text-secondary-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Link */}
        <Reveal delay={0.2}>
          <div className="mt-14 border-t border-foreground/10 pt-8">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-primary"
            >
              Explore my projects
              <FiArrowUpRight
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
      <dialog
        ref={preview}
        aria-labelledby="certificate-heading"
        onClose={() => setCertificate(null)}
        onClick={(event) => {
          if (event.target === preview.current) preview.current.close();
        }}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[min(94vw,64rem)] overflow-auto rounded-2xl bg-card p-0 text-foreground backdrop:bg-black/80"
      >
        <div className="p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 id="certificate-heading" className="text-lg font-semibold">{certificate?.qualification} certificate</h3>
            <button type="button" onClick={() => preview.current.close()} className="rounded-lg px-3 py-2 text-primary">Close</button>
          </div>
          {certificate && (
            <img src={certificate.certificateUrl} alt={`${certificate.qualification} certificate awarded to Rasheeda Idusara`} draggable={false} className="mx-auto max-h-[72dvh] max-w-full object-contain" />
          )}
        </div>
      </dialog>
    </GlassSection>
  );
};

export default Experience;
