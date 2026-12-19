import type { Metadata } from "next";
import { Links } from "@/components/links";
import { SectionHead, CvList, AchievementList } from "@/components/lists";
import { site } from "@/lib/site";
import { experience, education, skills, achievements } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Experience",
  description: `${site.name}: backend engineer, ${site.role} at ${site.company}.`,
};

export default function Experience() {
  return (
    <>
      <section className="intro">
        <h1 className="title">Experience</h1>
        <p className="lede">
          Where I have been and what I built there: asking strangers for their PAN with a straight face, persuading two ledgers to agree, collecting signatures without a single pen, and finding the logo that looks suspiciously like yours. Always with a retry policy.
        </p>
        <Links />
      </section>

      <section className="section" aria-label="Roles">
        <SectionHead title="Roles" />
        <CvList items={experience} />
      </section>

      <section className="section" aria-label="Skills">
        <SectionHead title="Skills" />
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.group} style={{ display: "contents" }}>
              <dt>{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section" aria-label="Education">
        <SectionHead title="Education" />
        <CvList items={education} />
      </section>

      <section className="section" aria-label="Achievements">
        <SectionHead title="Achievements" />
        <AchievementList items={achievements} />
      </section>
    </>
  );
}
