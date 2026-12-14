import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiPython,
  SiFastapi,
  SiNodedotjs,
  SiSocketdotio,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiGit,
  SiDocker,
  SiPostman,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { Database, Network } from "lucide-react";

/*
  match  technologies (as written in data/projects.js) that count as using this skill.
         The Skills section shows how many projects use each skill, and clicking a
         skill filters the Projects section to them. No percentages, only real projects.
  note   shown instead when no project in this portfolio uses the skill
*/
const skillGroups = [
  {
    name: "Frontend",
    summary: "Where I started, and still my strongest side.",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB", match: ["React"] },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF", match: ["Next.js"] },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6", match: ["TypeScript"] },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", match: ["JavaScript"] },
      { name: "HTML & CSS", icon: SiHtml5, color: "#E34F26", match: ["HTML & CSS", "CSS", "Tailwind CSS"] },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8", match: ["Tailwind CSS"] },
    ],
  },
  {
    name: "Backend",
    summary: "What I'm building up now: APIs, real-time features and the data behind them.",
    skills: [
      { name: "Node.js / Express", icon: SiNodedotjs, color: "#5FA04E", match: ["Node.js", "Express"] },
      { name: "REST APIs", icon: Network, color: "#8CB8FF", match: ["FastAPI", "Express", "REST API"] },
      { name: "Socket.IO", icon: SiSocketdotio, color: "#FFFFFF", match: ["Socket.IO"] },
      { name: "Python", icon: SiPython, color: "#FFD43B", match: ["Python"] },
      { name: "FastAPI", icon: SiFastapi, color: "#05A894", match: ["FastAPI"] },
    ],
  },
  {
    name: "Database",
    summary: "Relational first, with schemas managed through migrations.",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#699ECA", match: ["PostgreSQL"] },
      { name: "MySQL", icon: SiMysql, color: "#4479A1", match: ["MySQL"] },
      { name: "SQL", icon: Database, color: "#8CB8FF", match: ["PostgreSQL", "MySQL", "SQLAlchemy"] },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248", match: ["MongoDB"] },
    ],
  },
  {
    name: "Tools",
    summary: "The everyday kit around the code.",
    skills: [
      { name: "Git & GitHub", icon: SiGit, color: "#F05032", match: "*" },
      { name: "Docker", icon: SiDocker, color: "#2496ED", match: ["Docker"] },
      { name: "Postman", icon: SiPostman, color: "#FF6C37", note: "Testing APIs" },
      { name: "VS Code", icon: VscVscode, color: "#3EA6F0", note: "Editor" },
    ],
  },
];

export function projectsUsing(skill, projects) {
  if (skill.match === "*") return projects;
  if (!skill.match) return [];
  return projects.filter((p) => p.technologies.some((t) => skill.match.includes(t)));
}

export default skillGroups;
