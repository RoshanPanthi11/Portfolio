import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import profile from "../../../data/profile";
import Logo from "../ui/Logo";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Experience", id: "experience" },
  { name: "Contact", id: "contact" },
];

const ease = [0.22, 1, 0.36, 1];

function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    // whichever section crosses the middle band of the viewport is the current one
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // the last section may never reach the middle band on tall screens
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) setActive("contact");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return active;
}

function MobileMenu({ active, onClose }) {
  const firstLink = useRef(null);

  useEffect(() => {
    firstLink.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.nav
      id="mobile-menu"
      aria-label="Mobile"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-night px-5 pb-8 pt-6 md:hidden"
    >
      <ul className="flex flex-col">
        {navLinks.map((link, i) => (
          <motion.li
            key={link.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04 * i, ease }}
            className="border-b border-ridge"
          >
            <a
              ref={i === 0 ? firstLink : undefined}
              href={`#${link.id}`}
              onClick={onClose}
              aria-current={active === link.id ? "true" : undefined}
              className={`type-heading flex items-center justify-between py-4 text-[2rem] ${
                active === link.id ? "text-marigold" : "text-snow"
              }`}
            >
              {link.name}
              {active === link.id && <span aria-hidden className="size-2 rounded-full bg-marigold" />}
            </a>
          </motion.li>
        ))}
      </ul>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-auto flex flex-wrap items-center gap-3 pt-8"
      >
        <a
          href={profile.resume}
          download={profile.resumeFileName}
          className="inline-flex items-center gap-2 rounded-full bg-marigold px-5 py-3 font-semibold text-night"
        >
          <Download aria-hidden className="size-4" />
          Download CV
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="grid size-12 place-items-center rounded-full border border-ridge text-haze"
        >
          <FaGithub aria-hidden className="size-5" />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="grid size-12 place-items-center rounded-full border border-ridge text-haze"
        >
          <FaLinkedinIn aria-hidden className="size-5" />
        </a>
      </motion.div>
    </motion.nav>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();
  const menuButton = useRef(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the menu if the viewport grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && setIsOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // lock page scroll behind the open menu; released the moment it closes
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [isOpen]);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    menuButton.current?.focus({ preventScroll: true });
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || isOpen
          ? "border-b border-ridge/80 bg-night/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-marigold"
      />

      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <a href="#home" className="flex items-center gap-2.5 text-snow" aria-label="Roshan Panthi, back to top">
          <Logo className="size-7" />
          <span className="type-label text-[15px]">Roshan Panthi</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-0.5">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className={`relative isolate block rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors lg:px-4 ${
                    active === link.id ? "text-snow" : "text-haze hover:text-snow"
                  }`}
                >
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.07] ring-1 ring-ridge"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            download={profile.resumeFileName}
            className="hidden items-center gap-2 rounded-full border border-ridge px-4 py-2 text-sm font-semibold text-snow transition hover:border-marigold hover:text-marigold sm:inline-flex"
          >
            <Download aria-hidden className="size-4" />
            Resume
          </a>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full text-snow transition hover:bg-white/10 md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? "close" : "open"}
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 45, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {isOpen ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Portalled to <body>: the header's backdrop-filter would otherwise become the
          containing block for the menu's position: fixed and clip it to 64px */}
      {createPortal(
        <AnimatePresence>{isOpen && <MobileMenu active={active} onClose={closeMenu} />}</AnimatePresence>,
        document.body
      )}
    </header>
  );
}

export default Navbar;
