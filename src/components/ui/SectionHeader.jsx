import { motion } from "framer-motion";
import Reveal from "./Reveal";

const ease = [0.22, 1, 0.36, 1];

// Every section opens on a hairline "trace" that draws in from a node, the same
// visual language as the hero diagram. The node fills once the section is reached.
function SectionHeader({ id, title, intro }) {
  return (
    <header className="relative grid gap-5 pt-10 md:grid-cols-12 md:gap-10 md:pt-12">
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left bg-ridge"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.1, ease }}
      />
      <motion.span
        aria-hidden
        className="absolute -top-[5px] left-0 size-[11px] rounded-full border-2 border-marigold"
        initial={{ backgroundColor: "rgba(10, 19, 40, 1)" }}
        whileInView={{ backgroundColor: "rgba(245, 176, 65, 1)" }}
        viewport={{ once: true, margin: "0px 0px -25% 0px" }}
        transition={{ duration: 0.4, delay: 0.3 }}
      />

      <Reveal className="md:col-span-6">
        <h2 id={id} className="type-heading text-[clamp(2.5rem,6.2vw,4.75rem)] text-snow">
          {title}
        </h2>
      </Reveal>

      {intro && (
        <Reveal delay={0.08} className="md:col-span-5 md:col-start-8 md:self-end">
          <p className="max-w-[46ch] text-lg leading-relaxed text-haze">{intro}</p>
        </Reveal>
      )}
    </header>
  );
}

export default SectionHeader;
