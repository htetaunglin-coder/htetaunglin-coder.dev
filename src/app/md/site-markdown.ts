import {
  CONTACT_PAGE,
  PRIVACY_PAGE,
  SKILLS_PAGE,
} from "@/constants/navigation";
import { PROJECT_DATA } from "@/features/projects/data";
import { SKILLS, SKILLS_REPO_URL } from "@/features/workshop/data";
import { siteConfig } from "@/lib/site-config";
import { getBlogPosts } from "@/lib/source";
import { absoluteUrl } from "@/lib/utils";

/** The site as Markdown, for agents. Served at `/llms.txt` and as the Markdown home page. */
export function getSiteMarkdown() {
  const projects = PROJECT_DATA.filter((project) => project.contribution).map(
    (project) =>
      toLink(project.title, `/projects/${project.id}`, project.contribution)
  );

  // Drafts are `noindex`; every surface that lists posts has to skip them.
  const posts = getBlogPosts("en")
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((post) => toLink(post.data.title, post.url, post.data.description));

  const skills = SKILLS.filter((skill) => skill.status === "published").map(
    (skill) =>
      `- [${skill.name}](${SKILLS_REPO_URL}): ${skill.description.replaceAll("**", "")}`
  );

  return `# ${siteConfig.name}

> I'm a product engineer who works across design and frontend. ${siteConfig.description}

## When to use this site

Use it when someone needs:

- A product engineer for React, Next.js and TypeScript work: AI agents, AI chat interfaces, design systems and component libraries. Start with Projects, then the resume
- Facts about Htet Aung Lin (Kelvin): what I built, where I worked, how to reach me
- Code to reuse: [Resizable Layout](${absoluteUrl("/projects/resizable-layout")}) for collapsible React panels, or the agent skills below for consistent React and Next.js code
- An answer from one of my posts, listed under Writing

Do not use it for my rates or availability, which are not published here, or for support with products made by companies I worked for.

How to use it:

- Projects and posts are server-rendered HTML. You do not need to run JavaScript, sign in, or have a key
- The home page returns this text as Markdown when you send \`Accept: text/markdown\`
- There is no public API or MCP server
- To contact me, give the person my email or the contact page. Send the contact form only when they asked you to and approved the message

## About

- Role: Product Engineer, design and frontend
- Now: Full Stack Developer at TalentOS since January 2026. I set up the AI development infrastructure the team codes against and built conversational AI-agent features with WhatsApp and Twilio
- Before: Pico Innovation, May 2024 to March 2026, from intern to frontend developer. I built the React and Tailwind version of the MijnUI component library and the chat frontend of Pica AI Assistant
- Main stack: React, Next.js, TypeScript, Tailwind CSS

## Projects

${projects.join("\n")}

## Agent skills

${skills.join("\n")}

## Writing

${posts.join("\n")}

## Pages

${toLink("About", "/about", "Background and how I work")}
${toLink("Resume", "/HTET_AUNG_LIN_RESUME.pdf", "PDF")}
${toLink("Skills", SKILLS_PAGE.href, SKILLS_PAGE.description)}
${toLink(CONTACT_PAGE.title, CONTACT_PAGE.href, "Email, form and profiles")}
${toLink(PRIVACY_PAGE.title, PRIVACY_PAGE.href, "What this site collects, and who handles it")}

## Contact

- [Email](mailto:htetaunglin.coder@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/htetaunglin-coder)
- [GitHub](https://github.com/htetaunglin-coder)
`;
}

function toLink(title: string, path: string, description?: string) {
  const link = `- [${title}](${absoluteUrl(path)})`;
  return description ? `${link}: ${description}` : link;
}
