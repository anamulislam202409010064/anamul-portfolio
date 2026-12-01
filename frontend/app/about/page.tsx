
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Get to know Anamul Islam — a Bangladeshi Software Engineering student, former youth leader, and international volunteer based in Kuala Lumpur, Malaysia.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Anamul Islam | My Story & Journey",
    description:
      "A personal look into Anamul Islam's journey, experiences, values, and life beyond the CV.",
    url: "/about",
    type: "profile",
  },
};

const navigation = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Activities", href: "/activities" },
  { name: "Contact", href: "/contact" },
];

const careItems = [
  {
    number: "01",
    title: "Ethical Technology",
    description:
      "I believe technology should make life better, not simply make things more complicated. What matters to me is how responsibly we use it and who benefits from it.",
    symbol: "⌘",
    color: "from-blue-500/20 to-cyan-500/10",
    accent: "text-cyan-300",
  },
  {
    number: "02",
    title: "Youth Empowerment",
    description:
      "Young people have ideas, potential, and perspectives that deserve to be heard. I value creating spaces where they can grow, contribute, and find their confidence.",
    symbol: "✦",
    color: "from-violet-500/20 to-fuchsia-500/10",
    accent: "text-violet-300",
  },
  {
    number: "03",
    title: "Human Dignity & Equality",
    description:
      "Everyone deserves respect, fairness, and equal opportunities. These are not just words to me; they are principles that should guide how we treat one another.",
    symbol: "♡",
    color: "from-rose-500/20 to-orange-500/10",
    accent: "text-rose-300",
  },
  {
    number: "04",
    title: "Cross-Cultural Collaboration",
    description:
      "Living and connecting with people from different backgrounds has taught me how much we can learn from one another. Different perspectives make collaboration stronger.",
    symbol: "◎",
    color: "from-emerald-500/20 to-teal-500/10",
    accent: "text-emerald-300",
  },
  {
    number: "05",
    title: "Community Development",
    description:
      "I find meaning in being part of something bigger than myself. Even a small contribution can make a difference when people work together for a shared purpose.",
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
      "Someone who likes to look beyond the immediate situation, think things through, and consider where today's decisions might lead tomorrow.",
    color: "border-emerald-400/20",
    accent: "text-emerald-300",
    symbol: "◈",
  },
  {
    name: "Google Gemini",
    role: "The Values-Driven Individual",
    description:
      "A person who places importance on honesty, fairness, respect, and taking responsibility for the things that matter.",
    color: "border-blue-400/20",
    accent: "text-blue-300",
    symbol: "✧",
  },
  {
    name: "DeepSeek",
    role: "The Global-Minded Changemaker",
    description:
      "Someone with a wider outlook, interested in connecting with the world while finding practical ways to contribute to communities.",
    color: "border-cyan-400/20",
    accent: "text-cyan-300",
    symbol: "⌘",
  },
  {
    name: "Claude AI",
    role: "The Warm and Empathetic Personality",
    description:
      "Someone who may come across as serious at first, but has a welcoming, understanding, and thoughtful side once you get to know him.",
    color: "border-orange-400/20",
    accent: "text-orange-300",
    symbol: "❋",
  },
];

