import type { ComponentType } from "react";
import { Icons } from "@/components/icons";

export type ProductImage =
  | {
      light: string;
      dark: string;
    }
  | string;

export const TEAM_MEMBERS = {
  sann_ko_ko: {
    id: "sann_ko_ko",
    name: "Sann Ko Ko",
    avatar: "sann_ko_ko.jpg",
  },
  wai_yan_phone_aant: {
    id: "wai_yan_phone_aant",
    name: "Wai Yan Phone Aant",
    avatar: "wai_yan_phone_aant.jpg",
  },
  htet_aung_lin: {
    id: "htet_aung_lin",
    name: "Htet Aung Lin",
    avatar: "htet_aung_lin.jpg",
  },
  auung: {
    id: "auung",
    name: "auung",
    avatar: "",
  },
  paing_soe_ko: {
    id: "paing_soe_ko",
    name: "Paing Soe Ko",
    avatar: "paing_soe_ko.jpg",
  },
  zai185: {
    id: "zai185",
    name: "Zai185",
    avatar: "zai185.jpg",
  },
  aaron_htun: {
    id: "aaron_htun",
    name: "Aaron Htun",
    avatar: "aaron_htun.jpg",
  },
} as const;

export type TeamMemberId = keyof typeof TEAM_MEMBERS;

export type TechStack = {
  icon: ComponentType;
  iconSize: "sm" | "md" | "lg";
  title: string;
};

export type ProjectItem = {
  id: string;
  title: string;
  /** Says what the project is in a few words; completes the page title. */
  tagline: string;
  description: string;
  urls?: {
    github?: string;
    preview?: string;
    /** A blog post with the full story. */
    post?: string;
  };
  /** Defaults to "Frontend Developer". */
  role?: string;
  cover: ProductImage;
  images: {
    id: string;
    alt: string;
    src: ProductImage;
  }[];

  teamMemberIds: TeamMemberId[];
  personalProject?: boolean;
  timeline: {
    startDate: Date;
    endDate?: Date;
    status: "on_going" | "completed";
  };
  techStacks: TechStack[];
  /** What I did, in first person. `llms.txt` lists only projects that have it. */
  contribution?: string;
  detail: string;
};

