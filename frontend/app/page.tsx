
"use client";

import { useState } from "react";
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
];

export default function Home() {
  const [showContact, setShowContact] = useState(false);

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

          {/* GET IN TOUCH CARD */}
          <div className="relative">

            <button
              type="button"
              onClick={() => setShowContact(!showContact)}
              aria-expanded={showContact}
              className="group relative flex min-h-[154px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#19191d] px-5 py-7 text-center shadow-[0_8px_28px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#1d1d24]"
            >

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/[0.10] blur-3xl transition group-hover:bg-blue-500/[0.20]"
              />

              <span className="relative text-4xl">
                🤝
              </span>

              <h2 className="relative mt-4 text-xl font-medium text-white">
                Get in Touch
              </h2>

              <p className="relative mt-2 text-sm text-[#9999a5]">
                Let's connect and collaborate
              </p>

              <span className="absolute right-5 top-5 text-sm text-violet-300">
                {showContact ? "−" : "+"}
              </span>

            </button>

            {/* SOCIAL CONTACT DROPDOWN */}
            {showContact && (
              <div className="absolute bottom-full left-1/2 z-40 mb-3 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-white/10 bg-[#17171c] p-3 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">

                {/* GitHub */}
                <a
                  href="https://github.com/anamulislam202409010064"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.05] text-white transition hover:bg-violet-500/20 hover:text-violet-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.05c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/islam-anamul/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.05] text-xl font-bold text-white transition hover:bg-violet-500/20 hover:text-violet-300"
                >
                  in
                </a>

                {/* Email */}
                <a
                  href="mailto:contact.islamanamul@gmail.com"
                  aria-label="Email"
                  title="Email"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.05] text-white transition hover:bg-violet-500/20 hover:text-violet-300"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </a>

              </div>
            )}

          </div>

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
