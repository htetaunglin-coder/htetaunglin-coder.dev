import type { Metadata } from "next";
import { SideQuests } from "@/features/side-quests/components/side-quests";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Side Quests",
  description:
    "Hobbies and small habits that hold me together: gym, guitar, time outside.",
  path: "/side-quests",
});

const SideQuestsPage = () => (
  <main className="pt-4 pb-16 sm:pt-24 md:pt-16">
    <SideQuests />
  </main>
);

export default SideQuestsPage;