export const PROJECT_DATA: ProjectItem[] = [
  {
    id: "seikku",
    title: "Seikku",
    tagline: "Design References for AI Coding Agents",
    description:
      "Seikku finds the design references I saved on X, Pinterest and in my browser, and lets an AI agent build a few versions of a section inside my real page, so I can pick one.",
    urls: {
      preview: "https://youtu.be/tUfWcTgpzbo",
      post: "/blog/seikku-product-discovery",
    },
    role: "Product Engineer",
    cover: "seikku-cover-16x10-centered_uwtdzs.jpg",
    images: [
      {
        id: "seikku-image-1",
        alt: "Seikku landing page with the line Where the hell did I save it?",
        src: "seikku-hero_af6pis.jpg",
      },
      {
        id: "seikku-image-2",
        alt: "An agent chat next to a board of saved references to pick from",
        src: "seikku-board_ynkjcm.jpg",
      },
      {
        id: "seikku-image-3",
        alt: "Three versions of a landing page section, ready to open in the real page",
        src: "seikku-variants_dzv0hc.jpg",
      },
    ],
    teamMemberIds: ["htet_aung_lin"],
    personalProject: true,
    timeline: {
      startDate: new Date(2026, 9, 26),
      status: "on_going",
    },
    techStacks: [],
    contribution:
      "I did the product discovery, design and build on my own, with AI agents: experience maps, 91 ideas, small tests, and a blind test that my own idea lost.",
    detail:
      "I save a lot of design references and can never find them when I build. Seikku started as **a search for my saves**. After the tests, it became **a board where I pick references** and **a bar that shows a few versions of a section in my real page**.\n\nI did the **discovery, design and build** on my own, with AI agents doing most of the coding.\n\nThe full story is in the blog post: the boards, the 91 ideas, and the blind test my own idea lost.",
  },
  {
    id: "pica-ai-assistant",
    title: "Pica AI Assistant",
    tagline: "AI Chat Interface for ERP Data",
    description:
      "Pica AI Assistant integrates with your ERP POS system to enhance customer support. It provides real-time chat and product recommendations for medical and supplement sales teams.",
    cover: {
      light: "pica-ai-assistant-light_ccykei.png",
      dark: "pica-ai-assistant-dark_mq3fqr.png",
    },
    images: [
      {
        id: "pica-ai-assistant-preview-image-1",
        alt: "pica ai assistant sales chart conversation preview",
        src: {
          light: "pica-ai-assistant-preview-light-1.png",
          dark: "pica-ai-assistant-preview-dark-1.png",
        },
      },
      {
        id: "pica-ai-assistant-preview-image-2",
        alt: "pica ai assistant agent page preview",
        src: {
          light: "pica-ai-assistant-preview-light-2.png",
          dark: "pica-ai-assistant-preview-dark-2.png",
        },
      },
      {
        id: "pica-ai-assistant-preview-image-3",
        alt: "pica ai assistant product images conversation preview",
        src: {
          light: "pica-ai-assistant-preview-light-3.png",
          dark: "pica-ai-assistant-preview-dark-3.png",
        },
      },
    ],
    teamMemberIds: ["sann_ko_ko", "wai_yan_phone_aant", "htet_aung_lin"],
    timeline: {
      startDate: new Date(2025, 8, 25),
      status: "on_going",
    },
    techStacks: [
      { icon: Icons.nextjs, iconSize: "lg", title: "Next.js" },
      { icon: Icons.typescript, iconSize: "md", title: "Typescript" },
      { icon: Icons.zustand, iconSize: "lg", title: "Zustand" },
      { icon: Icons.tailwindcss, iconSize: "lg", title: "Tailwind CSS" },
      { icon: Icons.reactQuery, iconSize: "lg", title: "React Query" },
      { icon: Icons.mijnui, iconSize: "md", title: "MijnUI" },
      { icon: Icons.framerMotion, iconSize: "md", title: "Framer Motion" },
    ],
    contribution:
      "I built the chat frontend in Next.js for an assistant that lets teams talk to their ERP data: message streaming, charts and product cards in the chat, and auth token rotation.",
    detail:
      "Pica AI Assistant is a chat app that connects with ERP systems to make customer support and sales conversations faster and easier. The main goal is to let users **talk directly with their data**, from checking revenue to getting product suggestions.\n\nThe chat supports **charts, images, product cards**, and **documents**, making it more visual and interactive.\n\nI built the **frontend with Next.js**, designed the chat interface, and implemented **message streaming and AI responses**.\n\nSince both **authentication and AI requests** are managed by an external API, I wrote my own **auth token rotation and streaming logic** using Zustand for state management.\n\nWhen I worked on it, it was in **beta**, with features like agent chat and file uploads built but not yet released.",
  },
  {
    id: "mijnui",
    title: "MijnUI",
    tagline: "React and Tailwind Component Library",
    description:
      "MijnUI offers flexible, ready-to-use components for building marketing sites, dashboards, and e-commerce platforms.",
    urls: {
      preview: "https://mijnui.vercel.app",
      github: "https://github.com/mijn-ui/mijn-ui-react",
    },
    cover: {
      light: "mijnui-light_lzl7bq.png",
      dark: "mijnui-dark_j0t9ms.png",
    },
    images: [
      {
        id: "mijnui-image-1",
        alt: "mijnui home page preview",
        src: {
          light: "mijnui-preview-light-1.png",
          dark: "mijnui-preview-dark-1.png",
        },
      },
      {
        id: "mijnui-image-2",
        alt: "mijnui documentation introduction website preview",
        src: {
          light: "mijnui-preview-light-2.png",
          dark: "mijnui-preview-dark-2.png",
        },
      },
      {
        id: "mijnui-image-3",
        alt: "mijnui charts website preview",
        src: {
          light: "mijnui-preview-light-3.png",
          dark: "mijnui-preview-dark-3.png",
        },
      },
    ],
    teamMemberIds: [
      "sann_ko_ko",
      "htet_aung_lin",
      "wai_yan_phone_aant",
      "auung",
      "paing_soe_ko",
      "zai185",
      "aaron_htun",
    ],
    timeline: {
      startDate: new Date(2024, 10, 1),
      status: "on_going",
    },
    techStacks: [
      { icon: Icons.react, iconSize: "md", title: "React" },
      { icon: Icons.typescript, iconSize: "md", title: "Typescript" },
      { icon: Icons.tailwindcss, iconSize: "lg", title: "Tailwind CSS" },
      { icon: Icons.storybook, iconSize: "md", title: "Storybook" },
      { icon: Icons.fumadocs, iconSize: "sm", title: "Fumadocs" },
    ],
    contribution:
      "I built the React and Tailwind version of this component library: 25+ accessible components on Radix primitives, with flexible variants and an unstyled mode. Used in Pica AI Assistant.",
    detail:
      "MijnUI is a component library made for teams to build consistent interfaces faster. It started as a shared collection for internal projects and later became a standalone library.\n\nMijnUI can be used as an **npm package** or copied directly into a project. It focuses on **flexible variants and customization**, with **per-element className props** and an **unstyled mode** for full control.\n\nI developed the **React and Tailwind version**, while the Laravel version is still in progress. MijnUI uses **Radix primitives** and a **compound component design** for flexibility.\n\nCurrently, it includes over **25 essential components** like inputs, selects, dialogs, tabs, and accordions. The **copy-paste** option is stable for production use, while the npm package is still in beta.\n\nWe already use MijnUI in **Pica AI Assistant** and **PDF template editor** projects.",
  },
  {
    id: "resizable-layout",
    title: "Resizable Layout",
    tagline: "Animated, Collapsible React Panels",
    description:
      "A resizable and collapsible layout built with react-resizable-panels. It offers smooth animations, saves panel sizes to cookies, and stays consistent after refresh.",
    urls: {
      preview: "https://react-animated-resizable-layout.vercel.app",
      github: "https://github.com/htetaunglin-coder/react-resizable-layout",
    },
    cover: {
      light: "resizable-layout-light_hk3pdt.png",
      dark: "resizable-layout-dark_pqjqwz.png",
    },
    images: [
      {
        id: "resizable-layout-preview-image-1",
        alt: "resizable layout home page preview",
        src: {
          light: "resizable-layout-preview-light-1.png",
          dark: "resizable-layout-preview-dark-1.png",
        },
      },
      {
        id: "resizable-layout-preview-image-2",
        alt: "resizable layout component preview",
        src: {
          light: "resizable-layout-preview-light-2.png",
          dark: "resizable-layout-preview-dark-2.png",
        },
      },
      {
        id: "resizable-layout-preview-image-3",
        alt: "resizable layout component preview",
        src: {
          light: "resizable-layout-preview-light-3.png",
          dark: "resizable-layout-preview-dark-3.png",
        },
      },
    ],
    personalProject: true,
    teamMemberIds: ["htet_aung_lin"],
    timeline: {
      startDate: new Date(2025, 7, 19),
      status: "on_going",
    },
    techStacks: [
      { icon: Icons.nextjs, iconSize: "lg", title: "Next.js" },
      { icon: Icons.typescript, iconSize: "md", title: "Typescript" },
      { icon: Icons.tailwindcss, iconSize: "lg", title: "Tailwind CSS" },
    ],
    contribution:
      "I built this open-source layout: collapsible, animated panels that keep their size after a refresh, render on the server without hydration mismatches, and install with the shadcn CLI.",
    detail:
      "This layout shows how to build **collapsible, animated panels** that remember their size and state. It helps developers struggling with **react-resizable-panels** animations.\n\nIt uses **server-side rendering** to avoid hydration mismatches and stores panel sizes in **cookies** for persistence. Panels are collapsible and controllable from anywhere in the tree.\n\nThe code is **open source** and can be installed via the **shadcn CLI**. It's well-documented and ready for reuse in other projects.",
  },
  {
    id: "cobalt-clone",
    title: "Cobalt Clone",
    tagline: "Next.js Landing Page",
    description:
      "Cobalt financial tool landing page clone using Next.js, TypewriterEffect, and Framer Motion.",
    urls: {
      preview: "http://cobalt-clone.netlify.app",
      github: "https://github.com/htetaunglin-coder/Desktop-Cobalt-Clone",
    },
    cover: "cobalt-clone_oca9rt.png",
    personalProject: true,
    teamMemberIds: ["htet_aung_lin"],
    timeline: {
      startDate: new Date(2024, 1, 15),
      endDate: new Date(2024, 1, 30),
      status: "completed",
    },
    techStacks: [
      { icon: Icons.nextjs, iconSize: "lg", title: "Next.js" },
      { icon: Icons.typescript, iconSize: "md", title: "Typescript" },
      { icon: Icons.tailwindcss, iconSize: "md", title: "Tailwind CSS" },
      { icon: Icons.framerMotion, iconSize: "md", title: "Framer Motion" },
    ],
    detail:
      "Built in **February 2024** as a personal challenge while learning **Next.js**, **Tailwind CSS**, and **Framer Motion**.\n\nIt recreates the **Cobalt financial landing page**, focusing on animation, layout, and responsiveness.\n\nIncludes a **React starfield animation** for the floating dots effect and **react-typewriter** for dynamic hero typing.\n\nThis was one of my **first completed projects** before becoming an intern developer, helping me gain confidence with modern React tools.",
    images: [
      {
        id: "cobalt-clone-preview-image-3",
        alt: "cobalt clone home page preview",
        src: "colbalt-clone-preview-1.png",
      },
    ],
  },
];

export const getProjectTeamMembers = (project: ProjectItem) =>
  project.teamMemberIds.map((id) => TEAM_MEMBERS[id]);
