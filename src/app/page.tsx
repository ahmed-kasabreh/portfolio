
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ahmed Adnan Al Kasabreh | Software Engineering",
  description:
    "Software engineering portfolio of Ahmed Adnan Al Kasabreh, a final-year student at Al Ain University, UAE.",
};

const focusAreas = [
  "Full-Stack Development",
  "Algorithms & Problem Solving",
  "Software Testing",
  "Artificial Intelligence",
  "Database Systems",
  "Software Architecture",
];

const projects = [  {
    name: "QueueLab",
    category: "PERSONAL PROJECT / OPERATIONS RESEARCH",
    description:
      "An interactive queue simulation and staffing optimization platform combining discrete-event simulation, M/M/c mathematical models, performance visualization and CSV reporting.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "Queueing Theory",
      "Algorithm Design",
    ],
    link: "https://github.com/ahmed-kasabreh/queuelab",
    liveDemo: "https://queuelab-six.vercel.app/",
    status: "Live in Production",
  },
  {
    name: "ProofTwin",
    category: "UNIVERSITY CAPSTONE / TEAM PROJECT",
    description:
      "A software verification platform designed to detect regressions caused by code changes using behavioral models, change-impact analysis and automated testing.",
    technologies: [
      "Behavioral Modeling",
      "Software Verification",
      "Automated Testing",
    ],
    link: "",
    status: "Academic Project",
  },
  {
    name: "Developer Portfolio",
    category: "PERSONAL PROJECT",
    description:
      "A responsive software engineering portfolio built with Next.js, TypeScript and Tailwind CSS, deployed using GitHub and Vercel.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Git",
    ],
    link: "https://github.com/ahmed-kasabreh/portfolio",
    status: "In Development",
  },
];

const primaryButton =
  "inline-flex items-center justify-center rounded-lg bg-teal-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-teal-200";

const secondaryButton =
  "inline-flex items-center justify-center rounded-lg border border-slate-700 px-6 py-3 font-semibold transition hover:border-teal-300";

