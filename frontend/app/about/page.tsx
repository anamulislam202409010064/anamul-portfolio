
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Learn about Anamul Islam, a Bangladeshi Software Engineering student, former youth leader, and international volunteer based in Kuala Lumpur, Malaysia. Discover his biography, values, leadership journey, and Anamulfied.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Anamul Islam | Biography & Journey",
    description:
      "Discover Anamul Islam's story, values, leadership experiences, international volunteering, and journey beyond the CV.",
    url: "/about",
    type: "profile",
  },
};

const navigation = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Experience", href: "/#experience" },
  { name: "Activities", href: "/#activities" },
  { name: "Contact", href: "/#contact" },
];

const careItems = [
  {
    number: "01",
    title: "Ethical Technology",
    description:
      "Using technology responsibly and building solutions that create meaningful, positive change.",
    symbol: "⌘",
    color: "from-blue-500/20 to-cyan-500/10",
    accent: "text-cyan-300",
  },
  {
    number: "02",
    title: "Youth Empowerment",
    description:
      "Encouraging young people to develop their potential, share ideas, and become future leaders.",
    symbol: "✦",
    color: "from-violet-500/20 to-fuchsia-500/10",
    accent: "text-violet-300",
  },
  {
    number: "03",
    title: "Human Dignity & Equality",
    description:
      "Believing in fairness, respect, equal opportunities, and the fundamental dignity of every person.",
    symbol: "♡",
    color: "from-rose-500/20 to-orange-500/10",
    accent: "text-rose-300",
  },
  {
    number: "04",
    title: "Cross-Cultural Collaboration",
    description:
      "Connecting people from different backgrounds through understanding, communication, and shared goals.",
    symbol: "◎",
    color: "from-emerald-500/20 to-teal-500/10",
    accent: "text-emerald-300",
  },
  {
    number: "05",
    title: "Community Development",
    description:
      "Contributing to initiatives that support communities and create opportunities for others.",
    symbol: "↗",
    color: "from-amber-500/20 to-yellow-500/10",
    accent: "text-amber-300",
  },
];

const aiPerspectives = [
  {
    name: "ChatGPT",
    role: "The Strategic Thinker",
    description:
      "Thinks strategically, carefully weighing long-term consequences before taking action.",
    color: "border-emerald-400/20",
    accent: "text-emerald-300",
    symbol: "◈",
  },
  {
    name: "Google Gemini",
    role: "The Values-Driven Individual",
    description:
      "Strives to uphold truth, fairness, respect, and accountability in every action.",
    color: "border-blue-400/20",
    accent: "text-blue-300",
    symbol: "✧",
  },
  {
    name: "DeepSeek",
    role: "The Global-Minded Changemaker",
    description:
      "Shows ambition to build global influence while creating meaningful impact and serving communities effectively.",
    color: "border-cyan-400/20",
    accent: "text-cyan-300",
    symbol: "⌘",
  },
  {
    name: "Claude AI",
    role: "The Warm and Empathetic Personality",
    description:
      "May initially appear intense or unapproachable, but is actually welcoming, understanding, and empathetic.",
    color: "border-orange-400/20",
    accent: "text-orange-300",
    symbol: "❋",
  },
];

