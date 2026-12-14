import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";

import portrait768 from "../../assets/images/roshan-768.webp";
import portrait480 from "../../assets/images/roshan-480.webp";
import profile from "../../../data/profile";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";

const facts = [
  { term: "Based in", detail: profile.location },
  { term: "Education", detail: "BSc CSIT, Trinity International College, 2025" },
  { term: "Latest role", detail: "Software Development Intern, J-NEX International, 2026" },
  { term: "Before that", detail: "Frontend Intern, TechTrust Digital Solution, 2025" },
];

const learning = ["Advanced FastAPI", "System design", "AI engineering", "RAG", "Cloud deployment", "Scalable backends"];

function Portrait() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // a gentle parallax: the photo moves a little slower than its frame
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);

  return (
    <Reveal className="mx-auto w-full max-w-[22rem] md:max-w-none">
      <figure ref={ref} className="group relative m-0">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.375rem] border border-ridge bg-raised">
          <motion.img
            style={{ y }}
            src={portrait768}
            srcSet={`${portrait480} 480w, ${portrait768} 768w`}
            sizes="(min-width: 768px) 30vw, 22rem"
            width="768"
            height="1024"
            loading="lazy"
            decoding="async"
            alt="Roshan Panthi standing outdoors in a black T-shirt, with green hills and a blue sky behind him"
            className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover object-[50%_30%] saturate-[0.88] transition-[filter] duration-700 group-hover:saturate-100"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night/80 to-transparent" />
        </div>
        <figcaption className="mt-3 flex items-center gap-1.5 text-sm text-dim">
          <MapPin aria-hidden className="size-3.5" />
          {profile.location}
        </figcaption>
      </figure>
    </Reveal>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-16 md:py-20">
      <div className="mx-auto max-w-page px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="about-title"
          title="About"
          intro="A frontend developer who learned to love what happens after the request leaves the browser."
        />

        <div className="mt-10 grid gap-12 md:mt-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5 lg:col-span-4">
            <Portrait />
          </div>

          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="type-heading max-w-[20ch] text-[clamp(1.75rem,3.4vw,2.6rem)] text-snow">
                Frontend roots, growing backend depth.
              </p>
            </Reveal>

            <Reveal delay={0.05} className="mt-7 max-w-[62ch] space-y-5 text-[1.0625rem] leading-[1.75] text-haze">
              <p>
                I&apos;m Roshan, a full stack developer from Kathmandu with a BSc in Computer Science and
                Information Technology. I started on the frontend, and it&apos;s still where I&apos;m strongest:
                React, Next.js, TypeScript and Tailwind CSS, turning Figma designs into interfaces that work on
                every screen size.
              </p>
              <p>
                As a frontend intern at TechTrust Digital Solution I built responsive interfaces and connected
                them to REST APIs. At J-NEX International I moved across the stack: I built the company website
                and worked with the team on a real-time restaurant ordering system, using Socket.IO and
                PostgreSQL, Git branches and pull requests, and production deployments.
              </p>
              <p>
                On my own projects I&apos;m going deeper on the backend with Python and FastAPI: JWT
                authentication, role-based access, database migrations, background jobs and apps built on local
                language models. I care about software that is reliable, easy to change and still fast when real
                people use it.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-10 grid gap-x-8 border-t border-ridge sm:grid-cols-2">
                {facts.map(({ term, detail }) => (
                  <div key={term} className="border-b border-ridge py-4">
                    <dt className="text-sm text-dim">{term}</dt>
                    <dd className="mt-1 text-[15.5px] text-snow">{detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.12} className="mt-9">
              <h3 className="type-label text-snow">Currently learning</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {learning.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-glacier/25 bg-glacier/[0.06] px-3.5 py-1 text-sm text-glacier"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