const biography = [
  <>
    Hello, I'm <strong className="text-white">Anamul Islam</strong>, a
    Bangladeshi Software Engineering student currently based in Kuala Lumpur,
    Malaysia. I'm interested in technology, but my curiosity has never been
    limited to what happens behind a computer screen.
  </>,
  <>
    Over the years, I've found myself drawn to different experiences —
    learning new technologies, getting involved in student leadership,
    meeting people from different cultures, and taking part in initiatives
    that bring communities together. Each experience has taught me something
    different, and I'm still learning along the way.
  </>,
  <>
    One of the meaningful chapters of my journey was serving as the{" "}
    <strong className="text-cyan-300">
      Vice President of the Bangladesh Youth Alliance Malaysia (BYAM), City
      University Malaysia Chapter.
    </strong>{" "}
    It gave me the opportunity to contribute to student representation,
    student welfare, institutional dialogue, and intercultural collaboration.
    More importantly, it helped me understand that leadership is not just
    about holding a position; it's about listening, taking responsibility,
    and making room for others.
  </>,
  <>
    I've also had opportunities to participate in international programs
    and initiatives as an{" "}
    <strong className="text-violet-300">international volunteer.</strong>{" "}
    Meeting people with different backgrounds and perspectives has helped me
    see the world a little differently. It has strengthened my appreciation
    for human dignity, equality, and the value of working together.
  </>,
  <>
    I'm still figuring things out, exploring new opportunities, and learning
    from both successes and mistakes. I don't believe anyone has to have
    everything perfectly planned. What matters to me is staying curious,
    keeping an open mind, and moving forward with purpose.
  </>,
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b16] text-white selection:bg-cyan-400/30 selection:text-cyan-100">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080b16]/90 backdrop-blur-2xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
        >
          <a href="/" className="shrink-0 text-2xl font-black tracking-tight">
            Anamul<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-5 text-sm text-gray-400 xl:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                aria-current={item.name === "About" ? "page" : undefined}
                className={`whitespace-nowrap transition duration-300 hover:text-cyan-300 ${
                  item.name === "About" ? "font-semibold text-cyan-300" : ""
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          <a
            href="/contact"
            className="hidden rounded-full border border-cyan-400/40 bg-cyan-400/[0.06] px-5 py-2.5 text-sm font-semibold text-cyan-300 transition duration-300 hover:bg-cyan-400 hover:text-slate-950 sm:inline-flex"
          >
            Let's Talk ↗
          </a>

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
                    href="/contact"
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
              A little about who I am, what I care about, and the experiences
              that have shaped me so far. Not just the qualifications on my
              CV, but the person and the journey behind them.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {[
              "Software Engineering",
              "Youth Leadership",
              "Global Experiences",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-gray-300"
              >
                {item}
              </span>
            ))}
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
                Still learning, still exploring, and always looking for ways
                to make my experiences meaningful.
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
                  "Keep learning, stay grounded, and use what you know to make
                  a difference."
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
              These are the things I try to keep in mind, whether I'm learning,
              working with others, or deciding what to get involved in.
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
                  <span className={`text-4xl ${item.accent} transition duration-300 group-hover:scale-110`}>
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
              It's interesting to see how different AI tools interpret the
              same profile. Here are four perspectives, each highlighting a
              different quality or side of my personality.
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
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-3xl ${ai.accent}`}>
                    {ai.symbol}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{ai.name}</h3>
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
                Anamul<span className="text-cyan-300">fied.</span>
              </h2>

              <p className="mt-5 text-lg font-medium tracking-wide text-violet-200 sm:text-xl">
                Real Experiences. Honest Lessons. Your Next Step.
              </p>

              <div className="mt-9 h-px w-full bg-gradient-to-r from-cyan-300/40 via-violet-300/20 to-transparent" />

              <div className="mt-9 space-y-6 text-base leading-8 text-gray-300 sm:text-[17px]">
                <p>
                  My CV can tell you where I've studied, what I've worked on,
                  and the experiences I've collected. But it can't tell you
                  everything. That's where{" "}
                  <strong className="text-white">Anamulfied</strong> comes in.
                  It's my way of sharing the person and experiences behind
                  those achievements.
                </p>

                <p>
                  The idea started with a familiar challenge: I wanted to
                  study abroad, but I didn't really know where to begin. I
                  spent time searching online, asking questions, comparing
                  information, and trying to figure out which advice I could
                  actually trust. Sometimes the information was confusing;
                  sometimes it was difficult to find what I really needed.
                </p>

                <p>
                  Eventually, I started finding my own way through research,
                  personal experiences, mistakes, and plenty of learning.
                  Along the way, I realised that the things I was discovering
                  might also help someone else. That thought became the
                  beginning of Anamulfied.
                </p>

                <p>
                  I don't want this to be a place filled with perfect-sounding
                  success stories or advice that only works on paper. I'd
                  rather share what I experienced, what helped me, what didn't
                  go as planned, and what I learned from it.
                </p>

                <p>
                  The topics are not limited to one area. From studying
                  abroad, visas, scholarships, and career opportunities to
                  travel, personal reflections, and everyday lessons, I want
                  to share useful insights drawn from real experiences.
                </p>

                <p>
                  If you're at the beginning of your own journey, trying to
                  make sense of your options, or simply looking for a little
                  direction, I hope something I share can make your next step
                  easier.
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
                  My experiences, lessons, and stories — shared in the hope
                  that they might help you with yours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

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
