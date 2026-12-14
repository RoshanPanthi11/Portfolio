import {
  SiExpress,
  SiPostgresql,
  SiSocketdotio,
  SiFastapi,
  SiOllama,
  SiMysql,
} from "react-icons/si";
import { Smartphone, Terminal, ShieldCheck } from "lucide-react";

/*
  The hero's diagram replays one request path from each project. Confidential projects
  are described in general terms only, never with their real routes or code.
  `code: true` sets the detail in monospace because it is literal code.
  `project` is the slug in data/projects.js the trace links to.
*/
const traces = [
  {
    // confidential project: describe the flow only, no real routes or event names
    project: "restaurant-ordering",
    title: "QR ordering",
    caption: "A guest orders by scanning the table's QR code",
    steps: [
      { layer: "Guest phone", tech: "React", icon: Smartphone, detail: "Sends the order to the API" },
      { layer: "API", tech: "Express", icon: SiExpress, detail: "Checks the table is open and every dish is available" },
      { layer: "Database", tech: "PostgreSQL", icon: SiPostgresql, detail: "Saves the order and its dishes" },
      { layer: "Kitchen screen", tech: "Socket.IO", icon: SiSocketdotio, detail: "The new order appears instantly" },
    ],
  },
  {
    project: "codementor-ai",
    title: "CodeMentor AI",
    caption: "A learner asks for an explanation",
    steps: [
      { layer: "Client", tech: "REST", icon: Terminal, detail: 'POST /chat  { "mode": "learn" }', code: true },
      { layer: "API", tech: "FastAPI", icon: SiFastapi, detail: "Verifies the JWT and loads the conversation" },
      { layer: "Model", tech: "Ollama", icon: SiOllama, detail: "A local LLM writes the answer" },
      { layer: "Database", tech: "MySQL", icon: SiMysql, detail: "Both messages saved for the next question" },
    ],
  },
  {
    project: "rbac-api",
    title: "RBAC API",
    caption: "An admin asks for the user list",
    steps: [
      { layer: "Client", tech: "REST", icon: Terminal, detail: "GET /users  Bearer <token>", code: true },
      { layer: "API", tech: "FastAPI", icon: SiFastapi, detail: 'require_permission("view_users")', code: true },
      { layer: "Database", tech: "MySQL", icon: SiMysql, detail: "The user's permissions, then their role's" },
      { layer: "Response", tech: "HTTP", icon: ShieldCheck, detail: "200 with the users, or 403", code: false },
    ],
  },
];

export default traces;
