import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import profile from "../../../data/profile";
import Logo from "../ui/Logo";

const socials = [
  { icon: FaGithub, href: profile.github, label: "GitHub" },
  { icon: FaLinkedinIn, href: profile.linkedin, label: "LinkedIn" },
  { icon: FaEnvelope, href: `mailto:${profile.email}`, label: "Email" },
];

function Footer() {
  return (
    <footer className="border-t border-ridge">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <Logo className="size-8" />
          <div>
            <p className="type-label text-snow">{profile.name}</p>
            <p className="text-sm text-dim">
              © {new Date().getFullYear()}. Built with React, Tailwind CSS and Framer Motion.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="grid size-11 place-items-center rounded-full text-haze transition hover:bg-white/[0.06] hover:text-snow"
            >
              <Icon aria-hidden className="size-[18px]" />
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 grid size-11 place-items-center rounded-full border border-ridge text-haze transition hover:border-marigold hover:text-marigold"
          >
            <ArrowUp aria-hidden className="size-[18px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
