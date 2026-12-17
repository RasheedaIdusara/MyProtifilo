import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../data/projects";
import { GlassSection, Reveal } from "../components/MotionPrimitives";
import ProjectModal from "../components/ProjectModal";

const categories = ["All", ...new Set(projects.map(project => project.tag))];

export default function Projects() {
  const reduceMotion = useReducedMotion();
  const [selectedTag, setSelectedTag] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const filteredProjects = projects.filter(project => selectedTag === "All" || project.tag === selectedTag);

  return (
    <>
      <GlassSection id="projects" className="work-section scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="work-header">
              <h2 className="work-heading">Selected <em>work.</em></h2>
              <div className="glass-panel work-filters" role="group" aria-label="Filter projects">
                {categories.map(tag => (
                  <button key={tag} type="button" onClick={() => setSelectedTag(tag)} aria-pressed={tag === selectedTag}>
                    {tag === selectedTag && <motion.span className="filter-fill" layoutId="project-filter" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                    <span className="relative">{tag}</span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
          <motion.div layout className="relative grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map(project => (
                <motion.article key={project.id} layout="position"
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }}
                  exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.27 }}
                  className="glass-panel work-card">
                  <div className="work-image">
                    <img src={project.coverImage} alt={`${project.title} preview`} loading="lazy" />
                    <span className="work-open" aria-hidden="true"><FiArrowUpRight /></span>
                  </div>
                  <div className="work-details">
                    <p className="work-category">{project.category}</p>
                    <h3>
                      <button className="work-title" type="button" aria-haspopup="dialog"
                        onClick={() => setSelectedProject(project)}>{project.title}</button>
                    </h3>
                    <p className="work-description">{project.description}</p>
                    <div className="work-card-links">
                      {project.githubLinks?.map(({ label, url }) => (
                        <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                          <FiGithub aria-hidden="true" /> {label}
                        </a>
                      ))}
                      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <FiArrowUpRight /></a>}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </GlassSection>
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal key={selectedProject.id} project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
