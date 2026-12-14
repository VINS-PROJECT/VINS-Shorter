
/* ========================================
   CHANGELOG TYPES
======================================== */

export type ChangeCategory =
  | "Added"
  | "Improved"
  | "Fixed"
  | "Removed";

export type ChangelogEntry = {
  version: string;
  date: string | null;
  title: string;
  description: string;
  status: "development" | "released";
  changes: {
    category: ChangeCategory;
    items: string[];
  }[];
};


/* ========================================
   CHANGELOG DATA
======================================== */

export const changelog: ChangelogEntry[] = [
  {
    version: "1.0.0",

    date: null,

    title: "Initial Development",

    status: "development",

    description:
      "Establishing the foundation of VLINK through a modern, minimal, and accessible digital experience.",

    changes: [
      {
        category: "Added",

        items: [
          "Initial VLINK branding and design system.",
          "Responsive homepage and navigation.",
          "URL shortening form interface.",
          "Custom alias input and URL validation.",
          "Features section and global footer.",
          "About and Changelog pages.",
          "Loading and 404 error pages.",
          "Basic SEO and page metadata.",
        ],
      },

      {
        category: "Improved",

        items: [
          "Responsive layout across different screen sizes.",
          "Visual consistency and typography.",
          "Button interaction and hover states.",
          "Form validation and error handling.",
        ],
      },

      {
        category: "Fixed",

        items: [
          "Footer prerendering compatibility.",
          "React state synchronization issues.",
          "Social media icon compatibility.",
          "Component import paths.",
        ],
      },
    ],
  },
];
