import type { Metadata } from "next";
import { TextPage, TextSection } from "@/components/text-page";
import { NavLink } from "@/components/ui/nav-link";
import { CONTACT_PAGE, PRIVACY_PAGE } from "@/constants/navigation";
import { CONTACT_LINKS } from "@/constants/social-links";
import { Contact } from "@/features/home/components/contact";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact Kelvin",
  description:
    "Email Htet Aung Lin (Kelvin), send a message with the form, or find me on LinkedIn, Instagram and Telegram.",
  path: CONTACT_PAGE.href,
});

export default function ContactPage() {
  return (
    <TextPage
      intro={
        <p>
          I&apos;m Htet Aung Lin, but you can also call me Kelvin. Email me at{" "}
          <a href="mailto:htetaunglin.coder@gmail.com">
            htetaunglin.coder@gmail.com
          </a>
          , or use the form below. Both go to the same inbox. I read everything,
          and usually reply within a couple of days.
        </p>
      }
      title={CONTACT_PAGE.title}
    >
      <TextSection title="What to write about">
        <ul>
          <li>
            Something you&apos;re building. I work with React and Next.js,
            mostly on AI agents, chat interfaces and design systems.{" "}
            <NavLink href="/projects">My projects</NavLink> show what I built in
            each one.
          </li>
          <li>
            My open-source code. For a bug, open an issue on{" "}
            <NavLink href="https://github.com/htetaunglin-coder">
              GitHub
            </NavLink>
            , so other people can find the answer too.
          </li>
          <li>
            Something wrong or unclear in <NavLink href="/blog">a post</NavLink>
            , or a broken link on this site.
          </li>
          <li>Or just say hi.</li>
        </ul>
      </TextSection>

      <TextSection title="Other ways to reach me">
        <ul>
          {CONTACT_LINKS.filter((link) => link.id !== "email").map((link) => (
            <li key={link.id}>
              <NavLink href={link.href}>{link.title}</NavLink>
            </li>
          ))}
        </ul>
      </TextSection>

      <div className="max-w-2xl">
        <Contact />
        <p className="mt-6 text-fg-tertiary/70 text-sm">
          What happens to your message is on the{" "}
          <NavLink className="underline" href={PRIVACY_PAGE.href}>
            privacy page
          </NavLink>
          .
        </p>
      </div>
    </TextPage>
  );
}
