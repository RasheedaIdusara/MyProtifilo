import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiBookOpen, FiCode, FiArrowUpRight } from "react-icons/fi";
import { education, practicalExperience } from "../data/journey";
import { Reveal, SpotlightCard } from "../components/MotionPrimitives";

const Experience = () => {
  const [showDegreeStatus, setShowDegreeStatus] = useState(false);
  const [certificate, setCertificate] = useState(null);
  const preview = useRef(null);
  return (
    <section
      id="experience"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#0e1b21] py-24 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 -z-10 h-96 w-96 rounded-full bg-teal-500/5 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <Reveal>
          <div className="mb-16 max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-teal-400">
              03 / My Journey
            </p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Learning. Building.
              <span className="text-teal-400"> Growing.</span>
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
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
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400">
                  <FiBookOpen size={22} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold">Education</h3>
              </div>
            </Reveal>

            {/* Animated Education Timeline */}
            <ol className="relative pl-7">
              {/* Drawing Vertical Line */}
              <motion.div
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ originY: 0 }}
                className="absolute top-2 bottom-2 left-0 w-[2px] bg-gradient-to-b from-teal-400 via-teal-400/40 to-teal-400/10"
              />

              {education.map((item, idx) => (
                <li key={item.id} className="relative pb-5 last:pb-0">
                  {/* Animated Timeline Dot */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 20,
                      delay: 0.15 + idx * 0.15,
                    }}
                    className="absolute -left-[34px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#0e1b21] bg-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.7)]"
                  />

                  <Reveal delay={idx * 0.12}>
                    <div className="relative rounded-2xl border border-white/10 bg-[#112329] p-6 transition-colors duration-300 hover:border-teal-400/35">
                      <span className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                        {item.level}
                      </span>

                      <h4 className="mt-3 text-lg font-semibold">
                        {item.certificatePending ? (
                          <button
                            type="button"
                            aria-expanded={showDegreeStatus}
                            aria-controls="degree-certificate-status"
                            onClick={() => setShowDegreeStatus((visible) => !visible)}
                            className="inline-flex cursor-pointer items-center gap-2 text-left hover:text-teal-400 after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline"
                          >
                            {item.qualification}
                            <FiBookOpen size={16} className="text-teal-400" aria-hidden="true" />
                          </button>
                        ) : item.qualification}
                      </h4>

                      <p className="mt-3 text-sm leading-7 text-gray-400">
                        {item.description}
                      </p>
                      {item.certificatePending && (
                        <p id="degree-certificate-status" hidden={!showDegreeStatus} className="mt-4 text-sm font-medium text-teal-400">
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
                          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-teal-400 after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline"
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

          {/* PRACTICAL EXPERIENCE */}
          <div>
            <Reveal>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400">
                  <FiCode size={22} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold">Practical Experience</h3>
              </div>
            </Reveal>

            <div className="space-y-5">
              {practicalExperience.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.12}>
                  <SpotlightCard className="group rounded-2xl border border-white/10 bg-[#112329] p-6 transition-colors duration-300 hover:border-teal-400/40">
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="text-lg font-semibold">{item.title}</h4>
                      <FiCode
                        size={19}
                        className="shrink-0 text-teal-400 transition-transform duration-300 group-hover:rotate-12"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-2 text-sm font-medium text-teal-400">
                      {item.project}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-gray-400">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Link */}
        <Reveal delay={0.2}>
          <div className="mt-14 border-t border-white/10 pt-8">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 font-medium text-teal-400 transition-colors hover:text-teal-300"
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
        className="fixed inset-0 m-auto max-h-[92dvh] w-[min(94vw,64rem)] overflow-auto rounded-2xl bg-[#112329] p-0 text-white backdrop:bg-black/80"
      >
        <div className="p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 id="certificate-heading" className="text-lg font-semibold">{certificate?.qualification} certificate</h3>
            <button type="button" onClick={() => preview.current.close()} className="rounded-lg px-3 py-2 text-teal-400">Close</button>
          </div>
          {certificate && (
            <img src={certificate.certificateUrl} alt={`${certificate.qualification} certificate awarded to Rasheeda Idusara`} draggable={false} className="mx-auto max-h-[72dvh] max-w-full object-contain" />
          )}
        </div>
      </dialog>
    </section>
  );
};

export default Experience;
