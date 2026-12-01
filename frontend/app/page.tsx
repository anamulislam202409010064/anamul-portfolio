
import Image from "next/image";
import LiveDateTime from "./components/LiveDateTime";

const resumePath = "/documents/Anamul_Islam_Resume.pdf";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Activities", href: "#activities" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

const careItems = [
  {
    number: "01",
    title: "Ethical Technology",
    description:
      "Using technology responsibly and building solutions that create meaningful, positive change.",
    symbol: "⌘",
    color: "from-blue-500/20 to-cyan-500/10",
  },
  {
    number: "02",
    title: "Youth Empowerment",
    description:
      "Encouraging young people to develop their potential, share ideas, and become future leaders.",
    symbol: "✦",
    color: "from-violet-500/20 to-fuchsia-500/10",
  },
  {
    number: "03",
    title: "Human Dignity & Equality",
    description:
      "Believing in fairness, respect, equal opportunities, and the fundamental dignity of every person.",
    symbol: "♡",
    color: "from-rose-500/20 to-orange-500/10",
  },
  {
    number: "04",
    title: "Cross-Cultural Collaboration",
    description:
      "Connecting people from different backgrounds through understanding, communication, and shared goals.",
    symbol: "◎",
    color: "from-emerald-500/20 to-teal-500/10",
  },
  {
    number: "05",
    title: "Community Development",
    description:
      "Contributing to initiatives that support communities and create opportunities for others.",
    symbol: "↗",
    color: "from-amber-500/20 to-yellow-500/10",
  },
];

const aiPerspectives = [
  {
    name: "ChatGPT",
    role: "The Strategic Thinker",
    description:
      "Thinks strategically, carefully weighing long-term consequences before taking action.",
    color: "border-emerald-400/30",
    accent: "text-emerald-300",
    symbol: "◈",
  },
  {
    name: "Google Gemini",
    role: "The Values-Driven Individual",
    description:
      "Strives to uphold truth, fairness, respect, and accountability in every action.",
    color: "border-blue-400/30",
    accent: "text-blue-300",
    symbol: "✧",
  },
  {
    name: "DeepSeek",
    role: "The Global-Minded Changemaker",
    description:
      "Shows ambition to build global influence while creating meaningful impact and serving communities effectively.",
    color: "border-cyan-400/30",
    accent: "text-cyan-300",
    symbol: "⌘",
  },
  {
    name: "Claude AI",
    role: "The Warm and Empathetic Personality",
    description:
      "May initially appear intense or unapproachable, but is actually welcoming, understanding, and empathetic.",
    color: "border-orange-400/30",
    accent: "text-orange-300",
    symbol: "❋",
  },
];

