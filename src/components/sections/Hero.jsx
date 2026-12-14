import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Download, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import profile from "../../../data/profile";
import Contours from "../ui/Contours";
import StackTrace from "../ui/StackTrace";
import { ButtonLink } from "../ui/Button";

const ease = [0.22, 1, 0.36, 1];

// One orchestrated entrance: status → name (line by line, from behind a mask) →
// statement → actions, while the diagram settles in on the right.
const sequence = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const rise = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};
const line = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 1, ease } },
};

const [firstName, lastName] = profile.name.split(" ");

function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-14 pt-28 lg:pb-16 lg:pt-24"
    >
      <Contours />

      <div className="relative mx-auto grid w-full max-w-page items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <motion.div variants={sequence} initial="hidden" animate="show" className="min-w-0 lg:col-span-7">
          <motion.p variants={rise} className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-haze">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-leaf" />
              </span>
              {profile.availability}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden className="size-3.5" />
              {profile.location}
            </span>
          </motion.p>

          <h1 className="type-display mt-7 text-[clamp(3.6rem,19vw,8.75rem)] text-snow lg:text-[clamp(4.5rem,8.8vw,8.75rem)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span variants={line} className="block">
                {firstName}
              </motion.span>
            </span>
            <span className="-mt-[0.06em] block overflow-hidden pb-[0.06em]">
              <motion.span variants={line} className="block">
                {lastName}
              </motion.span>
            </span>
            <span className="sr-only">, {profile.role}</span>
          </h1>

          <motion.p
            variants={rise}
            className="mt-7 max-w-[24ch] text-[clamp(1.45rem,3vw,2rem)] font-medium leading-[1.25] tracking-[-0.015em] text-snow [font-stretch:105%]"
          >
            Full stack developer building web apps end to end.
          </motion.p>

          <motion.p variants={rise} className="mt-5 max-w-[54ch] text-[1.0625rem] leading-relaxed text-haze">
            I started on the frontend with React and TypeScript, and now build the APIs and databases behind
            them with Node.js, Express, FastAPI and PostgreSQL. Most recently, as a software development intern
            at J-NEX International, I built the company website and worked on a real-time QR ordering system for
            restaurants.
          </motion.p>

          <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#contact" className="w-full sm:w-auto">
              Let&apos;s work together
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="#projects" variant="secondary" className="w-full sm:w-auto">
              Explore my work
              <ArrowDown aria-hidden className="size-4 transition-transform group-hover:translate-y-0.5" />
            </ButtonLink>
          </motion.div>

          <motion.ul variants={rise} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Links">
            <li>
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-2 py-1 text-[15px] font-medium text-haze transition-colors hover:text-marigold"
              >
                <Download aria-hidden className="size-4" />
                Download CV
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1 text-[15px] font-medium text-haze transition-colors hover:text-marigold"
              >
                <FaGithub aria-hidden className="size-4" />
                GitHub
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1 text-[15px] font-medium text-haze transition-colors hover:text-marigold"
              >
                <FaLinkedinIn aria-hidden className="size-4" />
                LinkedIn
              </a>
            </li>
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease }}
          className="min-w-0 lg:col-span-5"
        >
          <StackTrace />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
