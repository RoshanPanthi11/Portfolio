import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";

function App() {
  // Shared between Skills and Projects: selecting a skill filters the projects that use it
  const [techFilter, setTechFilter] = useState(null);
  const [category, setCategory] = useState("All");

  const selectSkill = useCallback((filter) => {
    setTechFilter(filter);
    setCategory("All");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("projects")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }, []);

  const clearSkill = useCallback(() => setTechFilter(null), []);

  return (
    // Respect the OS "reduce motion" setting for every Framer Motion animation
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-marigold focus:px-4 focus:py-2 focus:font-semibold focus:text-night"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="overflow-x-clip">
        <Hero />
        <About />
        <Skills onSelectSkill={selectSkill} />
        <Projects category={category} onCategory={setCategory} techFilter={techFilter} onClearTech={clearSkill} />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}

export default App;