const skillGroups = [
  {
    title: "Programming Languages",
    skills: ["C", "C++", "Python", "Java", "JavaScript", "PHP"],
  },
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "React", "Next.js", "Vue.js"],
  },
  {
    title: "Backend & Database",
    skills: ["Python", "PHP", "MySQL", "PostgreSQL"],
  },
  {
    title: "Tools & Technologies",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Figma",
      "XAMPP",
      "MATLAB",
      "AutoCAD",
    ],
  },
  {
    title: "Other Tools",
    skills: [
      "Microsoft Office",
      "Canva",
      "NI Multisim",
      "Proteus",
      "NI LabVIEW",
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b16] text-white">
      {/* NAVIGATION */}
      
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080b16]/90 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6"
        >
          <a
            href="#home"
            className="shrink-0 text-2xl font-black tracking-tight"
          >
            Anamul<span className="text-cyan-400">.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 text-sm text-gray-300 xl:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="whitespace-nowrap transition hover:text-cyan-300"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Desktop Contact Button */}
          <a
            href="#contact"
            className="hidden rounded-full border border-cyan-400/50 px-5 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950 sm:inline-flex"
          >
            Let's Talk ↗
          </a>

          {/* Mobile Navigation */}
          <div className="relative xl:hidden">
            <details className="group">
              <summary
                aria-label="Open navigation menu"
                className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-cyan-400/40 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10 [&::-webkit-details-marker]:hidden"
              >
                <span>Menu</span>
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
                      className="rounded-xl px-4 py-3 text-sm text-gray-300 transition hover:bg-cyan-400/10 hover:text-cyan-300"
                    >
                      {item.name}
                    </a>
                  ))}

                  <a
                    href="#contact"
                    className="mt-2 rounded-xl bg-cyan-400 px-4 py-3 text-center text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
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
      <section
        id="home"
        className="relative mx-auto flex min-h-[650px] max-w-7xl items-center px-6 py-24"
      >
        <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-10 left-10 h-72 w-72 rounded-full bg-violet-600/10 blur-[110px]" />

        <div className="relative grid w-full items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Software Engineering Student · Malaysia
            </p>

            <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Hi, I'm
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Anamul Islam.
              </span>
            </h1>

            <h2 className="mt-6 text-xl font-semibold text-gray-200 sm:text-2xl">
              Developer. Youth Leader. Community-Driven Innovator.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
              I am a Bangladeshi Software Engineering student based in
              Malaysia. My interests bring together technology, leadership,
              international experiences, and social impact. I enjoy learning,
              building ideas, and exploring how technology can make a
              meaningful difference.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3.5 font-bold text-slate-950 transition hover:scale-105"
              >
                Explore My Work ↗
              </a>

              <a
                href="#contact"
                className="rounded-full border border-white/20 px-7 py-3.5 font-semibold transition hover:border-cyan-400 hover:text-cyan-300"
              >
                Contact Me
              </a>
            </div>

            {/* RESUME BUTTONS */}
            <div className="mt-5 flex flex-wrap gap-4">
              <a
                href={resumePath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-cyan-400/10 px-6 py-3 font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
              >
                View My Resume ↗
              </a>

              <a
                href={resumePath}
                download="Anamul_Islam_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-violet-400 hover:text-violet-300"
              >
                ↓ Download Resume
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-sm text-gray-400">
              <div>
                <p className="text-lg font-bold text-white">Malaysia</p>
                <p>Currently Based</p>
              </div>

              <div>
                <p className="text-lg font-bold text-white">Software</p>
                <p>Engineering</p>
              </div>

              <div>
                <p className="text-lg font-bold text-white">Technology</p>
                <p>Leadership & Impact</p>
              </div>
            </div>
          </div>

          {/* PROFESSIONAL PROFILE PHOTO */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-500/30 via-blue-500/10 to-violet-500/30 blur-2xl" />

            <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#17233b] to-[#101323] p-4 shadow-2xl">
              <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#101323]">
                <Image
                  src="/images/anamul-profile.png"
                  alt="Anamul Islam - Professional Profile Photo"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-center"
                />
              </div>

              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="text-gray-400">
                  Curiosity · Creativity
                </span>
                <span className="text-cyan-300">01 / 01</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-24 border-t border-white/10 bg-[#0b1020] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
              Get to know me
            </p>

            <h2 className="text-4xl font-black sm:text-5xl">
              More Than a <span className="text-cyan-300">CV.</span>
            </h2>

            <p className="mt-5 max-w-2xl leading-8 text-gray-400">
              My story is not defined by qualifications alone. It is shaped by
              learning, leadership, experiences, values, and the people I meet
              along the way.
            </p>
          </div>

          {/* BIOGRAPHY */}
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-violet-300">
                01 / My Biography
              </p>

              <h3 className="mt-4 text-3xl font-bold leading-snug">
                Technology, leadership & a wider perspective.
              </h3>

              <div className="mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
            </div>

            <div className="space-y-5 text-base leading-8 text-gray-300">
              <p>
                I am <strong className="text-white">Anamul Islam</strong>, a
                Bangladeshi Software Engineering student, youth leader, and
                community-driven innovator based in Kuala Lumpur, Malaysia.
              </p>

              <p>
                My journey brings together technology, student leadership,
                international experiences, and social impact. I am passionate
                about ethical innovation, youth empowerment, cross-cultural
                engagement, and creating opportunities for meaningful
                representation.
              </p>

              <p>
                I previously served as the{" "}
                <strong className="text-cyan-300">
                  Vice President of the Bangladesh Youth Alliance Malaysia
                  (BYAM), City University Malaysia Chapter.
                </strong>{" "}
                During this leadership journey, I contributed to initiatives
                focused on student representation, student welfare,
                institutional dialogue, and intercultural collaboration.
              </p>

              <p>
                Beyond university leadership, I have participated in various
                international programs and initiatives as an{" "}
                <strong className="text-violet-300">
                  international volunteer.
                </strong>{" "}
                These experiences have broadened my global perspective and
                strengthened my commitment to social impact, human dignity,
                equality, and cross-cultural collaboration.
              </p>

              <p>
                I believe leadership is about empowering others, technology is
                a tool for positive change, and meaningful progress begins
                when people from different backgrounds come together with a
                shared purpose.
              </p>
            </div>
          </div>

          {/* WHAT I CARE ABOUT */}
          <div className="mt-28">
            <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">
              02 / What I Care About
            </p>

            <h3 className="mt-4 text-3xl font-black sm:text-4xl">
              Values that guide my journey.
            </h3>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {careItems.map((item) => (
                <div
                  key={item.number}
                  className={`rounded-2xl border border-white/10 bg-gradient-to-br ${item.color} p-7 transition duration-300 hover:-translate-y-2 hover:border-white/20`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl text-cyan-200">
                      {item.symbol}
                    </span>

                    <span className="text-sm text-gray-500">
                      {item.number}
                    </span>
                  </div>

                  <h4 className="mt-7 text-xl font-bold">{item.title}</h4>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* AI PERSPECTIVES */}
          <div className="mt-28">
            <p className="text-sm font-bold uppercase tracking-widest text-violet-300">
              03 / What AI Says About Me
            </p>

            <h3 className="mt-4 text-3xl font-black sm:text-4xl">
              A different perspective.
            </h3>

            <p className="mt-4 max-w-2xl leading-8 text-gray-400">
              Different AI perspectives, reflecting the personality and
              qualities described in my profile.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {aiPerspectives.map((ai) => (
                <div
                  key={ai.name}
                  className={`rounded-2xl border ${ai.color} bg-white/[0.03] p-7 transition hover:bg-white/[0.06]`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`text-3xl ${ai.accent}`}>
                      {ai.symbol}
                    </div>

                    <div>
                      <h4 className="text-lg font-bold">{ai.name}</h4>
                      <p className={`text-sm ${ai.accent}`}>{ai.role}</p>
                    </div>
                  </div>

                  <p className="mt-5 leading-7 text-gray-300">
                    “{ai.description}”
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-6 text-gray-500">
              Note: These are illustrative AI-generated perspectives based
              on descriptions provided for this portfolio. They are not
              independent personality assessments.
            </p>
          </div>

          {/* ANAMULFIED */}
          <div className="relative mt-28 overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-[#12263b] via-[#11172b] to-[#24183b] p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">
                04 / Beyond My CV
              </p>

              <h3 className="mt-5 text-4xl font-black sm:text-5xl">
                Anamul<span className="text-cyan-300">fied.</span>
              </h3>

              <p className="mt-3 text-lg font-medium text-violet-200">
                Real Experiences. Honest Lessons. Your Next Step.
              </p>

              <div className="mt-8 max-w-4xl space-y-5 text-base leading-8 text-gray-300">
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

              <div className="mt-9">
                <p className="text-xl font-bold text-white">
                  Welcome to Anamulfied.
                </p>

                <p className="mt-2 text-sm text-cyan-200">
                  A personal journey, shared to inspire yours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="scroll-mt-24 px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
            My capabilities
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Skills & <span className="text-cyan-300">Technologies.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            Technologies and tools I have studied, used, or explored through
            academic learning and practical work.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
              >
                <h3 className="text-lg font-bold">{group.title}</h3>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3 py-2 text-sm text-cyan-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="scroll-mt-24 border-t border-white/10 bg-[#0b1020] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
            Selected work
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Projects & <span className="text-cyan-300">Ideas.</span>
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-cyan-400/40">
              <p className="text-sm text-cyan-300">Academic Project · 2023</p>

              <h3 className="mt-4 text-2xl font-bold">
                Optimizing Software Performance Using Machine Learning
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                An academic project exploring predictive models, Python,
                TensorFlow, and optimization techniques to investigate
                software performance.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Python", "TensorFlow", "Machine Learning"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-violet-400/10 px-3 py-1.5 text-xs text-violet-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-cyan-400/40">
              <p className="text-sm text-cyan-300">Academic Project</p>

              <h3 className="mt-4 text-2xl font-bold">
                Hotel Management & Booking System
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                A bachelor-level project focused on a hotel management and
                booking system, with planned role-based workflows for
                administrators, staff, and managers.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Software Engineering", "Web Application", "Database"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-blue-400/10 px-3 py-1.5 text-xs text-blue-200"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="scroll-mt-24 px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
            My journey
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Experience & <span className="text-cyan-300">Leadership.</span>
          </h2>

          <div className="mt-12 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <p className="text-sm text-cyan-300">
                2024 – Present · Work Experience
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                Junior Executive — Aotrek Tourism Limited
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                Experience in marketing strategy, market research, client
                relationships, promotional activities, social media, and
                sales-related analysis.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <p className="text-sm text-violet-300">Past Leadership Role</p>

              <h3 className="mt-3 text-2xl font-bold">
                Vice President — BYAM, City University Malaysia Chapter
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                Previously served in a student leadership role, contributing
                to student representation, welfare initiatives, and
                intercultural collaboration.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <p className="text-sm text-cyan-300">2023 · Internship</p>

              <h3 className="mt-3 text-2xl font-bold">
                Internship — DPDC
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                Gained exposure to electrical distribution systems and
                equipment, including transformers, motors, feeders, circuit
                breakers, and protection systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section
        id="activities"
        className="scroll-mt-24 border-t border-white/10 bg-[#0b1020] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400">
            Beyond academics
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Activities & <span className="text-cyan-300">Engagement.</span>
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <h3 className="text-xl font-bold">International Volunteering</h3>

              <p className="mt-3 leading-7 text-gray-400">
                Participated as an international volunteer in various
                international programs and initiatives.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <h3 className="text-xl font-bold">
                UIU Model United Nations Club
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Served on the Logistics Team in 2021.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <h3 className="text-xl font-bold">Scholarship Recognition</h3>

              <p className="mt-3 leading-7 text-gray-400">
                Received a Study in India scholarship in 2023.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <h3 className="text-xl font-bold">
                Cybersecurity Certification
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Cisco Academy Cybersecurity certificate, 2022.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RESUME */}
      <section
        id="resume"
        className="scroll-mt-24 border-t border-white/10 px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-[#12263b] via-[#11172b] to-[#24183b] p-8 text-center sm:p-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">
                Professional Profile
              </p>

              <div className="mx-auto mt-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-4xl">
                📄
              </div>

              <h2 className="mt-7 text-4xl font-black sm:text-5xl">
                My <span className="text-cyan-300">Resume.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-300">
                Explore my academic background, professional experience,
                leadership journey, skills, and achievements in my
                professional resume.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a
                  href={resumePath}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 font-bold text-slate-950 transition hover:scale-105"
                >
                  View Full Resume ↗
                </a>

                <a
                  href={resumePath}
                  download="Anamul_Islam_Resume.pdf"
                  className="rounded-full border border-white/30 px-8 py-4 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  ↓ Download PDF
                </a>
              </div>

              <p className="mt-6 text-xs text-gray-500">
                Anamul Islam · Professional Resume · PDF
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-24 px-6 py-24"
      >
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-violet-500/10 px-8 py-16 text-center sm:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">
            Let's connect
          </p>

          <h2 className="mt-5 text-4xl font-black sm:text-5xl">
            Have an idea?
            <span className="block text-cyan-300">
              Let's make it happen.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            I am open to meaningful conversations, collaborations, learning
            opportunities, and ideas that create positive impact.
          </p>

          <a
            href="mailto:contact.islamanamul@gmail.com"
            className="mt-9 inline-flex rounded-full bg-cyan-400 px-8 py-4 font-bold text-slate-950 transition hover:scale-105"
          >
            contact.islamanamul@gmail.com ↗
          </a>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <a
              href="https://github.com/anamulislam202409010064"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-300"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/islam-anamul/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-300"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-sm text-gray-500 sm:flex-row">
          <p>© 2026 Anamul Islam. All rights reserved.</p>

          <div className="flex flex-col items-center gap-2">
            <LiveDateTime />

            <p className="text-xs text-gray-500">
              Kuala Lumpur, Malaysia
            </p>
          </div>

          <p>Designed with purpose. Built with curiosity.</p>
        </div>
      </footer>
    </main>
  );
}
