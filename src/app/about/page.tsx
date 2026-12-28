import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about Eshan Bhimani — CS student at Georgia Tech, builder, and aspiring entrepreneur.",
};

export default function AboutPage() {
  return (
    <article className="pt-16 sm:pt-24">
      <h1 className="display text-4xl sm:text-5xl">A bit about me</h1>

      <div className="mt-10 space-y-5">
        <p>
          I&apos;m a junior CS major at Georgia Tech, with threads in
          Intelligence and Systems &amp; Architecture, and I anticipate
          graduating in May 2028.
        </p>
        <p>
          This summer, I&apos;ll be interning as a software engineer on the
          Missionforce team at Salesforce in
          San Francisco. I&apos;m still looking for Spring 2027 internships.
        </p>
        <p>
          I love building things that solve daily inconveniences — products that
          people actually want to use. Whether it&apos;s a tool that saves
          someone five minutes a day or a platform that fundamentally changes
          how people interact with a system, I&apos;m drawn to practical,
          impactful work.
        </p>
        <p>
          Long term, I want to start a software company in biotech or defense tech.
        </p>
      </div>

      <p className="mt-12">
        <Link href="/" className="prose-link">
          ← Back home
        </Link>
      </p>
    </article>
  );
}
