export type ProjectGroup = "ai" | "web";

export type Project = {
  slug: string;
  title: string;
  category: string;
  group: ProjectGroup;
  status: string;
  description: string;
  overview: string;
  engineering: string;
  stack: string[];
  // Picture paths from the public folder, for example "/images/projects/name-1.webp".
  // The card shows the first picture. The detail page shows all of them in a carousel.
  images: string[];
  visual: string;
  visualLabel: string;
  icon: string;
};

export const projects: Project[] = [
  {
    slug: "real-estate-ai-assistant",
    title: "Beta-Homes AI Assistant",
    category: "AI AGENT",
    group: "ai",
    status: "Deployed",
    description:
      "An AI-powered assistant that helps real estate businesses handle property inquiries, search available listings and suggest alternatives.",
    overview:
      "A conversational assistant for prospective property customers. It can work with property listing information, respond to questions about availability and details, suggest alternatives when a requested listing is unavailable, and ask permission to hand the conversation to a human real estate agent. After handoff, it stops handling the conversation. The system also has a website that sereves as the source of truth to the bot. which contains the Dashboard, Listings, Leads Booking also a chat inteface to see the messages exchanged between tghe bot and potential clients in real time.",
    engineering:
      "The current implementation uses Python, Gemini, a Neon database and Telegram. The case study should explain the actual tool-calling flow, how customer and listing data are retrieved, how conversation identity is handled, and how human handoff is enforced. Inspection booking and property-photo behaviour must be confirmed before being described as implemented.",
    stack: ["Python", "Gemini", "Neon PostgreSQL", "Telegram"],
    images: ["/images/projects/smart01.jpeg", "/images/projects/Estate-Assistant1.png", "/images/projects/Estate2.png", "/images/projects/estate3.png", "images/projects/estate4.png", "images/projects/image.png"],
    visual: "property",
    visualLabel: "PROPERTY ASSISTANT",
    icon: "⌂",
  },
  {
    slug: "ai-outreach-agent",
    title: "Skout Agent",
    category: "AI AGENT",
    group: "ai",
    status: "Deployed",
    description:
      "An agentic outreach project built to support my own prospecting and outreach workflow.",
    overview:
      "A personal agent project  deployed for outreach and lead generation.",
    engineering:
      "The current implementation uses Python (FastAPI), Gemini, Neon Postgres (via database.py), Gmail API, and Telegram. The case study should verify and list the exact routers, scheduler jobs, Gmail send/poll helpers, and Gemini classification/drafting functions present in the repo; document how campaigns, prospects, inbound replies, and threads are queried and linked (e.g., prospect_id, thread_id, gmail_message_id); document how replies are triaged and whether /api/replies/{prospect_id}/send enforces manual operator sign-off; and cover boundaries, error handling, and persistence including send caps, CORS_ORIGINS, Postgres/SQLite RETURNING id persistence, and API/provider failure handling. Pending verification: inspection booking and property-photo behaviour are unconfirmed in the current codebase and must not be claimed as implemented until verified.",
    stack: ["Python", "Gemini", "Neon PostgreSQL", "Gmail API", "Telegram"],
    images: ["/images/projects/skout.png", "/images/projects/skout2.png", "/images/projects/skout3.png"],
    visual: "outreach",
    visualLabel: "OUTREACH WORKSPACE",
    icon: "↗",
  },
  {
    slug: "zuri-gadget-ai-assistant",
    title: "Zuri Gadget AI Assistant",
    category: "AI ASSISTANT",
    group: "ai",
    status: "Deployed",
    description:
      "An AI-powered assistant that provides customer's support for an e-commerce gadget store.",
    overview:
      "An assistant designed around responding to customer;s inquiries about products. orders, and delivery tracking. with an admin dashboard and overview page.",
    engineering:
      "Built with Node.js for the backend, React, TypeScript, and Tailwind CSS for the interface, Gemini as the AI model, and Neon for the database, deployed on Render and hosted on the website as a customer support agent. The system connects the embedded web chat interface to backend services and persistent store data to handle customer inquiries about products, orders, and delivery tracking.",
    stack: ["Node.js", "React", "TypeScript", "Tailwind CSS", "Gemini", "Neon"],
    images: ["/images/projects/zuri.png", "images/projects/zuriadmin.png"],
    visual: "zuri",
    visualLabel: "TEAM ASSISTANT",
    icon: "◎",
  },
  {
    slug: "workflow-management-app",
    title: "Workflow Management Application",
    category: "FULL-STACK",
    group: "web",
    status: "Source available — not yet deployed",
    description:
      "A full-stack application demonstrating sign-up, login and persistent application data.",
    overview:
      "A web application with sign-up, login and persistent data. Expand this section with the actual workflow, user roles, database model and application behaviour.",
    engineering:
      "Document authentication and session handling, API design, database persistence, validation and access control after verifying the repository.",
    stack: ["JavaScript", "Backend stack — verify"],
    images: [],
    visual: "workflow",
    visualLabel: "WORKFLOW APP",
    icon: "⌘",
  },
  {
    slug: "invoice-generator",
    title: "Invoice Generator",
    category: "FRONTEND",
    group: "web",
    status: "Frontend project",
    description:
      "A frontend invoice generator focused on form interaction, invoice layout and document presentation.",
    overview:
      "A browser-based invoice interface. Describe the implemented fields, calculations, preview behaviour and export or print features only if they are present.",
    engineering:
      "Highlight component structure, form state, input validation, responsive layout and any document-generation approach used.",
    stack: ["JavaScript", "CSS", "Frontend framework — verify"],
    images: [],
    visual: "invoice",
    visualLabel: "INVOICE PREVIEW",
    icon: "▤",
  },
  {
    slug: "personal-website",
    title: "Personal Website",
    category: "FRONTEND",
    group: "web",
    status: "Frontend project",
    description:
      "A personal website demonstrating frontend layout, visual hierarchy and responsive interface development.",
    overview:
      "A frontend website project. Confirm whether this is a separate earlier website or the current portfolio before publishing its final description.",
    engineering:
      "Explain layout composition, reusable components, styling approach, accessibility and responsive decisions after confirming the implementation.",
    stack: ["HTML", "CSS", "JavaScript"],
    images: [],
    visual: "website",
    visualLabel: "PERSONAL WEBSITE",
    icon: "◫",
  },
];
