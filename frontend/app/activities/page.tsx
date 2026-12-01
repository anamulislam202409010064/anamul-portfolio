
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

const activities = [
  {
    number: "01",
    category: "International Volunteering",
    title: "International Volunteer",
    period: "Various Programs",
    description:
      "Participated as an international volunteer in various international programs and initiatives. These experiences provided opportunities to engage with people from different backgrounds, learn through collaboration, and contribute to community-focused activities.",
    highlights: [
      "Participated in international programs and initiatives",
      "Engaged with people from different cultural backgrounds",
      "Learned through teamwork and cross-cultural collaboration",
    ],
  },
  {
    number: "02",
    category: "Model United Nations",
    title: "Logistics Team Member",
    period: "2021",
    description:
      "Served on the Logistics Team of the UIU Model United Nations Club, gaining experience in teamwork, event support, coordination, and organizational activities.",
    highlights: [
      "Contributed to logistics-related activities",
      "Supported teamwork and event coordination",
      "Gained exposure to organizational responsibilities",
    ],
  },
  {
    number: "03",
    category: "Scholarship Recognition",
    title: "Study in India Scholarship",
    period: "2023",
    description:
      "Received the Study in India scholarship in 2023, an important milestone in my academic journey and an opportunity connected to international education.",
    highlights: [
      "Received scholarship recognition in 2023",
      "Strengthened interest in international education",
      "Gained motivation to explore global academic opportunities",
    ],
  },
  {
    number: "04",
    category: "Cybersecurity Certification",
    title: "Cisco Academy Cybersecurity Certificate",
    period: "2022",
    description:
      "Completed a cybersecurity certificate through Cisco Academy, developing foundational knowledge and awareness of cybersecurity concepts.",
    highlights: [
      "Completed a cybersecurity learning program",
      "Developed foundational cybersecurity knowledge",
      "Expanded understanding of digital security",
    ],
  },
];

export default function ActivitiesPage() {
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
                  item.href === "/activities"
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
                    item.href === "/activities"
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
            Beyond the Classroom
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Activities & Involvement
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#a5a5b0] sm:text-lg">
            Experiences, initiatives, and learning opportunities that
            have shaped my journey beyond academics. From international
            volunteering to leadership, education, and technology.
          </p>

          <div className="mt-7 flex items-center justify-center gap-3 text-sm text-[#858591]">
            <span>Community</span>
            <span className="text-violet-400">•</span>
            <span>Learning</span>
            <span className="text-violet-400">•</span>
            <span>Global Engagement</span>
          </div>

        </div>
      </section>

      {/* ACTIVITIES SECTION */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-5xl">

          <div className="mb-10 flex items-center justify-between border-b border-white/[0.08] pb-5">
            <h2 className="text-xl font-semibold text-white sm:text-2xl">
              Activities & Recognition
            </h2>

            <span className="text-sm text-[#858591]">
              04 Highlights
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {activities.map((activity) => (
              <article
                key={activity.number}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151519] p-6 shadow-[0_8px_28px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#19191f] sm:p-8"
              >

                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-500/[0.06] blur-3xl transition group-hover:bg-violet-500/[0.12]" />

                <div className="relative">

                  <div className="flex items-center justify-between gap-3">

                    <span className="rounded-full border border-violet-400/20 bg-violet-500/[0.08] px-3 py-2 text-xs font-medium text-violet-300">
                      {activity.category}
                    </span>

                    <span className="text-xs font-semibold tracking-widest text-[#858591]">
                      {activity.number}
                    </span>

                  </div>

                  <h3 className="mt-7 text-xl font-semibold leading-snug text-white transition group-hover:text-violet-200 sm:text-2xl">
                    {activity.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-violet-300">
                    {activity.period}
                  </p>

                  <p className="mt-5 text-sm leading-8 text-[#a5a5b0]">
                    {activity.description}
                  </p>

                  <div className="mt-7 border-t border-white/[0.08] pt-6">

                    <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777783]">
                      Highlights
                    </h4>

                    <ul className="mt-4 space-y-3">
                      {activity.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm leading-7 text-[#c0c0ca]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                  </div>

                </div>

              </article>
            ))}

          </div>

          {/* Closing Note */}
          <div className="mt-10 rounded-2xl border border-violet-400/15 bg-violet-500/[0.05] p-6 text-center sm:p-8">

            <h3 className="text-lg font-semibold text-white">
              Learning Beyond Boundaries
            </h3>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#a5a5b0]">
              I believe meaningful growth happens through experiences,
              collaboration, and engagement with the wider world.
              Every activity has contributed to the person I am becoming.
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
