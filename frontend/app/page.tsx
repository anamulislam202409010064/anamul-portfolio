
import Image from "next/image";
import Link from "next/link";
import LiveDateTime from "./components/LiveDateTime";

const resumePath = "/documents/Anamul_Islam_Resume.pdf";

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

const homeCards = [
  {
    icon: "👋",
    title: "About Me",
    subtitle: "Who I am and what I do",
    href: "/about",
  },
  {
    icon: "🛠️",
    title: "My Skills",
    subtitle: "Technologies and tools I have explored",
    href: "/skills",
  },
  {
    icon: "💻",
    title: "My Projects",
    subtitle: "What I have worked on",
    href: "/projects",
  },
  {
    icon: "🌱",
    title: "My Experience",
    subtitle: "Work, leadership and learning",
    href: "/experience",
  },
  {
    icon: "🌍",
    title: "Activities & Involvement",
    subtitle: "Experiences beyond the classroom",
    href: "/activities",
  },
  {
    icon: "📄",
    title: "My Resume",
    subtitle: "Skills and experience so far",
    href: "/resume",
  },
  {
    icon: "🤝",
    title: "Get in Touch",
    subtitle: "Let's connect and collaborate",
    href: "/contact",
  },
];

export default function Home() {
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
                className="text-sm text-[#b7b7c0] transition hover:text-violet-300"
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
                  className="block rounded-lg px-4 py-3 text-sm text-[#d0d0d7] transition hover:bg-white/[0.07] hover:text-violet-300"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </details>

        </nav>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative isolate overflow-hidden px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28"
      >

        {/* Starry Night Background */}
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
              radial-gradient(1px 1px at 92% 16%, rgba(255,255,255,.7) 50%, transparent 100%),
              radial-gradient(1px 1px at 75% 88%, rgba(255,255,255,.6) 50%, transparent 100%),
              radial-gradient(1px 1px at 12% 92%, rgba(255,255,255,.65) 50%, transparent 100%)
            `,
            backgroundSize: "100% 520px",
          }}
        />

        {/* Purple Glow */}
        <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-700/10 blur-[100px] sm:h-96 sm:w-96" />

        {/* Profile and Introduction */}
        <div className="mx-auto max-w-3xl text-center">

          {/* Profile Picture */}
          <div className="mx-auto mb-9 w-36 sm:mb-10 sm:w-44">
            <div className="rounded-full bg-gradient-to-br from-violet-400 via-fuchsia-500 to-indigo-500 p-[3px] shadow-[0_0_35px_rgba(139,92,246,0.42)]">
              <div className="relative aspect-square overflow-hidden rounded-full border-[5px] border-[#09090d] bg-white">

                <Image
                  src="/images/anamul-profile.png"
                  alt="Anamul Islam"
                  fill
                  priority
                  sizes="(max-width: 640px) 144px, 176px"
                  className="object-cover object-center"
                />

              </div>
            </div>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Anamul Islam
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#d0d0d8] sm:text-xl">
            Software Engineering Student
            <span className="mx-2 text-violet-400">•</span>
            Youth Leader
          </p>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#a5a5b0] sm:text-lg">
            Exploring technology, building ideas, and creating meaningful
            impact through people, experiences, and community.
          </p>

          <p className="mt-4 text-sm tracking-wide text-[#858591]">
            Kuala Lumpur, Malaysia
          </p>

          {/* Social Links */}
          <div className="mt-7 flex items-center justify-center gap-7 text-sm">

            <a
              href="https://github.com/anamulislam202409010064"
              target="_blank"
              rel="noreferrer"
              className="text-[#bdbdc7] transition hover:text-white"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/islam-anamul/"
              target="_blank"
              rel="noreferrer"
              className="text-[#bdbdc7] transition hover:text-white"
            >
              LinkedIn ↗
            </a>

            <a
              href={resumePath}
              target="_blank"
              rel="noreferrer"
              className="text-[#bdbdc7] transition hover:text-white"
            >
              Resume ↗
            </a>

          </div>
        </div>

        {/* Navigation Cards */}
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-4 sm:mt-20 sm:grid-cols-2">

          {homeCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative flex min-h-[154px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#19191d] px-5 py-7 text-center shadow-[0_8px_28px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#1d1d24]"
            >

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/[0.10] blur-3xl transition group-hover:bg-blue-500/[0.20]"
              />

              <span className="relative text-4xl">
                {card.icon}
              </span>

              <h2 className="relative mt-4 text-xl font-medium text-white">
                {card.title}
              </h2>

              <p className="relative mt-2 text-sm text-[#9999a5]">
                {card.subtitle}
              </p>

            </Link>
          ))}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#08080b] px-5 py-9 sm:px-8">

        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center">

          <p className="text-sm text-[#858591]">
            © 2026 Anamul Islam. All rights reserved.
          </p>

          {/* Social Icons */}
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
