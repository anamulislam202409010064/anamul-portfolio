
import Link from "next/link";
import LiveDateTime from "../components/LiveDateTime";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About Me", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Activities", href: "/activities" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
];

const projects = [
  {
    number: "01",
    category: "Academic Project",
    year: "2023",
    title: "Optimizing Software Performance Using Machine Learning",
    description:
      "An academic project exploring how machine learning can help investigate and optimize software performance. The project involved working with predictive models, Python, TensorFlow, and optimization techniques to understand software performance.",
    technologies: ["Python", "TensorFlow", "Machine Learning"],
    focus: "Machine Learning & Software Optimization",
  },
  {
    number: "02",
    category: "Academic Project",
    year: "Bachelor's Degree",
    title: "Hotel Management & Booking System",
    description:
      "A bachelor-level software engineering project focused on developing a hotel management and booking system. The project explores structured database management and role-based workflows for administrators, staff, and managers.",
    technologies: [
      "Software Engineering",
      "Web Application",
      "Database",
    ],
    focus: "Web Development & Database Management",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050507] text-[#f2f2f4]">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#09090c]/95 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">

          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-white"
          >
            Anamul Islam
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm transition hover:text-violet-300 ${
                  item.href === "/projects"
                    ? "font-semibold text-violet-300"
                    : "text-[#b7b7c0]"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Navigation */}
          <details className="relative lg:hidden">
            <summary
              aria-label="Open navigation menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/10 text-2xl text-white [&::-webkit-details-marker]:hidden"
            >
              <span aria-hidden="true">☰</span>
            </summary>

            <div className="absolute right-0 top-full mt-3 w-64 rounded-xl border border-white/10 bg-[#17171c] p-3 shadow-2xl">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block rounded-lg px-4 py-3 text-sm transition hover:bg-white/[0.07] hover:text-violet-300 ${
                    item.href === "/projects"
                      ? "font-semibold text-violet-300"
                      : "text-[#d0d0d7]"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </details>

        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden px-5 pb-12 pt-20 sm:px-8 sm:pt-28">

        {/* Starry Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              radial-gradient(1px 1px at 8% 18%, rgba(255,255,255,.8) 50%, transparent 100%),
              radial-gradient(1px 1px at 18% 72%, rgba(255,255,255,.65) 50%, transparent 100%),
              radial-gradient(2px 2px at 32% 38%, rgba(196,181,253,.75) 50%, transparent 100%),
              radial-gradient(1px 1px at 48% 12%, rgba(255,255,255,.7) 50%, transparent 100%),
              radial-gradient(1px 1px at 67% 28%, rgba(255,255,255,.8) 50%, transparent 100%),
              radial-gradient(2px 2px at 82% 58%, rgba(167,139,250,.7) 50%, transparent 100%),
              radial-gradient(1px 1px at 92% 16%, rgba(255,255,255,.7) 50%, transparent 100%)
            `,
            backgroundSize: "100% 520px",
          }}
        />

        {/* Purple Glow */}
        <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-700/10 blur-[110px]" />

        <div className="mx-auto max-w-4xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-300">
            My Work & Exploration
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            My Projects
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#a5a5b0] sm:text-lg">
            A collection of academic projects and practical explorations
            that reflect my learning journey in Software Engineering,
            technology, and problem-solving.
          </p>

          <div className="mt-7 flex items-center justify-center gap-3 text-sm text-[#858591]">
            <span>Academic Work</span>
            <span className="text-violet-400">•</span>
            <span>Software Engineering</span>
          </div>

        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-5xl">

          <div className="mb-10 flex items-center justify-between border-b border-white/[0.08] pb-5">
            <h2 className="text-xl font-semibold text-white sm:text-2xl">
              Selected Projects
            </h2>

            <span className="text-sm text-[#858591]">
              02 Projects
            </span>
          </div>

          <div className="grid gap-6">

            {projects.map((project) => (
              <article
                key={project.number}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151519] p-6 shadow-[0_8px_28px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#19191f] sm:p-9"
              >

                {/* Decorative Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet-500/[0.06] blur-3xl transition group-hover:bg-violet-500/[0.12]" />

                <div className="relative">

                  {/* Project Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <span className="rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-4 py-2 text-xs font-medium tracking-wide text-violet-300">
                      {project.category}
                    </span>

                    <span className="text-sm text-[#858591]">
                      {project.year}
                    </span>

                  </div>

                  {/* Project Number */}
                  <p className="mt-8 text-sm font-semibold tracking-[0.25em] text-violet-400">
                    PROJECT {project.number}
                  </p>

                  {/* Project Title */}
                  <h3 className="mt-4 max-w-3xl text-2xl font-semibold leading-snug text-white transition group-hover:text-violet-200 sm:text-3xl">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-5 max-w-3xl text-sm leading-8 text-[#a5a5b0] sm:text-base">
                    {project.description}
                  </p>

                  {/* Project Focus */}
                  <div className="mt-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777783]">
                      Project Focus
                    </p>

                    <p className="mt-2 text-sm text-[#d0d0d8]">
                      {project.focus}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="mt-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777783]">
                      Technologies & Areas
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2.5">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg border border-white/[0.08] bg-[#222229] px-3 py-2 text-sm text-[#d0d0d8] transition hover:border-violet-400/30 hover:text-violet-200"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

              </article>
            ))}

          </div>

          {/* Closing Note */}
          <div className="mt-10 rounded-2xl border border-violet-400/15 bg-violet-500/[0.05] p-6 text-center sm:p-8">

            <h3 className="text-lg font-semibold text-white">
              Every Project Is a Learning Experience
            </h3>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#a5a5b0]">
              Each project helps me strengthen my technical foundation,
              explore new ideas, and develop a better understanding of
              real-world software engineering challenges.
            </p>

          </div>

          {/* Back Home */}
          <div className="mt-12 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-[#d0d0d8] transition hover:border-violet-400/40 hover:text-violet-300"
            >
              <span aria-hidden="true">←</span>
              Back to Home
            </Link>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#08080b] px-5 py-9 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center">

          <p className="text-sm text-[#858591]">
            © 2026 Anamul Islam. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-7 text-xl text-[#a6a6b0]">

            <a
              href="https://www.linkedin.com/in/islam-anamul/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-white"
            >
              in
            </a>

            <a
              href="https://github.com/anamulislam202409010064"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition hover:text-white"
            >
              ◉
            </a>

            <a
              href="mailto:contact.islamanamul@gmail.com"
              aria-label="Email"
              className="transition hover:text-white"
            >
              ✉
            </a>

          </div>

          {/* Live Date and Time */}
          <div className="flex flex-col items-center gap-1 text-sm text-[#b5b5bf]">
            <LiveDateTime />

            <p className="text-xs uppercase tracking-wider text-[#777783]">
              Kuala Lumpur, Malaysia
            </p>
          </div>

          <p className="text-xs text-[#777783]">
            Made with care by Anamul.
          </p>

          <p className="text-sm font-semibold tracking-wide text-violet-300">
            Anamulfied.
          </p>

        </div>
      </footer>

    </main>
  );
}