export default function Home() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[#090e18] text-slate-100 selection:bg-teal-300 selection:text-slate-950"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-teal-300 focus:p-4 focus:text-slate-950"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#090e18]/95 backdrop-blur-md">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5"
        >
          <a
            href="#top"
            aria-label="Portfolio home"
            className="text-2xl font-black tracking-tighter text-teal-300"
          >
            AK.
          </a>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300 sm:gap-8">
            <a href="#about" className="hover:text-teal-300">
              About
            </a>
            <a href="#projects" className="hover:text-teal-300">
              Projects
            </a>
            <a href="/cv.html" className="hover:text-teal-300">
              CV
            </a>
            <a href="#contact" className="hover:text-teal-300">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-6xl px-6"
      >
        {/* HERO */}
        <section className="py-20 sm:py-28">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/5 px-4 py-2 text-sm text-teal-300">
            <span className="h-2 w-2 shrink-0 rounded-full bg-teal-400" />
            Seeking a role in software engineering
          </div>

          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-slate-400">
            Software Engineering / Abu Dhabi, UAE
          </p>

          <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Building software that solves{" "}
            <span className="text-teal-300">
              real problems.
            </span>
          </h1>

          <h2 className="mt-8 text-2xl font-semibold sm:text-3xl">
            Ahmed Adnan Al Kasabreh
          </h2>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-400">
            Final-year Software Engineering student at
            Al Ain University. Interested in building
            reliable, practical and well-tested software
            applications.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className={primaryButton}>
              Explore Projects
            </a>

            <a
              href="https://github.com/ahmed-kasabreh"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              GitHub Profile
            </a>

            <a
              href="/cv.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-teal-400/50 px-6 py-3 font-semibold text-teal-300 transition hover:bg-teal-400/10"
            >
              View CV
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="scroll-mt-28 border-t border-slate-800 py-16"
        >
          <p className="mb-3 text-sm font-semibold tracking-widest text-teal-300">
            01 / ABOUT ME
          </p>

          <h2 className="mb-8 text-3xl font-bold">
            Education & Engineering Focus
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
              <p className="text-sm text-teal-300">
                EDUCATION
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Al Ain University
              </h3>

              <p className="mt-2 text-slate-300">
                Software Engineering
              </p>

              <p className="mt-4 text-sm text-slate-400">
                Final semester
              </p>

              <p className="mt-1 text-sm text-slate-400">
                United Arab Emirates
              </p>
            </article>

            <article className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
              <p className="text-sm text-teal-300">
                AREAS OF FOCUS
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Build. Test. Deploy.
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-md border border-slate-700 bg-slate-800/50 px-3 py-2 text-xs text-slate-300"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Learning through practical engineering
                projects.
              </p>
            </article>
          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="scroll-mt-28 border-t border-slate-800 py-16"
        >
          <p className="mb-3 text-sm font-semibold tracking-widest text-teal-300">
            02 / SELECTED WORK
          </p>

          <h2 className="mb-4 text-3xl font-bold">
            Engineering Projects
          </h2>

          <p className="mb-8 max-w-2xl text-slate-400">
            A growing collection of academic and personal
            software engineering projects.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.name}
                className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-7 transition hover:-translate-y-1 hover:border-teal-400/40"
              >
                <p className="text-xs font-semibold tracking-wider text-teal-300">
                  {project.category}
                </p>

                <h3 className="mt-4 text-3xl font-bold">
                  {project.name}
                </h3>

                <p className="mt-4 leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-slate-800 px-3 py-2 text-xs text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <p className="text-sm text-slate-400">
                    {project.status}
                  </p>
{project.liveDemo && (
  <a
    href={project.liveDemo}
    target="_blank"
    rel="noopener noreferrer"
    className="mr-4 mt-3 inline-block font-semibold text-teal-300 hover:underline"
  >
    Live Demo →
  </a>
)}
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block font-semibold text-teal-300 hover:underline"
                    >
                      View Source Code →
                    </a>
                  ) : (
                    <p className="mt-3 text-sm text-slate-400">
                      Public demo not yet available.
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CV */}
        <section
          id="cv"
          className="scroll-mt-28 border-t border-slate-800 py-16"
        >
          <p className="mb-3 text-sm font-semibold tracking-widest text-teal-300">
            03 / CURRICULUM VITAE
          </p>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7 sm:p-10">
            <h2 className="text-3xl font-bold">
              Curriculum Vitae
            </h2>

            <p className="mt-4 max-w-2xl leading-relaxed text-slate-400">
              Explore my education, technical experience
              and software engineering projects in a
              single-page CV.
            </p>

            <a
              href="/cv.html"
              target="_blank"
              rel="noopener noreferrer"
              className={`${primaryButton} mt-6`}
            >
              View CV / Save as PDF
            </a>

            <p className="mt-4 text-sm text-slate-400">
              Working draft — updated as portfolio
              projects are completed.
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="scroll-mt-28 border-t border-slate-800 py-16"
        >
          <div className="rounded-2xl border border-teal-400/20 bg-teal-400/5 p-8 sm:p-12">
            <p className="mb-3 text-sm font-semibold tracking-widest text-teal-300">
              04 / CONTACT
            </p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              Let&apos;s build something meaningful.
            </h2>

            <p className="mt-4 max-w-xl leading-relaxed text-slate-400">
              Currently seeking a role in software
              engineering and opportunities to contribute
              to real-world software projects.
            </p>

            <a
              href="mailto:ahmedkasabreh20@gmail.com"
              className="mt-8 inline-block max-w-full break-all rounded-lg bg-teal-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-teal-200"
            >
              ahmedkasabreh20@gmail.com
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-slate-400">
          <p>Ahmed Adnan Al Kasabreh</p>

          <p>Built with Next.js & TypeScript.</p>

          <a href="#top" className="hover:text-teal-300">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
