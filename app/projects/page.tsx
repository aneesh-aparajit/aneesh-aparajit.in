import type { Metadata } from "next";
import { SectionHead, ProjectSchedule } from "@/components/lists";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Side projects, newest first.",
};

export default function Projects() {
  return (
    <>
      <section className="intro">
        <h1 className="title">Projects</h1>
        <p className="lede">
          Things I built when I probably should have been asleep: a scheduler that refuses to fire twice, a policy engine that says no in plain JavaScript, a Llama that learned Malayalam, a GPT that learned in secret, and a desk for everything I meant to read later. Plus tools that write the boring code so 3&nbsp;a.m. me doesn&apos;t have to.
        </p>
      </section>

      <section className="section" aria-label="Projects">
        <SectionHead title="Project schedule" />
        <ProjectSchedule projects={projects} />
      </section>
    </>
  );
}