const biography = [
  <>
    I am <strong className="text-white">Anamul Islam</strong>, a Bangladeshi
    Software Engineering student, youth leader, and community-driven innovator
    based in Kuala Lumpur, Malaysia.
  </>,
  <>
    My journey brings together technology, student leadership, international
    experiences, and social impact. I am passionate about ethical innovation,
    youth empowerment, cross-cultural engagement, and creating opportunities
    for meaningful representation.
  </>,
  <>
    I previously served as the{" "}
    <strong className="text-cyan-300">
      Vice President of the Bangladesh Youth Alliance Malaysia (BYAM), City
      University Malaysia Chapter.
    </strong>{" "}
    During this leadership journey, I contributed to initiatives focused on
    student representation, student welfare, institutional dialogue, and
    intercultural collaboration.
  </>,
  <>
    Beyond university leadership, I have participated in various international
    programs and initiatives as an{" "}
    <strong className="text-violet-300">international volunteer.</strong>{" "}
    These experiences have broadened my global perspective and strengthened my
    commitment to social impact, human dignity, equality, and cross-cultural
    collaboration.
  </>,
  <>
    I believe leadership is about empowering others, technology is a tool for
    positive change, and meaningful progress begins when people from different
    backgrounds come together with a shared purpose.
  </>,
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b16] text-white selection:bg-cyan-400/30 selection:text-cyan-100">
      {/* NAVIGATION */}
      
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080b16]/90 backdrop-blur-2xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
        >
          <a
            href="/"
            className="shrink-0 text-2xl font-black tracking-tight"
          >
            Anamul<span className="text-cyan-400">.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 text-sm text-gray-400 xl:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                aria-current={item.name === "About" ? "page" : undefined}
                className={`whitespace-nowrap transition duration-300 hover:text-cyan-300 ${
                  item.name === "About"
                    ? "font-semibold text-cyan-300"
                    : ""
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Desktop Contact */}
          <a
            href="/#contact"
            className="hidden rounded-full border border-cyan-400/40 bg-cyan-400/[0.06] px-5 py-2.5 text-sm font-semibold text-cyan-300 transition duration-300 hover:bg-cyan-400 hover:text-slate-950 sm:inline-flex"
          >
            Let's Talk ↗
          </a>

          {/* Mobile Menu */}
          <div className="relative xl:hidden">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-cyan-400/40 px-4 py-2.5 text-sm font-semibold text-cyan-300 [&::-webkit-details-marker]:hidden">
                Menu
                <span className="transition-transform group-open:rotate-180">
                  ↓
                </span>
              </summary>

              <div className="absolute right-0 top-full mt-3 w-64 rounded-2xl border border-white/10 bg-[#101729] p-3 shadow-2xl">
                <div className="flex flex-col gap-1">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      aria-current={item.name === "About" ? "page" : undefined}
                      className={`rounded-xl px-4 py-3 text-sm transition hover:bg-cyan-400/10 hover:text-cyan-300 ${
                        item.name === "About"
                          ? "font-bold text-cyan-300"
                          : "text-gray-300"
                      }`}
                    >
                      {item.name}
                    </a>
                  ))}

                  <a
                    href="/#contact"
                    className="mt-2 rounded-xl bg-cyan-400 px-4 py-3 text-center text-sm font-bold text-slate-950"
                  >
                    Let's Talk ↗
                  </a>
                </div>
              </div>
            </details>
          </div>
        </nav>
      </header>


      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-white/[0.06] bg-[#0a1020] px-6 py-28 sm:py-36">
        <div className="pointer-events-none absolute -right-32 -top-20 -z-10 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.10] blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-violet-600/[0.12] blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">
              Get to know me
            </span>
          </div>

          <h1 className="mt-8 max-w-5xl text-5xl font-black leading-[1.12] tracking-tight sm:text-7xl lg:text-8xl">
            More Than a
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent">
              CV.
            </span>
          </h1>

          <div className="mt-8 flex max-w-3xl flex-col gap-6 sm:flex-row sm:items-start">
            <div className="h-1 w-16 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 sm:mt-4" />

            <p className="text-base leading-8 text-gray-400 sm:text-lg">
              My story is not defined by qualifications alone. It is shaped by
              learning, leadership, experiences, values, and the people I meet
              along the way.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {["Software Engineering", "Youth Leadership", "Global Experiences"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-gray-300"
                >
                  {item}
                </span>
              )
            )}
          </div>

          <div className="mt-20 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            <span className="h-px w-10 bg-cyan-400/60" />
            A little about my journey
          </div>
        </div>
      </section>

      {/* SECTION 01 - BIOGRAPHY */}
      <section className="px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:h-fit">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-300">
                01 / My Biography
              </p>

              <h2 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">
                Technology,
                <br />
                leadership &
                <br />
                <span className="text-gray-500">a wider perspective.</span>
              </h2>

              <div className="mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />

              <p className="mt-8 max-w-sm text-sm leading-7 text-gray-500">
                A journey shaped by curiosity, meaningful experiences, and a
                desire to contribute beyond myself.
              </p>

              <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                <p className="text-xs uppercase tracking-widest text-gray-500">
                  Currently based in
                </p>
                <p className="mt-2 text-lg font-bold text-white">
                  Kuala Lumpur, Malaysia
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Originally from Bangladesh
                </p>
              </div>
            </div>

            <div className="relative border-l border-white/10 pl-7 sm:pl-10">
              <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.7)]" />

              <div className="space-y-8">
                {biography.map((paragraph, index) => (
                  <div key={index} className="group relative">
                    <span className="absolute -left-[35px] top-2 h-2 w-2 rounded-full border border-cyan-400/40 bg-[#080b16] transition group-hover:bg-cyan-400 sm:-left-[43px]" />

                    <p className="text-base leading-8 text-gray-400 sm:text-[17px]">
                      {paragraph}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12 rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-cyan-400/[0.08] to-violet-500/[0.04] p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                  My Philosophy
                </p>
                <p className="mt-4 text-xl font-semibold leading-9 text-white sm:text-2xl">
                  "Learn continuously. Lead with purpose. Create impact that
                  matters."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 - WHAT I CARE ABOUT */}
      <section className="border-y border-white/[0.06] bg-[#0b1020] px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
                02 / What I Care About
              </p>

              <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                Values that guide
                <br />
                <span className="text-gray-500">my journey.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-500">
              The principles behind my decisions, the work I pursue, and the
              kind of positive change I hope to contribute to.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {careItems.map((item) => (
              <div
                key={item.number}
                className={`group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br ${item.color} p-7 transition duration-500 hover:-translate-y-2 hover:border-white/20 hover:shadow-2xl hover:shadow-cyan-950/20`}
              >
                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/[0.025] blur-2xl transition duration-500 group-hover:scale-150" />

                <div className="relative flex items-center justify-between">
                  <span
                    className={`text-4xl ${item.accent} transition duration-300 group-hover:scale-110`}
                  >
                    {item.symbol}
                  </span>
                  <span className="font-mono text-sm tracking-widest text-gray-500">
                    / {item.number}
                  </span>
                </div>

                <div className="relative mt-12">
                  <div className="mb-4 h-px w-10 bg-white/30 transition-all duration-300 group-hover:w-20 group-hover:bg-cyan-300" />

                  <h3 className="text-xl font-bold leading-snug text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03 - AI PERSPECTIVES */}
      <section className="px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-300">
              03 / What AI Says About Me
            </p>

            <h2 className="mt-5 text-4xl font-black sm:text-5xl">
              A different
              <br />
              <span className="text-gray-500">perspective.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-400">
              Different AI perspectives, reflecting the personality and
              qualities described in my profile. Four interpretations, each
              highlighting a different side of my journey.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {aiPerspectives.map((ai, index) => (
              <div
                key={ai.name}
                className={`group relative overflow-hidden rounded-3xl border ${ai.color} bg-white/[0.025] p-7 transition duration-500 hover:-translate-y-1 hover:bg-white/[0.05] sm:p-9`}
              >
                <div className="absolute right-6 top-5 font-mono text-xs text-gray-600">
                  0{index + 1}
                </div>

                <div className="flex items-center gap-5">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-3xl ${ai.accent}`}
                  >
                    {ai.symbol}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {ai.name}
                    </h3>
                    <p className={`mt-1 text-sm font-medium ${ai.accent}`}>
                      {ai.role}
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-l-2 border-white/10 pl-5">
                  <p className="text-base leading-8 text-gray-300">
                    "{ai.description}"
                  </p>
                </div>

                <div className="mt-7 h-px w-full bg-gradient-to-r from-white/10 to-transparent" />
                <p className="mt-4 text-xs uppercase tracking-widest text-gray-600">
                  An AI perspective
                </p>
              </div>
            ))}
          </div>

          <p className="mt-7 max-w-3xl text-xs leading-6 text-gray-500">
            Note: These are illustrative AI-generated perspectives based on
            descriptions provided for this portfolio. They are not independent
            personality assessments.
          </p>
        </div>
      </section>

      {/* SECTION 04 - ANAMULFIED */}
      <section className="border-t border-white/[0.06] bg-[#0b1020] px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-[#10263a] via-[#11172b] to-[#211735] p-8 sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-400/[0.10] blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-violet-500/[0.12] blur-[100px]" />

            <div className="pointer-events-none absolute right-10 top-10 hidden select-none text-[170px] font-black leading-none text-white/[0.025] lg:block">
              A.
            </div>

            <div className="relative max-w-4xl">
              <div className="inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                  04 / Beyond My CV
                </span>
              </div>

              <h2 className="mt-9 text-5xl font-black tracking-tight sm:text-7xl">
                Anamul
                <span className="text-cyan-300">fied.</span>
              </h2>

              <p className="mt-5 text-lg font-medium tracking-wide text-violet-200 sm:text-xl">
                Real Experiences. Honest Lessons. Your Next Step.
              </p>

              <div className="mt-9 h-px w-full bg-gradient-to-r from-cyan-300/40 via-violet-300/20 to-transparent" />

              <div className="mt-9 space-y-6 text-base leading-8 text-gray-300 sm:text-[17px]">
                <p>
                  The certificates, projects, and achievements tell only part
                  of my story.{" "}
                  <strong className="text-white">Anamulfied</strong> represents
                  who I am beyond the CV.
                </p>

                <p>
                  It began with a simple problem: I wanted to study abroad,
                  but I had no idea where to start. I searched the internet,
                  asked countless questions, and often felt that the right
                  information was always just out of reach.
                </p>

                <p>
                  Over time, I found my way through research, personal
                  experience, mistakes, and continuous learning. Anamulfied
                  was born from that journey.
                </p>

                <p>
                  This isn't a place for perfect guides or unrealistic success
                  stories. It's where I share what actually worked, what
                  didn't, and the lessons I learned along the way.
                </p>

                <p>
                  From studying abroad, visas, scholarships, and career
                  opportunities to travel, personal insights, reflections, and
                  the experiences that continue shaping my life, everything
                  here comes from real experiences rather than theory.
                </p>

                <p>
                  If your dreams are still taking shape and you're wondering
                  where to begin, I hope my journey helps make your path a
                  little clearer.
                </p>
              </div>

              <div className="mt-12 rounded-2xl border border-white/10 bg-black/10 p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                  A message to you
                </p>

                <p className="mt-4 text-2xl font-bold leading-relaxed text-white sm:text-3xl">
                  Welcome to Anamulfied.
                </p>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  A personal journey, shared to inspire yours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
            {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#080b16] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <a href="/" className="text-xl font-black tracking-tight">
            Anamul<span className="text-cyan-400">.</span>
          </a>

          <p className="text-center text-xs text-gray-500 sm:text-left">
            © 2026 Anamul Islam. All rights reserved.
          </p>

          <p className="text-xs text-gray-500">
            Designed with purpose. Built with curiosity.
          </p>
        </div>
      </footer>
    </main>
  );
}
