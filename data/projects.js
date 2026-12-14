import jnex1280 from "../src/assets/projects/jnex-1280.webp";
import jnex640 from "../src/assets/projects/jnex-640.webp";
import medshop1280 from "../src/assets/projects/medshop-1280.webp";
import medshop640 from "../src/assets/projects/medshop-640.webp";
import webshop1280 from "../src/assets/projects/webshop-1280.webp";
import webshop640 from "../src/assets/projects/webshop-640.webp";

/*
  How a project is shown
  ----------------------
  featured      true → large case-study layout, in array order
  category      drives the filter in the Projects section
  technologies  chips on the card; the Skills section also counts these to show
                which projects use each skill (see data/skills.js → match)
  live          optional { url, label } for a deployed site
  github        optional repository URL; leave it out for private repositories
  repoNote      shown instead of a GitHub link when the repository is private or confidential
  contributions optional "My part" list, for team projects
  preview       { kind: "image", ... } for a real screenshot, or
                { kind: "code", ... } for projects without a UI: their real API surface
*/
const projects = [
  {
    // Confidential company project (NDA): keep it anonymous. No product or company name,
    // no product URL, no screenshots and no internal routes or code. Describe only the
    // kind of system and the work you did on it.
    slug: "restaurant-ordering",
    title: "QR restaurant ordering system",
    tagline: "Real-time ordering, kitchen screens and billing for restaurants",
    category: "Full Stack",
    featured: true,
    context: "Confidential team project",
    year: "2026",
    problem:
      "Guests scan a QR code at their table and order from their own phone. The order has to reach the kitchen at once, the waiter has to know when food is ready, and the cashier needs a correct bill at the end. My part was the staff side: the screens waiters and cooks use, and the APIs and real-time updates behind them.",
    features: [
      "Guests order from their own phone by scanning a QR code, with no app to install",
      "New orders appear on the kitchen and bar screens in real time",
      "A separate screen for each staff role, with role-based access",
      "Every dish is tracked from ordered to cooking, ready and served",
      "Bills with service charge and VAT included",
    ],
    contributions: [
      "Built the waiter, kitchen and bar screens in React and integrated them with the REST API",
      "Built REST API endpoints in Express for tables, orders and the kitchen",
      "Added real-time updates with Socket.IO, so new orders and status changes appear without refreshing",
      "Implemented staff PIN login and role-based access control",
      "Made order submission safe to retry, so a double tap or a dropped connection never creates a duplicate order",
      "Wrote PostgreSQL migrations and integration tests for the API",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Socket.IO", "JWT", "Docker"],
    repoNote: "Confidential, under NDA",
    preview: {
      kind: "code",
      label: "How an order moves",
      lines: [
        "# guest scans the table's QR code",
        "order placed from their phone      React",
        "→ checked and saved by the API     Express, PostgreSQL",
        "→ kitchen and bar screens, live    Socket.IO",
        "→ cooking → ready → served",
        "→ bill with VAT at the cashier",
      ],
    },
  },

  {
    slug: "jnex-website",
    title: "J-NEX corporate website",
    tagline: "Production website for a Japan–Nepal company in IT, fashion and media",
    category: "Frontend",
    featured: true,
    context: "Internship at J-NEX International",
    year: "2026",
    problem:
      "A React single-page app is quick to use but hard for search engines to read. This site prerenders every page to static HTML at build time, so each page ships with its own title, description and structured data.",
    features: [
      "Every page prerendered to static HTML at build time",
      "Per-page meta tags and JSON-LD structured data",
      "An image sitemap generated on every build",
      "Photo gallery with a lightbox, and a contact form",
      "Deployed on Cloudflare",
    ],
    technologies: ["React", "JavaScript", "Vite", "Tailwind CSS", "React Router", "Prerendering", "Cloudflare"],
    live: { url: "https://j-nex.com", label: "Live site" },
    repoNote: "Private repository",
    preview: {
      kind: "image",
      src: jnex1280,
      srcSmall: jnex640,
      host: "j-nex.com",
      alt: "Home page of j-nex.com: Japanese Excellence and Nepalese Talent, with a diagram of IT, fashion, media and consulting services",
    },
  },

  {
    slug: "codementor-ai",
    title: "CodeMentor AI",
    tagline: "A programming tutor API running on a local LLM",
    category: "AI",
    featured: true,
    context: "Personal project, in progress",
    year: "2026",
    problem:
      "Learning to code means asking a lot of follow-up questions. CodeMentor keeps each conversation, so answers build on what was already asked, and runs on a local model through Ollama, so prompts stay on your own machine.",
    features: [
      "Register and log in; every chat route is protected with a JWT bearer token",
      "Conversations and every message stored in MySQL, so replies keep their context",
      "Learning Mode: step-by-step explanations, examples, common mistakes and practice questions",
      "Layered FastAPI backend: routers, services, repositories, models and schemas",
      "A React frontend is planned next",
    ],
    technologies: ["Python", "FastAPI", "Ollama", "SQLAlchemy", "MySQL", "JWT"],
    github: "https://github.com/RoshanPanthi11/chatbot",
    preview: {
      kind: "code",
      label: "POST /chat",
      lines: [
        "POST /chat",
        "Authorization: Bearer <token>",
        "",
        "{",
        '  "message": "Explain recursion",',
        '  "mode": "learn"',
        "}",
        "",
        "200 OK",
        '{ "response": "…" }',
      ],
    },
  },

  {
    slug: "rbac-api",
    title: "User Management & RBAC API",
    tagline: "Role-based access control for users, roles and permissions",
    category: "Backend",
    featured: true,
    context: "Personal project",
    year: "2026",
    problem:
      "Most apps need more than 'logged in or not'. This API decides what each user may do, through the permissions of their role and through permissions granted to them directly.",
    features: [
      "JWT authentication with bcrypt-hashed passwords",
      "Users, roles and permissions, linked through role-permission and user-permission tables",
      "Every protected route checks a named permission, such as view_users, and answers 403 without it",
      "Layered architecture: routers, services, CRUD and schemas",
      "Alembic migrations and a seed script for the first roles and permissions",
    ],
    technologies: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "MySQL", "JWT", "Pydantic"],
    github: "https://github.com/RoshanPanthi11/fastapi-user-management",
    preview: {
      kind: "code",
      label: "GET /users",
      lines: [
        "GET /users",
        "Authorization: Bearer <token>",
        "",
        '# require_permission("view_users")',
        "#   1. the user's own permissions",
        "#   2. then their role's permissions",
        "",
        "200 OK          the user list",
        '403 Forbidden   "You don\'t have this permission"',
      ],
    },
  },

  {
    slug: "medshop",
    title: "MedShop",
    tagline: "Online pharmacy storefront",
    category: "Frontend",
    featured: true,
    context: "Personal project",
    year: "2025",
    problem:
      "A storefront for medicines and medical supplies, built to practise the Next.js App Router and TypeScript on a realistic shop layout.",
    features: [
      "Hero banner, product categories and flash sales with a countdown",
      "Testimonials, and login and register pages",
      "Responsive layout styled with Tailwind CSS",
    ],
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    github: "https://github.com/RoshanPanthi11/MedShop",
    live: { url: "https://med-shop-virid.vercel.app", label: "Live demo" },
    preview: {
      kind: "image",
      src: medshop1280,
      srcSmall: medshop640,
      host: "med-shop-virid.vercel.app",
      alt: "MediShop home page with a search bar, a medical banner and flash-sale products",
    },
  },

  {
    slug: "webshop",
    title: "Webshop frontend",
    tagline: "Storefront for a medical equipment supplier",
    category: "Frontend",
    context: "Personal project",
    year: "2025",
    problem:
      "An e-commerce frontend built from reusable React components, with products rendered from data instead of hard-coded pages.",
    features: [
      "Dynamic product rendering and category browsing",
      "Shopping cart",
      "Reusable components styled with Tailwind CSS",
    ],
    technologies: ["React", "JavaScript", "Vite", "Tailwind CSS", "REST API"],
    github: "https://github.com/RoshanPanthi11/WebshopFrontend",
    live: { url: "https://webshop-frontend-theta.vercel.app", label: "Live demo" },
    preview: {
      kind: "image",
      src: webshop1280,
      srcSmall: webshop640,
      host: "webshop-frontend-theta.vercel.app",
      alt: "KSI medical equipment store home page with a photo of an operating room",
    },
  },

  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    tagline: "Income and expenses, with charts",
    category: "Full Stack",
    context: "Personal project",
    year: "2026",
    problem:
      "Keeping track of where money goes. Users sign up, record income and expenses, and see the totals as charts on a dashboard.",
    features: [
      "Sign up and log in with JWT-protected routes",
      "Add, view, update and delete expenses and income",
      "Dashboard with charts and summaries",
      "Filter expenses by month and category",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "Chart.js", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/RoshanPanthi11/ExpensesTracker",
    preview: {
      kind: "code",
      label: "Express routes",
      lines: [
        "POST    /api/auth/register",
        "POST    /api/auth/login",
        "",
        "GET     /api/expense       # protect",
        "POST    /api/expense       # protect",
        "PUT     /api/expense/:id   # protect",
        "DELETE  /api/expense/:id   # protect",
        "",
        "# /api/income: the same CRUD, the same guard",
      ],
    },
  },

  {
    slug: "realtime-chat",
    title: "Real-time chat",
    tagline: "Group chat over WebSockets",
    category: "Full Stack",
    context: "Personal project",
    year: "2026",
    problem:
      "A first look at real-time apps: messages reach everyone in the room instantly, without refreshing or polling.",
    features: [
      "Join with a name; everyone sees who joins and who leaves",
      "Messages broadcast to every connected user instantly",
      "A live list of who is online",
    ],
    technologies: ["Node.js", "Express", "Socket.IO", "JavaScript", "HTML & CSS"],
    github: "https://github.com/RoshanPanthi11/CHAT-WEBSOCKET",
    preview: {
      kind: "code",
      label: "Socket.IO events",
      lines: [
        "// client → server",
        'socket.emit("new-user", name)',
        'socket.emit("chat-message", message)',
        "",
        "// server → everyone",
        'io.emit("user-joined", name)',
        'io.emit("chat-message", { message, name })',
        'io.emit("online-users", onlineUsers)',
        'io.emit("user-left", name)',
      ],
    },
  },

  {
    slug: "video-encoding",
    title: "Video encoding API",
    tagline: "Uploads encoded by a background worker",
    category: "Backend",
    context: "Learning project",
    year: "2026",
    problem:
      "Encoding video is too slow to do inside a web request. The API accepts the upload straight away and a separate worker encodes it with FFmpeg, while the client checks the job's status.",
    features: [
      "Upload a video and get an encoding job back immediately",
      "A background worker encodes queued jobs with FFmpeg",
      "Job status stored in MySQL: queued, processing, completed or failed",
      "Jobs stuck in processing are put back in the queue",
    ],
    technologies: ["Python", "FastAPI", "FFmpeg", "SQLAlchemy", "MySQL", "Background jobs"],
    github: "https://github.com/RoshanPanthi11/video_encoding",
    preview: {
      kind: "code",
      label: "Job lifecycle",
      lines: [
        'POST /videos/upload       → status "queued"',
        "GET  /videos/jobs/{job_id}",
        "",
        "# worker",
        "queued → processing → completed",
        "                    → failed",
        "",
        '# stuck in "processing"? back to "queued"',
      ],
    },
  },

  {
    slug: "ekantipur-scraper",
    title: "eKantipur news scraper",
    tagline: "Nepali news to clean JSON",
    category: "Backend",
    context: "Personal project",
    year: "2026",
    problem:
      "ekantipur.com loads its content dynamically, so a plain HTTP request misses most of it. This scraper drives a real browser with Playwright and saves the top entertainment stories and the Cartoon of the Day as JSON.",
    features: [
      "Top five entertainment stories with title, image, category and author",
      "The Cartoon of the Day with its caption, image and cartoonist",
      "Handles lazy-loaded images and removes duplicate stories",
      "Asynchronous scraping with async / await",
    ],
    technologies: ["Python", "Playwright", "Async / await", "uv"],
    github: "https://github.com/RoshanPanthi11/ekantipurscraps",
    preview: {
      kind: "code",
      label: "output.json",
      lines: [
        "{",
        '  "entertainment_news": [',
        "    {",
        '      "title": "‘पच्चिस पच्चिस’मा अभिषेक र खुशीको जोडी",',
        '      "image_url": "https://assets-cdn-api.ekantipur.com/…",',
        '      "category": "मनोरञ्जन",',
        '      "author": "कान्तिपुर संवाददाता"',
        "    }, …",
        "  ],",
        '  "cartoon_of_the_day": { "title", "image_url", "author" }',
        "}",
      ],
    },
  },

  {
    slug: "weather-app",
    title: "Weather app",
    tagline: "Current weather for any city",
    category: "Frontend",
    context: "Personal project",
    year: "2024",
    problem: "Search a city and see its current temperature, humidity and wind speed, fetched live from the OpenWeather API.",
    features: [
      "City search",
      "Live data from the OpenWeather API",
      "Weather icon, temperature, humidity and wind speed",
    ],
    technologies: ["React", "JavaScript", "OpenWeather API", "CSS"],
    github: "https://github.com/RoshanPanthi11/WeatherApp",
    preview: {
      kind: "code",
      label: "fetch()",
      lines: [
        "GET api.openweathermap.org/data/2.5/weather",
        "    ?q={city}&units=metric&appid=…",
        "",
        "data.main.temp       # temperature",
        "data.main.humidity",
        "data.wind.speed",
      ],
    },
  },
];

export default projects;
