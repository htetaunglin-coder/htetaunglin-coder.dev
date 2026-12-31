import type React from "react";
import { cn } from "@/lib/utils";

/** A plain reading page: one title, then `TextSection` blocks. */
export function TextPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 pt-16 pb-28 sm:pt-24 md:pt-32 lg:px-0">
      <h1 className="font-black font-doto text-3xl text-fg-default tracking-tight sm:text-4xl dark:font-extrabold">
        {title}
      </h1>
      <div className={cn("mt-4", TEXT_CLASS)}>{intro}</div>
      <div className="mt-16 space-y-16">{children}</div>
    </main>
  );
}

export function TextSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-black font-doto text-2xl text-fg-default tracking-tight dark:font-extrabold">
        {title}
      </h2>
      <div className={cn("mt-3", TEXT_CLASS)}>{children}</div>
    </section>
  );
}

const TEXT_CLASS = cn(
  "max-w-2xl space-y-3 text-base/relaxed text-fg-tertiary",
  "[&_a]:font-medium [&_a]:text-fg-brand [&_a]:underline [&_a]:underline-offset-2",
  "[&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5"
);
