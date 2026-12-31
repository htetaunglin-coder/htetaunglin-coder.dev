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
  ar_kar_moe: {
    id: "ar_kar_moe",
    name: "Ar Kar Moe",
    avatar: "",
  },
} as const;

export type TeamMemberId = keyof typeof TEAM_MEMBERS;

export type TechStack = {
  icon: ComponentType;
  iconSize: "sm" | "md" | "lg";
  title: string;
};

export type GalleryScreen = {
  id: string;
  /** A Cloudinary public id, or one per theme. */
  src: ProductImage;
  alt: string;
  caption?: string;
  device: "desktop" | "mobile";
};

export type ProjectVideo = {
  title: string;
  /** A Cloudinary video public id, or one per theme: silent, 16:10. */
  src: ProductImage;
  alt: string;
  caption: string;
};

export type GalleryGroup = {
  title: string;
  screens: GalleryScreen[];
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

  /** Short silent clips, one per feature, shown above the screens. */
  videos?: ProjectVideo[];

  /** Every screen of the project, grouped by flow. Shown under Details. */
  gallery?: GalleryGroup[];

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

/** Best first: the projects page and the home page keep this order. */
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
    cover: "seikku-cover-purple_r01pgm.jpg",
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
    id: "mesa",
    title: "Mesa",
    tagline: "Concept Store for a Clothing Brand",
    description:
      "A concept clothing store I designed and built to show a brand what their shop could feel like: pick your size once, see only what fits, and check out without an account.",
    role: "Designer and Frontend Developer",
    cover: "mesa-cover-purple_bdwlmf.jpg",
    images: [
      {
        id: "mesa-image-1",
        alt: "Mesa home page with three full-height photos for tees, outerwear and shirts",
        src: "mesa-hero_xbigs0.jpg",
      },
      {
        id: "mesa-image-2",
        alt: "The bag drawer with a free shipping bar, a size picker and a quantity on each line",
        src: "mesa-bag_hrcwtg.jpg",
      },
      {
        id: "mesa-image-3",
        alt: "Live search results for linen, with popular searches on the left",
        src: "mesa-search_itpiv1.jpg",
      },
    ],
    gallery: [
      {
        title: "Browse",
        screens: [
          {
            id: "mesa-hero",
            device: "desktop",
            src: "mesa-hero_xbigs0.jpg",
            alt: "Mesa home page with three full-height photos for tees, outerwear and shirts",
            caption: "Home: three big photos, one per category.",
          },
          {
            id: "mesa-grid-size",
            device: "desktop",
            src: "mesa-grid-size_vv7zll.jpg",
            alt: "All pieces grid with size M picked, showing stock in M for each piece",
            caption: "Pick your size once. The grid shows only what fits.",
          },
          {
            id: "mesa-moments",
            device: "desktop",
            src: "mesa-moments_hhhlie.jpg",
            alt: "Shop by moment with Weekend errands picked and three pieces for it",
            caption: "Shop by moment: each one is a ready outfit.",
          },
        ],
      },
      {
        title: "Buy",
        screens: [
          {
            id: "mesa-product",
            device: "desktop",
            src: "mesa-product_ima4fg.jpg",
            alt: "Field Overshirt product page with size M picked and only 2 left in M",
            caption: "Your size is already picked, and low stock shows.",
          },
          {
            id: "mesa-bag",
            device: "desktop",
            src: "mesa-bag_hrcwtg.jpg",
            alt: "The bag drawer with a free shipping bar, a size picker and a quantity on each line",
            caption:
              "Change size and quantity in the bag. A bar tracks free shipping.",
          },
          {
            id: "mesa-checkout",
            device: "desktop",
            src: "mesa-checkout_z3zdhi.jpg",
            alt: "Checkout with the order on the left and the address and shipping form on the right",
            caption: "Checkout on one page, no account needed.",
          },
        ],
      },
      {
        title: "Search and after the sale",
        screens: [
          {
            id: "mesa-search",
            device: "desktop",
            src: "mesa-search_itpiv1.jpg",
            alt: "Live search results for linen, with popular searches on the left",
            caption: "Live search that knows pants and jeans mean trousers.",
          },
          {
            id: "mesa-track",
            device: "desktop",
            src: "mesa-track_icgzvm.jpg",
            alt: "Track order form with the four delivery steps",
            caption: "Track an order with the order number and email.",
          },
          {
            id: "mesa-shipping",
            device: "desktop",
            src: "mesa-shipping_zidvfx.jpg",
            alt: "We don't ship yet page with the planned shipping rates",
            caption: "The store is not open yet, and the page says so.",
          },
        ],
      },
      {
        title: "On a phone",
        screens: [
          {
            id: "mesa-m-hero",
            device: "mobile",
            src: "mesa-m-hero_c4oc5m.jpg",
            alt: "Mesa home page on a phone",
            caption: "Home",
          },
          {
            id: "mesa-m-grid",
            device: "mobile",
            src: "mesa-m-grid_pccoat.jpg",
            alt: "Product grid on a phone",
            caption: "Grid",
          },
          {
            id: "mesa-m-product",
            device: "mobile",
            src: "mesa-m-product_xhjrxz.jpg",
            alt: "Product page on a phone",
            caption: "Product",
          },
          {
            id: "mesa-m-bag",
            device: "mobile",
            src: "mesa-m-bag_uyumkr.jpg",
            alt: "Bag on a phone",
            caption: "Bag",
          },
          {
            id: "mesa-m-search",
            device: "mobile",
            src: "mesa-m-search_kcdgva.jpg",
            alt: "Search on a phone",
            caption: "Search",
          },
        ],
      },
    ],
    teamMemberIds: ["htet_aung_lin"],
    timeline: {
      startDate: new Date(2026, 9, 14),
      endDate: new Date(2026, 9, 15),
      status: "completed",
    },
    techStacks: [
      { icon: Icons.nextjs, iconSize: "lg", title: "Next.js" },
      { icon: Icons.typescript, iconSize: "md", title: "Typescript" },
      { icon: Icons.tailwindcss, iconSize: "lg", title: "Tailwind CSS" },
    ],
    contribution:
      "I did the design and the build: 16 home page variants, then a full Next.js store with search, bag, checkout and order tracking.",
    detail:
      'A clothing brand asked to see an e-commerce sample before they signed. I had none to show, so I made one. **Mesa is a made-up brand**, and every page says it is a concept.\n\nI tried **16 home page variants** before I picked one. The idea that stayed: **one size control**. Pick your size once, and the grid, the product pages and the bag all use it. Pieces that are sold out in your size go away.\n\nSearch knows that "pants" and "jeans" mean trousers, and it matches color and fabric. The bag shows how much more you need for free shipping. Track order, shipping and returns are real pages that say honestly that the store is not open yet.\n\nPhotos are free stock photos that stand in for the brand\'s own shoot.',
  },
  {
    id: "blocks",
    title: "Blocks",
    tagline: "AI Block Editor",
    description:
      "A block-based document editor with AI built in: write with slash commands, ask the AI to write, rewrite or draw a chart, then publish the page.",
    cover: {
      light: "blocks-cover-purple-light_xfzxbi.jpg",
      dark: "blocks-cover-purple_ttdoid.jpg",
    },
    images: [
      {
        id: "blocks-image-1",
        alt: "A Blocks document with a cover, an icon and a stacked bar chart",
        src: {
          light: "blocks-doc-light_rngzst.jpg",
          dark: "blocks-doc_slmtst.jpg",
        },
      },
      {
        id: "blocks-image-2",
        alt: "The AI wrote a chart of monthly sign-ups into a new note",
        src: {
          light: "blocks-ai-write-done-light_pn6agi.jpg",
          dark: "blocks-ai-write-done_k5krms.jpg",
        },
      },
      {
        id: "blocks-image-3",
        alt: "The Blocks home page with favorites, recent documents and spaces",
        src: {
          light: "blocks-dashboard-light_n24ppa.jpg",
          dark: "blocks-dashboard_wvlxte.jpg",
        },
      },
    ],
    videos: [
      {
        title: "Ask for a report",
        src: {
          light: "blocks-ai-write-light_lknrnp",
          dark: "blocks-ai-write_zopn4w",
        },
        alt: "The AI writes a Q4 summary into a new note, then adds a bar chart of revenue by region",
        caption:
          "One prompt gives a heading, a summary, bullets and a bar chart. It stays only if you accept it.",
      },
      {
        title: "Ask for a donut chart",
        src: {
          light: "blocks-ai-donut-light_rjglcj",
          dark: "blocks-ai-donut_aslxyt",
        },
        alt: "The AI adds a donut chart of customers by plan, with a total in the middle",
        caption: "Each prompt adds to the same note, under the last answer.",
      },
      {
        title: "Ask for a line chart",
        src: {
          light: "blocks-ai-line-light_canvwu",
          dark: "blocks-ai-line_dfyxby",
        },
        alt: "The AI adds a line chart of weekly active users over the year",
        caption: "A chart is a block, so you can edit it later.",
      },
      {
        title: "Edit with your own words",
        src: {
          light: "blocks-ai-edit-light_a3kqec",
          dark: "blocks-ai-edit_uhuckv",
        },
        alt: "A paragraph is rewritten in place from a custom instruction, then accepted",
        caption:
          "Select a block, write what you want, and the new text streams in place.",
      },
    ],
    gallery: [
      {
        title: "Documents",
        screens: [
          {
            id: "blocks-doc",
            src: {
              light: "blocks-doc-light_rngzst.jpg",
              dark: "blocks-doc_slmtst.jpg",
            },
            alt: "A document with a cover, an icon, a title and a stacked bar chart",
            caption: "A document with a cover, an icon and a chart block.",
            device: "desktop",
          },
          {
            id: "blocks-doc-blocks",
            src: {
              light: "blocks-doc-blocks-light_vppozt.jpg",
              dark: "blocks-doc-blocks_ew7cn0.jpg",
            },
            alt: "A document with a table, a checklist and a quote",
            caption: "Tables, checklists, quotes and code blocks.",
            device: "desktop",
          },
          {
            id: "blocks-slash",
            src: {
              light: "blocks-slash-light_kes4wt.jpg",
              dark: "blocks-slash_xgkely.jpg",
            },
            alt: "The slash menu open in an empty note",
            caption: "Type / to add any block.",
            device: "desktop",
          },
        ],
      },
      {
        title: "Organize",
        screens: [
          {
            id: "blocks-dashboard",
            src: {
              light: "blocks-dashboard-light_n24ppa.jpg",
              dark: "blocks-dashboard_wvlxte.jpg",
            },
            alt: "The home page with favorites, recent documents and spaces",
            caption: "Home shows favorites, recent documents and spaces.",
            device: "desktop",
          },
          {
            id: "blocks-search",
            src: {
              light: "blocks-search-light_u7jfsl.jpg",
              dark: "blocks-search_ziwzol.jpg",
            },
            alt: "The search dialog with results for a query",
            caption: "Cmd+K searches every document.",
            device: "desktop",
          },
          {
            id: "blocks-settings",
            src: {
              light: "blocks-settings-light_hcrfqr.jpg",
              dark: "blocks-settings_eqvtcv.jpg",
            },
            alt: "Settings with theme presets",
            caption: "Five theme presets, in light and dark.",
            device: "desktop",
          },
        ],
      },
      {
        title: "Landing page",
        screens: [
          {
            id: "blocks-landing",
            src: {
              light: "blocks-landing-light_kryho4.jpg",
              dark: "blocks-landing_rr7lud.jpg",
            },
            alt: "The landing page",
            device: "desktop",
          },
        ],
      },
    ],
    teamMemberIds: ["htet_aung_lin", "ar_kar_moe"],
    timeline: {
      startDate: new Date(2026, 0, 11),
      endDate: new Date(2026, 4, 8),
      status: "completed",
    },
    techStacks: [
      { icon: Icons.nextjs, iconSize: "lg", title: "Next.js" },
      { icon: Icons.typescript, iconSize: "md", title: "Typescript" },
      { icon: Icons.tailwindcss, iconSize: "lg", title: "Tailwind CSS" },
      { icon: Icons.zustand, iconSize: "md", title: "Zustand" },
      { icon: Icons.reactQuery, iconSize: "md", title: "React Query" },
      { icon: Icons.mijnui, iconSize: "md", title: "MijnUI" },
      { icon: Icons.framerMotion, iconSize: "md", title: "Framer Motion" },
    ],
    contribution:
      "I built most of the frontend: the block editor, the AI write and edit panels with streaming, the chart block, spaces, search, trash, publish and PDF export.",
    detail:
      "Blocks is a **block-based document editor** I built at work with one teammate. Every line is a block: headings, lists, checklists, tables, code, images, video and charts. Type **/** to add one.\n\nThe AI works inside the editor. **Cmd+J** asks it to write; **Cmd+Shift+J** improves, fixes, shortens or expands the block you are in. The answer **streams into the page**, and nothing stays until you accept it. Ask for numbers and it writes a **chart block** (bar, line, area, pie, donut or radial) that you can edit later.\n\nDocuments live in **spaces**, with favorites, Cmd+K search, a trash, five theme presets, **PDF export** and a **publish** button that makes a read-only page.",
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
    id: "mijnui-dashboard",
    title: "MijnUI Dashboard",
    tagline: "Admin Dashboard Template",
    description:
      "An admin dashboard template that shows MijnUI in a full app: charts, a product table, a form and a kanban board, in light and dark.",
    urls: {
      preview: "https://mijnui-dashboard-template.vercel.app",
      github: "https://github.com/mijn-ui/dashboard-template",
    },
    role: "Designer and Frontend Developer",
    cover: {
      light: "mijnui-dashboard-cover-purple-light_asj51f.jpg",
      dark: "mijnui-dashboard-cover-purple-dark_h73rxo.jpg",
    },
    images: [
      {
        id: "mijnui-dashboard-image-1",
        alt: "The overview page with four numbers, a bar chart and recent sales",
        src: {
          light: "mijnui-dashboard-overview-light_souftw.jpg",
          dark: "mijnui-dashboard-overview-dark_ackmrx.jpg",
        },
      },
      {
        id: "mijnui-dashboard-image-2",
        alt: "A table of products with a search box, a category filter and pages",
        src: {
          light: "mijnui-dashboard-products-light_udxa3x.jpg",
          dark: "mijnui-dashboard-products-dark_gobt17.jpg",
        },
      },
      {
        id: "mijnui-dashboard-image-3",
        alt: "A kanban board with a Todo and a Done column",
        src: {
          light: "mijnui-dashboard-kanban-light_sjqr5v.jpg",
          dark: "mijnui-dashboard-kanban-dark_bhnhvm.jpg",
        },
      },
    ],
    gallery: [
      {
        title: "Desktop",
        screens: [
          {
            id: "mijnui-dashboard-overview",
            src: {
              light: "mijnui-dashboard-overview-light_souftw.jpg",
              dark: "mijnui-dashboard-overview-dark_ackmrx.jpg",
            },
            alt: "The overview page with four numbers, a bar chart and recent sales",
            caption: "The overview, with sample data.",
            device: "desktop",
          },
          {
            id: "mijnui-dashboard-sidebar",
            src: {
              light: "mijnui-dashboard-sidebar-light_ma9xfd.jpg",
              dark: "mijnui-dashboard-sidebar-dark_ymd5xk.jpg",
            },
            alt: "The overview page with the sidebar open",
            caption:
              "The sidebar opens to a second level, and the page makes room for it.",
            device: "desktop",
          },
          {
            id: "mijnui-dashboard-charts",
            src: {
              light: "mijnui-dashboard-charts-light_m49z4z.jpg",
              dark: "mijnui-dashboard-charts-dark_lssoem.jpg",
            },
            alt: "The lower part of the overview with an area chart and a donut chart",
            caption: "Area and donut charts, in the same colors.",
            device: "desktop",
          },
          {
            id: "mijnui-dashboard-products",
            src: {
              light: "mijnui-dashboard-products-light_udxa3x.jpg",
              dark: "mijnui-dashboard-products-dark_gobt17.jpg",
            },
            alt: "A table of products with a search box, a category filter and pages",
            caption: "Search, filter and page stay in the URL.",
            device: "desktop",
          },
          {
            id: "mijnui-dashboard-new-product",
            src: {
              light: "mijnui-dashboard-new-product-light_hkgqbo.jpg",
              dark: "mijnui-dashboard-new-product-dark_kuaraq.jpg",
            },
            alt: "A form to add a product with image upload, name, category, price and description",
            caption: "The product form checks each field.",
            device: "desktop",
          },
          {
            id: "mijnui-dashboard-kanban",
            src: {
              light: "mijnui-dashboard-kanban-light_sjqr5v.jpg",
              dark: "mijnui-dashboard-kanban-dark_bhnhvm.jpg",
            },
            alt: "A kanban board with a Todo and a Done column",
            caption:
              "Drag tasks and columns. The board is saved in your browser.",
            device: "desktop",
          },
        ],
      },
      {
        title: "Mobile",
        screens: [
          {
            id: "mijnui-dashboard-mobile-overview",
            src: {
              light: "mijnui-dashboard-mobile-overview-light_t89phs.jpg",
              dark: "mijnui-dashboard-mobile-overview-dark_fvzxqo.jpg",
            },
            alt: "The overview page on a phone",
            caption: "Overview",
            device: "mobile",
          },
          {
            id: "mijnui-dashboard-mobile-menu",
            src: {
              light: "mijnui-dashboard-mobile-menu-light_xp2nrl.jpg",
              dark: "mijnui-dashboard-mobile-menu-dark_q7gznp.jpg",
            },
            alt: "The sidebar open over the page on a phone",
            caption: "Menu",
            device: "mobile",
          },
          {
            id: "mijnui-dashboard-mobile-products",
            src: {
              light: "mijnui-dashboard-mobile-products-light_tq7iyu.jpg",
              dark: "mijnui-dashboard-mobile-products-dark_zr6we1.jpg",
            },
            alt: "The product table on a phone",
            caption: "Products",
            device: "mobile",
          },
          {
            id: "mijnui-dashboard-mobile-new-product",
            src: {
              light: "mijnui-dashboard-mobile-new-product-light_jdgyun.jpg",
              dark: "mijnui-dashboard-mobile-new-product-dark_iaahmb.jpg",
            },
            alt: "The product form on a phone",
            caption: "New product",
            device: "mobile",
          },
          {
            id: "mijnui-dashboard-mobile-kanban",
            src: {
              light: "mijnui-dashboard-mobile-kanban-light_fsqq6k.jpg",
              dark: "mijnui-dashboard-mobile-kanban-dark_d6f8ok.jpg",
            },
            alt: "The kanban board on a phone",
            caption: "Kanban",
            device: "mobile",
          },
        ],
      },
    ],
    teamMemberIds: ["htet_aung_lin"],
    timeline: {
      startDate: new Date(2025, 0, 8),
      endDate: new Date(2025, 0, 14),
      status: "completed",
    },
    techStacks: [
      { icon: Icons.nextjs, iconSize: "lg", title: "Next.js" },
      { icon: Icons.typescript, iconSize: "md", title: "Typescript" },
      { icon: Icons.tailwindcss, iconSize: "lg", title: "Tailwind CSS" },
      { icon: Icons.mijnui, iconSize: "md", title: "MijnUI" },
      { icon: Icons.zustand, iconSize: "md", title: "Zustand" },
    ],
    contribution:
      "I took an open-source shadcn dashboard starter and rebuilt it with MijnUI in one week: a new two-level sidebar, a new navbar, light and dark colors, and a phone layout.",
    detail:
      "This template shows how **MijnUI** works in a full Next.js app. I made it in one week, while the library was still in beta.\n\nI started from **next-shadcn-dashboard-starter** by Kiranism, which already had the pages. I replaced most of its components with MijnUI and made a new layout. The **sidebar has two levels**: icons for the sections, then a list of pages. On a phone it slides over the page.\n\nThe charts still come from shadcn/ui, because MijnUI had no charts at that time. All the data is sample data. To look around, open the demo and continue with any email.",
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
