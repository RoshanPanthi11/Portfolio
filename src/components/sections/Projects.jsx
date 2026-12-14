import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock, X, Plus } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import projects from "../../../data/projects";
import profile from "../../../data/profile";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";
import TechList from "../ui/TechList";
import ProjectPreview from "../ui/ProjectPreview";
import ProjectDialog from "../ui/ProjectDialog";
import { Button, ButtonLink } from "../ui/Button";

const ease = [0.22, 1, 0.36, 1];
const categories = ["All", ...new Set(projects.map((p) => p.category))];

function ProjectLinks({ project, compact = false }) {
  const linkClass = compact
    ? "relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-haze transition-colors hover:text-marigold"
    : "inline-flex items-center gap-2 text-[15px] font-medium text-haze transition-colors hover:text-marigold";

  return (
    <>
      {project.live && (
        <a href={project.live.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {project.live.label}
          <ArrowUpRight aria-hidden className="size-4" />
          <span className="sr-only">(opens {project.preview.host ?? "the site"} in a new tab)</span>
        </a>
      )}
      {project.github ? (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <FaGithub aria-hidden className="size-4" />
          {compact ? "Code" : "Source code"}
          <span className="sr-only"> for {project.title} on GitHub</span>
        </a>
      ) : (
        <span className={`inline-flex items-center gap-1.5 text-sm text-dim ${compact ? "relative z-10" : ""}`}>
          <Lock aria-hidden className="size-3.5" />
          {compact ? "Private repo" : project.repoNote}
        </span>
      )}
    </>
  );
}

// Large case-study row. Team projects lead with what Roshan did; the rest with what the project does.
function FeaturedProject({ project, index, onOpen }) {
  const flipped = index % 2 === 1;
  const highlights = (project.contributions ?? project.features).slice(0, 3);

  return (
    <article
      id={`project-${project.slug}`}
      aria-labelledby={`title-${project.slug}`}
      className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <Reveal className={`min-w-0 lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}>
        <button
          type="button"
          onClick={() => onOpen(project.slug)}
          className="group block w-full cursor-zoom-in rounded-2xl text-left"
          aria-label={`Open details for ${project.title}`}
        >
          <ProjectPreview project={project} />
        </button>
      </Reveal>

      <Reveal delay={0.06} className={`min-w-0 lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}>
        <p className="text-sm text-dim">
          {project.context}, {project.year}
        </p>
        <h3 id={`title-${project.slug}`} className="type-heading mt-2 text-[clamp(2rem,4vw,2.75rem)] text-snow">
          {project.title}
        </h3>
        <p className="mt-2 text-lg leading-snug text-snow/85">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-haze">{project.problem}</p>

        <h4 className="type-label mt-6 text-sm text-snow">{project.contributions ? "My part" : "What it does"}</h4>
        <ul className="mt-2.5 space-y-2">
          {highlights.map((item) => (
            <li key={item} className="grid grid-cols-[0.875rem_1fr] gap-x-2.5 text-[15px] leading-relaxed text-haze">
              <span aria-hidden className="mt-[0.6em] size-1.5 rounded-full bg-marigold" />
              {item}
            </li>
          ))}
        </ul>

        <TechList items={project.technologies} max={6} className="mt-6" />

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button variant="secondary" onClick={() => onOpen(project.slug)} className="!px-5 !py-2.5 text-sm">
            <Plus aria-hidden className="size-4 transition-transform group-hover:rotate-90" />
            Details
          </Button>
          <ProjectLinks project={project} />
        </div>
      </Reveal>
    </article>
  );
}

// Compact card. The title's button stretches over the whole card; links sit above it.
function ProjectCard({ project, onOpen }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
      transition={{ duration: 0.45, ease }}
      className="group relative flex min-w-0 flex-col"
    >
      <ProjectPreview project={project} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />

      <div className="mt-5 flex items-baseline justify-between gap-3">
        <h3 className="type-label text-[1.2rem] leading-snug text-snow">
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            className="text-left after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-marigold"
          >
            {project.title}
          </button>
        </h3>
        <span className="shrink-0 text-sm text-dim">{project.year}</span>
      </div>
      <p className="mt-1.5 text-[15px] leading-relaxed text-haze">{project.tagline}</p>
      <TechList items={project.technologies} max={3} className="mt-4" />
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <ProjectLinks project={project} compact />
      </div>
    </motion.article>
  );
}

