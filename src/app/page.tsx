import type { Metadata } from "next";
import HomeExperience from "@/components/HomeExperience";
import { aboveSEO } from "@/data/seo";

export const metadata: Metadata = {
  title: "Parth Patil — Developer | Gamer",
  description:
    "Portfolio of Parth Patil, a developer and gamer from Nagpur, India. I build full-stack web and mobile apps with TypeScript, React, Node.js and Express.",
};

export default function HomePage() {
  return (
    <>
      <HomeExperience />
      <section className="sr-only" aria-label="About Parth Patil">
        <h2>{aboveSEO.heading}</h2>
        {aboveSEO.sections.map((s) => (
          <div key={s.title}>
            <h3>{s.title}</h3>
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        ))}
      </section>
    </>
  );
}
