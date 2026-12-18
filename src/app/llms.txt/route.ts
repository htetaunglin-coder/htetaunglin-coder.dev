import { SKILLS_PAGE } from "@/constants/navigation";
import { PROJECT_DATA } from "@/features/projects/data";
import { SKILLS, SKILLS_REPO_URL } from "@/features/workshop/data";
import { siteConfig } from "@/lib/site-config";
import { getBlogPosts } from "@/lib/source";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

export function GET() {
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

  const body = `# ${siteConfig.name}

> I'm a product engineer: product discovery, design and frontend, built with AI agents. ${siteConfig.description}

## About

- Role: Product Engineer (product discovery, design, frontend, building with AI agents)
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

## Contact

- [Email](mailto:htetaunglin.coder@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/htetaunglin-coder)
- [GitHub](https://github.com/htetaunglin-coder)
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

function toLink(title: string, path: string, description?: string) {
  const link = `- [${title}](${absoluteUrl(path)})`;
  return description ? `${link}: ${description}` : link;
}
