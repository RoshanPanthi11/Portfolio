import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import skillGroups, { projectsUsing } from "../../../data/skills";
import projects from "../../../data/projects";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";

const MAX_DOTS = 8;

// One dot per project that uses the skill. The dots fill in, one after another,
// when the list scrolls into view: an indicator built from evidence, not a guess.
function Evidence({ count }) {
  const dots = Math.min(count, MAX_DOTS);
  return (
    <span aria-hidden className="hidden items-center gap-1 sm:flex">
      {Array.from({ length: dots }, (_, i) => (
        <motion.span
          key={i}
          className="size-[7px] rounded-full bg-marigold"
          variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1 } }}
          transition={{ duration: 0.35, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
      {count > MAX_DOTS && <span className="ml-0.5 text-xs text-dim">+</span>}
    </span>
  );
}

function SkillRow({ skill, onSelect }) {
  const Icon = skill.icon;
  const used = projectsUsing(skill, projects);
  const count = used.length;

  const icon = (
    <Icon
      aria-hidden
      className="size-5 shrink-0 text-haze transition-colors duration-300 group-hover:text-[var(--brand)] group-focus-visible:text-[var(--brand)]"
    />
  );

  if (count === 0) {
    return (
      <li style={{ "--brand": skill.color }} className="group flex items-center gap-4 py-3.5">
        {icon}
        <span className="flex-1 text-[16px] font-medium text-snow">{skill.name}</span>
        <span className="text-sm text-dim">{skill.note}</span>
      </li>
    );
  }

  const label = `${count} ${count === 1 ? "project" : "projects"}`;

  return (
    <li style={{ "--brand": skill.color }}>
      <button
        type="button"
        onClick={() => onSelect({ name: skill.name, slugs: used.map((p) => p.slug) })}
        aria-label={`${skill.name}: used in ${label}. Show them in Projects.`}
        className="group -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-4 rounded-xl px-3 py-3.5 text-left transition-colors hover:bg-white/[0.035]"
      >
        {icon}
        <span className="flex-1 text-[16px] font-medium text-snow">{skill.name}</span>
        <Evidence count={count} />
        <span className="w-[5.75rem] text-right text-sm text-haze tabular-nums">{label}</span>
        <ArrowDownRight
          aria-hidden
          className="size-4 shrink-0 text-dim transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-marigold"
        />
      </button>
    </li>
  );
}

function Skills({ onSelectSkill }) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-16 md:py-20">
      <div className="mx-auto max-w-page px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="skills-title"
          title="Skills"
          intro="The tools I use, with the number of projects on this page that use each one. Select a skill to see those projects."
        />

        <div className="mt-10 grid gap-x-14 gap-y-12 md:mt-12 lg:grid-cols-2">
          {skillGroups.map((group, g) => (
            <Reveal key={group.name} delay={(g % 2) * 0.06}>
              <h3 className="type-heading text-[1.6rem] text-snow">{group.name}</h3>
              <p className="mt-1 text-[15px] text-dim">{group.summary}</p>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                className="mt-4 divide-y divide-ridge border-y border-ridge"
              >
                {group.skills.map((skill) => (
                  <SkillRow key={skill.name} skill={skill} onSelect={onSelectSkill} />
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