function FilterBar({ category, onCategory, techFilter, onClearTech, resultCount }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <div role="group" aria-label="Filter projects by type" className="inline-flex gap-1 rounded-full border border-ridge p-1">
          {categories.map((c) => {
            const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
            const selected = category === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={selected}
                onClick={() => onCategory(c)}
                className={`relative isolate whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  selected ? "text-night" : "text-haze hover:text-snow"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-marigold"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {c}
                <span className={`ml-1.5 text-xs tabular-nums ${selected ? "text-night/70" : "text-dim"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex min-h-9 items-center gap-3" aria-live="polite">
        {techFilter && (
          <>
            <span className="text-sm text-haze">
              {resultCount} {resultCount === 1 ? "project uses" : "projects use"}{" "}
              <span className="text-snow">{techFilter.name}</span>
            </span>
            <button
              type="button"
              onClick={onClearTech}
              className="inline-flex items-center gap-1 rounded-full border border-ridge px-3 py-1 text-sm text-haze transition hover:border-marigold hover:text-marigold"
            >
              <X aria-hidden className="size-3.5" />
              Clear
              <span className="sr-only"> the {techFilter.name} filter</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function Projects({ category, onCategory, techFilter, onClearTech }) {
  const [openSlug, setOpenSlug] = useState(null);

  const openProject = useCallback((slug) => setOpenSlug(slug), []);
  const closeProject = useCallback(() => setOpenSlug(null), []);
  const openedProject = projects.find((p) => p.slug === openSlug);

  const filtering = category !== "All" || Boolean(techFilter);
  const visible = useMemo(
    () =>
      projects.filter(
        (p) => (category === "All" || p.category === category) && (!techFilter || techFilter.slugs.includes(p.slug))
      ),
    [category, techFilter]
  );

  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-16 md:py-20">
      <div className="mx-auto max-w-page px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="projects-title"
          title="Projects"
          intro="What I've built, the problem each project solves and, for team work, the part I built myself."
        />

        <Reveal className="mt-10 md:mt-12">
          <FilterBar
            category={category}
            onCategory={onCategory}
            techFilter={techFilter}
            onClearTech={onClearTech}
            resultCount={visible.length}
          />
        </Reveal>

        {filtering ? (
          <motion.div layout className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project) => (
                <ProjectCard key={project.slug} project={project} onOpen={openProject} />
              ))}
            </AnimatePresence>
            {visible.length === 0 && (
              <p className="text-haze sm:col-span-2 lg:col-span-3">
                No project matches both filters. Pick another type or clear the skill filter.
              </p>
            )}
          </motion.div>
        ) : (
          <>
            <div className="mt-12 space-y-20 md:space-y-24">
              {featured.map((project, i) => (
                <FeaturedProject key={project.slug} project={project} index={i} onOpen={openProject} />
              ))}
            </div>

            <div className="mt-20 border-t border-ridge pt-10 md:mt-24">
              <Reveal className="flex flex-wrap items-end justify-between gap-4">
                <h3 className="type-heading text-[clamp(1.6rem,3vw,2.1rem)] text-snow">More projects</h3>
                <p className="max-w-[44ch] text-[15px] text-haze">
                  Storefronts, APIs, real-time experiments and tools, most of them built to learn something new.
                </p>
              </Reveal>
              <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {more.map((project) => (
                  <ProjectCard key={project.slug} project={project} onOpen={openProject} />
                ))}
              </div>
            </div>
          </>
        )}

        <Reveal className="mt-16 flex justify-center">
          <ButtonLink href={profile.github} external variant="secondary">
            <FaGithub aria-hidden className="size-4" />
            Everything else on GitHub
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </ButtonLink>
        </Reveal>
      </div>

      <AnimatePresence>
        {openedProject && <ProjectDialog key={openedProject.slug} project={openedProject} onClose={closeProject} />}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
