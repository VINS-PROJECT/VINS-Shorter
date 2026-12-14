
/* ========================================
   ROADMAP TYPES
======================================== */

export type RoadmapStatus =
  | "completed"
  | "in-progress"
  | "planned"
  | "future";

export type RoadmapItem = {
  id: string;
  title: string;
  description: string;
  status: RoadmapStatus;
};


/* ========================================
   ROADMAP DATA
======================================== */

export const roadmap: RoadmapItem[] = [
  {
    id: "design-system",
    title: "Design System & Branding",
    description:
      "Establish VLINK's visual identity, typography, color foundation, and reusable interface components.",
    status: "completed",
  },

  {
    id: "homepage",
    title: "Homepage & Navigation",
    description:
      "Build a responsive homepage, navigation, features section, and global footer.",
    status: "completed",
  },

  {
    id: "shortener-interface",
    title: "URL Shortener Interface",
    description:
      "Create an intuitive interface for destination URLs, custom aliases, validation, and link results.",
    status: "completed",
  },

  {
    id: "platform-pages",
    title: "Core Platform Pages",
    description:
      "Develop About, Changelog, Roadmap, Legal, and supporting website pages.",
    status: "in-progress",
  },

  {
    id: "shortening-engine",
    title: "URL Shortening Engine",
    description:
      "Implement database integration, unique short links, custom aliases, and URL redirection.",
    status: "planned",
  },

  {
    id: "authentication",
    title: "User Authentication",
    description:
      "Introduce account registration, sign-in, password recovery, and secure user sessions.",
    status: "planned",
  },

  {
    id: "dashboard",
    title: "Link Management Dashboard",
    description:
      "Provide a dedicated workspace for creating, organizing, and managing shortened links.",
    status: "planned",
  },

  {
    id: "analytics",
    title: "Link Analytics",
    description:
      "Display total link clicks and basic performance insights.",
    status: "planned",
  },

  {
    id: "qr-code",
    title: "QR Code Generator",
    description:
      "Generate downloadable QR codes for shortened links.",
    status: "planned",
  },

  {
    id: "deployment",
    title: "Production Deployment",
    description:
      "Prepare the platform for public access through kvns.web.id, including security and functionality testing.",
    status: "planned",
  },

  {
    id: "expiration",
    title: "Link Expiration",
    description:
      "Allow users to define expiration dates for shortened links.",
    status: "future",
  },

  {
    id: "password-protection",
    title: "Password Protected Links",
    description:
      "Provide optional password protection for restricted link access.",
    status: "future",
  },

  {
    id: "advanced-analytics",
    title: "Advanced Analytics",
    description:
      "Explore more detailed insights into link engagement, devices, and referral sources.",
    status: "future",
  },

  {
    id: "public-api",
    title: "Public Developer API",
    description:
      "Enable developers to integrate VLINK's URL shortening capabilities into external applications.",
    status: "future",
  },
];
