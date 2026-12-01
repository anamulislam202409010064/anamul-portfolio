
import type { Metadata } from "next";
import Link from "next/link";
import AboutSlides from "./AiPerspectiveSlider";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Get to know Anamul Islam, a Software Engineering student, former youth leader, and international volunteer.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Anamul Islam | About Me",
    description:
      "A little about my journey, experiences, interests, and the person behind the CV.",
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

const values = [
  {
    title: "Technology",
    description:
      "I enjoy learning how technology works and finding ways to use it to solve everyday problems.",
  },
  {
    title: "Leadership",
    description:
      "For me, leadership means listening to people, taking responsibility, and helping others move forward.",
  },
  {
    title: "Equality and Respect",
    description:
      "I believe everyone deserves to be treated fairly, regardless of their background or circumstances.",
  },
  {
    title: "Learning from People",
    description:
      "Meeting people with different experiences has helped me understand different perspectives and become more open-minded.",
  },
  {
    title: "Community",
    description:
      "I value teamwork and believe even small contributions can make a meaningful difference.",
  },
];

const biography = [
  "Hi, I'm Anamul Islam. I'm a Software Engineering student with an interest in technology, learning new things, and connecting with people. I enjoy exploring ideas and understanding how things work, both inside and outside the world of technology.",

  "My journey has involved more than just academic learning. I've been involved in student leadership, community activities, and international volunteering. These experiences have allowed me to meet people from different backgrounds, learn from them, and see things from different perspectives.",

  "One important part of my journey was serving as Vice President of the Bangladesh Youth Alliance Malaysia (BYAM), City University Malaysia Chapter. During that time, I had the opportunity to contribute to student representation, student welfare, communication, and community activities. It taught me that leadership is not just about a title. It's about being responsible, listening to others, and working together.",

  "I've also participated in international programs and volunteering initiatives. These experiences helped me become more comfortable working with different people and gave me a better understanding of teamwork, respect, and cultural differences.",

  "I'm still learning, trying new things, and figuring out where I want to go next. I don't have everything planned out, and I think that's okay. I simply want to keep improving, gain meaningful experiences, and make good use of the opportunities that come my way.",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#080b16] text-white selection:bg-cyan-400/30 selection:text-cyan-100">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080b16]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="text-2xl font-black tracking-tight">
            Anamul<span className="text-cyan-400">.</span>
          </Link>

          <div className="hidden items-center gap-5 text-sm text-gray-400 xl:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={item.name === "About" ? "page" : undefined}
                className={`transition hover:text-cyan-300 ${
                  item.name === "About"
                    ? "font-semibold text-cyan-300"
                    : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <Link
            href="/contact"
            className="hidden rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-gray-300 transition hover:border-cyan-400/50 hover:text-cyan-300 sm:inline-flex"
          >
            Let's Talk
          </Link>

          <div className="relative xl:hidden">
            <details className="group">
              <summary className="cursor-pointer list-none rounded-full border border-white/15 px-4 py-2.5 text-sm text-gray-300 [&::-webkit-details-marker]:hidden">
                Menu <span className="ml-1">↓</span>
              </summary>

              <div className="absolute right-0 top-full mt-3 w-60 rounded-xl border border-white/10 bg-[#101729] p-3 shadow-xl">
                <div className="flex flex-col gap-1">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`rounded-lg px-4 py-3 text-sm transition hover:bg-white/[0.05] hover:text-cyan-300 ${
                        item.name === "About"
                          ? "text-cyan-300"
                          : "text-gray-300"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </details>
          </div>
        </nav>
      </header>

      {/* ABOUT ME */}
      <section className="px-6 pb-16 pt-20 sm:pb-20 sm:pt-28">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-medium text-cyan-400">A little introduction</p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
            About Me
          </h1>

          <div className="mt-7 h-px w-full bg-white/10" />

          {/* BIOGRAPHY */}
          <div className="mt-14">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Biography
            </h2>

            <div className="mt-7 max-w-4xl space-y-6">
              {biography.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-8 text-gray-400 sm:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT I CARE ABOUT */}
      <section className="border-y border-white/[0.07] bg-[#0b1020] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-medium text-cyan-400">
            A little about my values
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            What I Care About
          </h2>

          <div className="mt-10 divide-y divide-white/10">
            {values.map((item, index) => (
              <div
                key={item.title}
                className="grid gap-3 py-7 sm:grid-cols-[220px_1fr] sm:gap-8"
              >
                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400 sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI SLIDES */}
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-medium text-cyan-400">
            Different perspectives
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            What AI Says About Me
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400">
            I was curious about how different AI tools would describe me
            based on my experiences, interests, and the things I've shared.
            Here are their perspectives.
          </p>

          <div className="mt-10">
            <AboutSlides />
          </div>
        </div>
      </section>

      {/* ANAMULFIED */}
      <section className="border-y border-white/[0.07] bg-[#0b1020] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-medium text-cyan-400">
            Something personal
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Anamulfied
          </h2>

          <p className="mt-5 text-lg text-gray-400">
            Real Experiences. Honest Lessons. Your Next Step.
          </p>

          <div className="mt-8 max-w-4xl space-y-6 text-base leading-8 text-gray-400">
            <p>
              My CV shows my education, experiences, and activities, but
              there's a lot more to my journey than what fits on a page.
              That's one of the reasons I started Anamulfied.
            </p>

            <p>
              The idea came from my own experience of wanting to study abroad
              and not always knowing where to start. I spent time searching
              online, asking questions, comparing information, and trying to
              understand which information was useful and reliable.
            </p>

            <p>
              Along the way, I learned through research, personal experiences,
              mistakes, and conversations with others. I realised that sharing
              what I learned might help someone facing similar questions.
            </p>

            <p>
              Through Anamulfied, I want to share practical information,
              personal experiences, and lessons about studying abroad,
              scholarships, travel, opportunities, and everyday life.
            </p>

            <p>
              I don't want to make everything sound perfect. I want to share
              things honestly, including the challenges and mistakes, because
              those are also part of learning.
            </p>

            <p>
              If something I share helps someone understand their options
              or take their next step with a little more confidence, that
              would mean a lot to me.
            </p>
          </div>

          <p className="mt-10 text-xl font-semibold text-white">
            Welcome to Anamulfied.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#080b16] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <Link href="/" className="text-xl font-black">
            Anamul<span className="text-cyan-400">.</span>
          </Link>

          <p className="text-center text-xs text-gray-500">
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
