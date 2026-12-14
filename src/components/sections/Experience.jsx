import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import experience from "../../../data/experience";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";
import TechList from "../ui/TechList";

function Entry({ item, isLast }) {
  const Icon = item.kind === "education" ? GraduationCap : Briefcase;
  const period = item.start ? `${item.start} – ${item.end}` : item.end;
  const isWork = item.kind === "work";

  return (
    <li className="relative grid gap-x-10 gap-y-3 pb-14 last:pb-0 md:grid-cols-12">
      {/* when and where */}
      <div className="pl-14 md:col-span-3 md:pl-0 md:pt-1.5 md:text-right">
        <p className="text-[15px] font-medium text-snow tabular-nums">{period}</p>
        <p className="text-sm text-dim">{item.location}</p>
      </div>

      {/* the rail */}
      <div aria-hidden className="absolute left-0 top-0 h-full md:static md:col-span-1 md:flex md:justify-center">
        <div className="relative h-full">
          {!isLast && <span className="absolute left-[19px] top-11 bottom-[-0.5rem] w-px bg-ridge" />}
          <motion.span
            className="relative z-10 grid size-10 place-items-center rounded-full border bg-night"
            initial={{ borderColor: "#1f2c50", color: "#8290b0" }}
            whileInView={{ borderColor: "#f5b041", color: "#f5b041" }}
            viewport={{ once: true, margin: "0px 0px -30% 0px" }}
            transition={{ duration: 0.5 }}
          >
            <Icon className="size-[18px]" />
          </motion.span>
        </div>
      </div>

      {/* what */}
      <Reveal className="pl-14 md:col-span-8 md:pl-0">
        <h3 className="type-heading text-[clamp(1.45rem,2.6vw,1.9rem)] text-snow">{item.role}</h3>
        <p className="mt-1 text-[16px] text-haze">{item.org}</p>
        <p className="mt-4 max-w-[60ch] leading-relaxed text-haze">{item.summary}</p>

        {item.highlights && (
          <ul className="mt-5 space-y-2.5">
            {item.highlights.map((h) => (
              <li key={h} className="grid max-w-[64ch] grid-cols-[0.875rem_1fr] gap-x-2.5 leading-relaxed text-snow/85">
                <span aria-hidden className="mt-[0.62em] size-1.5 rounded-full bg-marigold" />
                {h}
              </li>
            ))}
          </ul>
        )}

        {isWork && item.tech && <TechList items={item.tech} className="mt-6" />}
      </Reveal>
    </li>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-16 md:py-20">
      <div className="mx-auto max-w-page px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="experience-title"
          title="Experience"
          intro="Where I've worked and studied. My current team project is under Projects."
        />

        <ol className="mt-12 md:mt-14">
          {experience.map((item, i) => (
            <Entry key={`${item.org}-${item.role}`} item={item} isLast={i === experience.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
