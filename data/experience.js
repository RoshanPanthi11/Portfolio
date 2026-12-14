/*
  Newest first. To add a role, copy the first entry and edit it:

  {
    kind: "work",
    role: "Job title",
    org: "Company name",
    location: "City",
    start: "Mon YYYY",
    end: "Present",
    summary: "One sentence about the role.",
    highlights: ["What you did", "..."],
    tech: ["React", "..."],
  },
*/
const experience = [
  {
    kind: "work",
    role: "Frontend Intern",
    org: "TechTrust Digital Solution Pvt. Ltd.",
    location: "Kathmandu",
    start: "Mar 2025",
    end: "Jul 2025",
    summary:
      "Worked on real-world web applications with the frontend team, from Figma designs to responsive, working interfaces.",
    highlights: [
      "Built responsive interfaces with React and Next.js, written in TypeScript and styled with Tailwind CSS",
      "Turned Figma designs into reusable components",
      "Integrated REST APIs with Axios and Fetch",
      "Collaborated with the team through Git and GitHub",
      "Debugged issues and improved application performance",
    ],
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "REST APIs", "Axios", "Git & GitHub", "Figma"],
  },
  {
    kind: "education",
    role: "BSc in Computer Science and Information Technology",
    org: "Trinity International College",
    location: "Kathmandu",
    end: "2025",
    summary:
      "Software development, data structures and algorithms, database systems, networking and web technologies.",
  },
];

export default experience;
