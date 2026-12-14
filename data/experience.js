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

  Keep this in step with the CV in public/. The QR ordering system is under NDA:
  describe it only as the CV does, with no product name, link or internals.
*/
const experience = [
  {
    kind: "work",
    role: "Software Development Intern",
    org: "J-NEX International",
    location: "Kathmandu",
    start: "Sep 2026",
    end: "Dec 2026",
    summary:
      "Worked across the stack with the development team, from the company's own website to a real-time ordering system for restaurants.",
    highlights: [
      "Built the official J-NEX corporate website, with responsive layouts, reusable components and a focus on user experience",
      "Contributed to the development of a QR-based restaurant ordering and management system",
      "Used Socket.IO for real-time communication between the frontend and backend",
      "Worked with PostgreSQL and SQL for relational data and database operations",
      "Collaborated through Git and GitHub: branches, commits, pull requests and resolving merge conflicts",
      "Took part in application deployment and production development workflows",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "Node.js", "Express", "Socket.IO", "PostgreSQL", "SQL", "Git & GitHub"],
  },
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
      "Built responsive web interfaces with React, Next.js, JavaScript, HTML, CSS and Tailwind CSS",
      "Turned Figma designs into reusable UI components and improved the user experience",
      "Integrated REST APIs with Axios and Fetch",
      "Worked with TypeScript, the React Context API and authentication integration",
      "Used Git and GitHub for version control and team collaboration",
    ],
    tech: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Context API", "REST APIs", "Axios", "Git & GitHub", "Figma"],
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
