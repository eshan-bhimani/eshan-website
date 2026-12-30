import Link from "next/link";
import Image from "next/image";
import YellowJacket from "@/components/YellowJacket";
import {
  EXPERIENCE,
  FEATURED_PROJECTS,
  SOCIAL_LINKS,
  EDUCATION,
} from "@/lib/constants";

export default function Home() {
  const featured = FEATURED_PROJECTS
    .filter((project) => project.homepageOrder !== undefined)
    .sort((a, b) => a.homepageOrder! - b.homepageOrder!);

  return (
    <article className="pt-16 sm:pt-24">
      {/* ── Masthead ── */}
      <header className="flex items-start justify-between gap-8">
        <div>
          <h1 className="display text-5xl sm:text-6xl">Eshan Bhimani</h1>
          <p className="mt-3 text-ink-soft">
            Building at the intersection of AI, systems, and software.
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            <a href="mailto:ebhimani3@gatech.edu" className="prose-link">
              ebhimani3@gatech.edu
            </a>
          </p>
        </div>
        <Image
          src="/profile.jpg"
          alt="Eshan Bhimani"
          width={104}
          height={104}
          priority
          className="hidden h-26 w-26 shrink-0 rounded-full object-cover object-top sm:block"
        />
      </header>

      {/* ── Intro ── */}
      <section className="mt-12 space-y-5">
        <p>
          I&apos;m a third-year Computer Science student at{" "}
          <span className="font-medium">Georgia Tech</span>, graduating May
          2028. I&apos;m a Presidential Scholar and Zell Miller Scholar, with
          threads in Systems &amp; Architecture and Artificial Intelligence.
        </p>
        <p>
          This summer, I&apos;ll be interning as a software engineer on the
          Missionforce team at <span className="font-medium">Salesforce</span>{" "}in
          San Francisco. I&apos;m still looking for Spring 2027 internships.
        </p>
        <p>
          My interests include AI, software, startups, health &amp; wellness,
          fashion, tennis, poker, and content creation. Long term, I want to
          start a software company in biotech or defense tech.
        </p>
      </section>

      {/* ── Education ── */}
      <Section id="education" title="Education">
        <div className="relative">
          <span className="absolute right-full top-0 mr-4 hidden h-12 w-12 min-[50rem]:block">
            <YellowJacket size={48} />
          </span>
          <p className="display text-2xl">{EDUCATION.school}</p>
          <p className="mt-1 text-ink-soft">
            {EDUCATION.degree} · GPA {EDUCATION.gpa} · {EDUCATION.grad}
          </p>
        </div>
        <p className="mt-4 text-ink-soft">Threads: {EDUCATION.threads}</p>
      </Section>

      {/* ── Experience ── */}
      <Section id="experience" title="Experience">
        <ul className="space-y-8">
          {EXPERIENCE.map((exp) => (
            <li key={exp.company} className="relative">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="display flex items-center gap-2 text-2xl">
                  {exp.logo && (
                    <span className="brand-plate h-12 w-12 shrink-0 overflow-hidden min-[50rem]:absolute min-[50rem]:right-full min-[50rem]:top-0 min-[50rem]:mr-4">
                      <Image
                        src={exp.logo}
                        alt=""
                        width={48}
                        height={48}
                        className="h-full w-full object-contain"
                      />
                    </span>
                  )}
                  {exp.website ? (
                    <a
                      href={exp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {exp.company}
                    </a>
                  ) : (
                    exp.company
                  )}
                </h3>
                <span className="text-sm text-ink-muted">{exp.period}</span>
              </div>
              <p className="mt-0.5 text-ink-soft">
                {exp.role} · {exp.location}{exp.team && <> · {exp.team} team</>}
              </p>
              {exp.homepageDescription && <p className="mt-3">{exp.homepageDescription}</p>}
              {exp.link && (
                <p className="mt-2 text-sm">
                  <a href={exp.link.href} className="prose-link">
                    {exp.link.label} →
                  </a>
                </p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Projects ── */}
      <Section id="projects" title="Selected work">
        <ul className="space-y-7">
          {featured.map((project) => (
            <li key={project.title}>
              <h3 className="display text-2xl">
                <Link href={`/projects/${project.slug}`} className="hover:underline">
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1 text-ink-soft">{project.description}</p>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="prose-link"
                  >
                    Live site
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="prose-link"
                  >
                    Interactive demo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="prose-link"
                  >
                    Source
                  </a>
                )}
                <span className="text-ink-muted">{project.tags.join(" · ")}</span>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link href="/projects" className="prose-link">
            All Projects, more details
          </Link>
        </p>
      </Section>

      {/* ── Contact ── */}
      <Section id="contact" title="Get in touch">
        <p>
          I&apos;m always open to interesting conversations, opportunities, and
          collaborations. Email me at{" "}
          <a href={SOCIAL_LINKS.email} className="prose-link">
            bhimanieshan@gmail.com
          </a>
          , or find me on{" "}
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            GitHub
          </a>
          ,{" "}
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            LinkedIn
          </a>
          , and{" "}
          <a
            href={SOCIAL_LINKS.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            X
          </a>
          .
        </p>
        <p className="mt-4">
          Based in Atlanta, GA and San Francisco, CA.{" "}
          <a href="/resume.pdf" className="prose-link">
            Download my resume (PDF)
          </a>
          .
        </p>
      </Section>

      {/* ── Muted closing note ── */}
      <hr className="mt-16" />
      <section className="mt-8 text-ink-muted">
        <p>– Outside of work</p>
        <p className="mt-1">
          Tennis (2021 state champion), weightlifting, running, basketball,
          pickleball, poker, and investing.
        </p>
      </section>
    </article>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-16 scroll-mt-16 sm:mt-20">
      <h2 className="display mb-6 text-3xl">{title}</h2>
      {children}
    </section>
  );
}
