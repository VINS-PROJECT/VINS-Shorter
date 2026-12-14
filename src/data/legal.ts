
/* ========================================
   LEGAL TYPES
======================================== */

export type LegalSection = {
  id: string;
  title: string;
  description: string;
  content: {
    title: string;
    paragraphs: string[];
  }[];
};


/* ========================================
   LEGAL CONFIGURATION
======================================== */

export const legalVersion = "1.0.0";


/* ========================================
   LEGAL DATA
======================================== */

export const legal: LegalSection[] = [
  {
    id: "terms",

    title: "Terms of Service",

    description:
      "The terms and conditions governing the use of VLINK.",

    content: [
      {
        title: "1. Use of Service",

        paragraphs: [
          "VLINK is an independent digital platform designed to simplify the creation, management, and sharing of shortened URLs.",

          "Users are expected to use the platform responsibly and in accordance with applicable laws and regulations.",
        ],
      },

      {
        title: "2. User Responsibilities",

        paragraphs: [
          "Users are responsible for the destination URLs they submit and the content associated with their shortened links.",

          "Users must ensure that their links do not violate the rights, privacy, or security of others.",
        ],
      },

      {
        title: "3. Service Availability",

        paragraphs: [
          "VLINK is an evolving platform. Features and functionality may change as development progresses.",

          "Uninterrupted service availability and permanent link accessibility are not guaranteed.",
        ],
      },

      {
        title: "4. Link Suspension and Removal",

        paragraphs: [
          "VLINK may restrict or remove shortened links associated with harmful, deceptive, abusive, or unlawful activities.",
        ],
      },

      {
        title: "5. Intellectual Property",

        paragraphs: [
          "VLINK branding, original designs, and platform content belong to their respective owners.",

          "Third-party content accessed through shortened links remains the responsibility of its respective owners.",
        ],
      },
    ],
  },


  /* ========================================
     PRIVACY POLICY
  ======================================== */

  {
    id: "privacy",

    title: "Privacy Policy",

    description:
      "An overview of how information may be handled within VLINK.",

    content: [
      {
        title: "1. Information Collection",

        paragraphs: [
          "Depending on the features implemented, VLINK may process submitted URLs, custom aliases, account information, and technical usage data.",

          "Users should avoid submitting confidential URLs containing passwords, authentication tokens, or sensitive personal information.",
        ],
      },

      {
        title: "2. Use of Information",

        paragraphs: [
          "Information may be processed to provide URL shortening, link management, security, abuse prevention, and platform functionality.",
        ],
      },

      {
        title: "3. Data Storage and Retention",

        paragraphs: [
          "Data storage locations, retention periods, and deletion procedures will be documented before the platform becomes publicly available.",
        ],
      },

      {
        title: "4. Third-Party Services",

        paragraphs: [
          "VLINK may rely on external infrastructure providers for hosting, database management, authentication, and other technical services.",

          "Details of these providers and their involvement in data processing will be included in the final privacy policy.",
        ],
      },

      {
        title: "5. User Privacy Rights",

        paragraphs: [
          "VLINK aims to provide appropriate mechanisms for users to access, correct, and request deletion of their personal information, subject to applicable law.",
        ],
      },

      {
        title: "6. Cookies and Analytics",

        paragraphs: [
          "The use of cookies, session storage, and analytics technologies will depend on the features implemented in the production version.",

          "Relevant information about these technologies will be provided before public release.",
        ],
      },
    ],
  },


  /* ========================================
     ACCEPTABLE USE POLICY
  ======================================== */

  {
    id: "acceptable-use",

    title: "Acceptable Use Policy",

    description:
      "Guidelines for responsible and safe use of VLINK.",

    content: [
      {
        title: "1. Prohibited Activities",

        paragraphs: [
          "VLINK must not be used to distribute phishing links, malware, fraudulent content, spam, or unlawful material.",

          "Users must not use shortened URLs to facilitate impersonation, harassment, unauthorized access, or deceptive activities.",
        ],
      },

      {
        title: "2. Platform Abuse",

        paragraphs: [
          "Attempts to disrupt platform availability, bypass security controls, or abuse automated link creation are prohibited.",
        ],
      },

      {
        title: "3. Reporting Abuse",

        paragraphs: [
          "A dedicated reporting mechanism for suspicious or harmful shortened links is planned for the public release.",
        ],
      },

      {
        title: "4. Enforcement",

        paragraphs: [
          "Links that violate these guidelines may be disabled or removed, and access to the platform may be restricted where appropriate.",
        ],
      },
    ],
  },


  /* ========================================
     ACCESSIBILITY STATEMENT
  ======================================== */

  {
    id: "accessibility",

    title: "Accessibility Statement",

    description:
      "Our commitment to creating an inclusive digital experience.",

    content: [
      {
        title: "1. Accessibility Commitment",

        paragraphs: [
          "VLINK aims to provide a digital experience that is accessible and usable by people with different abilities, devices, and preferences.",
        ],
      },

      {
        title: "2. Inclusive Design",

        paragraphs: [
          "Accessibility considerations include responsive layouts, keyboard navigation, readable typography, semantic HTML, and appropriate color contrast.",
        ],
      },

      {
        title: "3. Continuous Improvement",

        paragraphs: [
          "Accessibility remains an ongoing part of VLINK's development process.",

          "The platform will continue to be evaluated and improved as new features are introduced.",
        ],
      },

      {
        title: "4. Accessibility Feedback",

        paragraphs: [
          "A dedicated feedback channel will be established to help identify accessibility barriers and opportunities for improvement.",
        ],
      },
    ],
  },
];
