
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

const contactMethods = [
  {
    number: "01",
    title: "Email",
    description: "For professional inquiries, collaborations, or general conversations.",
    detail: "contact.islamanamul@gmail.com",
    href: "mailto:contact.islamanamul@gmail.com",
    action: "Send an Email",
  },
  {
    number: "02",
    title: "LinkedIn",
    description: "Connect with me professionally and explore opportunities to collaborate.",
    detail: "linkedin.com/in/islam-anamul",
    href: "https://www.linkedin.com/in/islam-anamul/",
    action: "Visit LinkedIn",
  },
  {
    number: "03",
    title: "GitHub",
    description: "Explore my projects, development work, and technical interests.",
    detail: "github.com/anamulislam202409010064",
    href: "https://github.com/anamulislam202409010064",
    action: "Visit GitHub",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050507] text-[#f2f2f4]">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#09090c]/95 backdrop-blur-xl">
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
                  item.href === "/contact"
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
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/10 text-2xl text-white [&::-webkit-details-marker]:hidden">
              ☰
            </summary>

            <div className="absolute right-0 top-full mt-3 w-64 rounded-xl border border-white/10 bg-[#17171c] p-3 shadow-2xl">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block rounded-lg px-4 py-3 text-sm transition hover:bg-white/[0.07] hover:text-violet-300 ${
                    item.href === "/contact"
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

      {/* HERO */}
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
            Let's Connect
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Get in Touch
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#a5a5b0] sm:text-lg">
            Have an idea, opportunity, or something meaningful to discuss?
            I would be happy to connect, exchange ideas, and explore
            opportunities for collaboration.
          </p>

          <p className="mt-7 text-sm text-[#858591]">
            Open to meaningful conversations and collaborations.
          </p>

        </div>
      </section>

      {/* CONTACT METHODS */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-5xl">

          <div className="mb-10 text-center">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Find Me Online
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#858591]">
              Choose your preferred way to connect with me.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {contactMethods.map((method) => (
              <article
                key={method.number}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151519] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#19191f] sm:p-7"
              >

                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-500/[0.06] blur-3xl transition group-hover:bg-violet-500/[0.12]" />

                <div className="relative">

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                      {method.title}
                    </span>

                    <span className="text-xs tracking-widest text-[#777783]">
                      {method.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold text-white">
                    {method.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-[#a5a5b0]">
                    {method.description}
                  </p>

                  <p className="mt-5 break-all text-sm text-violet-300">
                    {method.detail}
                  </p>

                  <a
                    href={method.href}
                    target={method.title === "Email" ? undefined : "_blank"}
                    rel={method.title === "Email" ? undefined : "noreferrer"}
                    className="mt-7 inline-flex w-full items-center justify-center rounded-lg border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-300"
                  >
                    {method.action} ↗
                  </a>

                </div>

              </article>
            ))}

          </div>

          {/* Closing Message */}
          <div className="relative mt-12 overflow-hidden rounded-2xl border border-violet-400/15 bg-violet-500/[0.05] px-6 py-10 text-center sm:px-10">

            <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 rounded-full bg-violet-500/[0.08] blur-3xl" />

            <div className="relative">

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">
                Anamulfied
              </p>

              <h3 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
                Every Connection Starts Somewhere.
              </h3>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#a5a5b0]">
                Whether it is technology, education, youth empowerment,
                international opportunities, or a simple exchange of ideas,
                I believe meaningful conversations can lead to meaningful things.
              </p>

              <a
                href="mailto:contact.islamanamul@gmail.com"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-violet-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
              >
                Let's Talk →
              </a>

            </div>

          </div>

          {/* Back Home */}
          <div className="mt-12 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-[#d0d0d8] transition hover:border-violet-400/40 hover:text-violet-300"
            >
              ← Back to Home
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
