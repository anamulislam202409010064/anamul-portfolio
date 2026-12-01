import Image from "next/image";
import LiveDateTime from "./components/LiveDateTime";

const resumePath = "/documents/Anamul_Islam_Resume.pdf";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About Me", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Activities", href: "#activities" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

const homeCards = [
  { icon: "👋", title: "About Me", subtitle: "Who I am and what I do", href: "#about" },
  { icon: "🛠️", title: "My Skills", subtitle: "Technologies and tools I have explored", href: "#skills" },
  { icon: "💻", title: "My Projects", subtitle: "What I have worked on", href: "#projects" },
  { icon: "🌱", title: "My Experience", subtitle: "Work, leadership and learning", href: "#experience" },
  { icon: "🌍", title: "Activities & Involvement", subtitle: "Experiences beyond the classroom", href: "#activities" },
  { icon: "📄", title: "My Resume", subtitle: "Skills and experience so far", href: "#resume" },
  { icon: "🤝", title: "Get in Touch", subtitle: "Let's connect and collaborate", href: "#contact" },
];

const skillGroups = [
  { title: "Programming Languages", skills: ["C", "C++", "Python", "Java", "JavaScript", "PHP"] },
  { title: "Frontend Development", skills: ["HTML5", "CSS3", "React", "Next.js", "Vue.js"] },
  { title: "Backend & Database", skills: ["Python", "PHP", "MySQL", "PostgreSQL"] },
  { title: "Tools & Technologies", skills: ["Git", "GitHub", "VS Code", "Figma", "XAMPP", "MATLAB", "AutoCAD"] },
  { title: "Other Tools", skills: ["Microsoft Office", "Canva", "NI Multisim", "Proteus", "NI LabVIEW"] },
];

const projects = [
  {
    number: "01",
    type: "Academic Project · 2023",
    title: "Optimizing Software Performance Using Machine Learning",
    description: "An academic project exploring predictive models, Python, TensorFlow, and optimization techniques to investigate software performance.",
    technologies: ["Python", "TensorFlow", "Machine Learning"],
  },
  {
    number: "02",
    type: "Academic Project",
    title: "Hotel Management & Booking System",
    description: "A bachelor-level project focused on a hotel management and booking system, with planned role-based workflows for administrators, staff, and managers.",
    technologies: ["Software Engineering", "Web Application", "Database"],
  },
];

const experiences = [
  {
    period: "2024 – Present",
    type: "Work Experience",
    title: "Junior Executive",
    organization: "Aotrek Tourism Limited",
    description: "Working across marketing strategy, market research, client relationships, promotional activities, social media, and sales-related analysis.",
  },
  {
    period: "Previous Leadership Role",
    type: "Student Leadership",
    title: "Vice President",
    organization: "BYAM · City University Malaysia Chapter",
    description: "Contributed to student representation, student welfare initiatives, institutional dialogue, and intercultural collaboration.",
  },
  {
    period: "2023",
    type: "Internship",
    title: "Intern",
    organization: "DPDC",
    description: "Gained exposure to electrical distribution systems and equipment, including transformers, motors, feeders, circuit breakers, and protection systems.",
  },
];

const activities = [
  {
    title: "International Volunteering",
    description: "Participated as an international volunteer in various international programs and initiatives.",
  },
  {
    title: "UIU Model United Nations Club",
    description: "Served on the Logistics Team in 2021.",
  },
  {
    title: "Scholarship Recognition",
    description: "Received a Study in India scholarship in 2023.",
  },
  {
    title: "Cybersecurity Certification",
    description: "Cisco Academy Cybersecurity certificate, 2022.",
  },
];

const values = [
  "Ethical technology",
  "Youth empowerment",
  "Human dignity & equality",
  "Cross-cultural collaboration",
  "Community development",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050507] text-[#f2f2f4]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#09090c]/95 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#home" className="text-xl font-semibold tracking-tight text-white">
            Anamul Islam
          </a>

          <div className="hidden items-center gap-5 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-[#b7b7c0] transition hover:text-white"
              >
                {item.name}
              </a>
            ))}
          </div>

          <details className="relative lg:hidden">
            <summary
              aria-label="Open navigation menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/10 text-2xl text-white [&::-webkit-details-marker]:hidden"
            >
              <span aria-hidden="true">☰</span>
            </summary>
            <div className="absolute right-0 top-full mt-3 w-64 rounded-xl border border-white/10 bg-[#17171c] p-3 shadow-2xl">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block rounded-lg px-4 py-3 text-sm text-[#d0d0d7] transition hover:bg-white/[0.07] hover:text-white"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </details>
        </nav>
      </header>

      {/* HERO + HOME CARDS */}
      <section
        id="home"
        className="relative isolate scroll-mt-20 overflow-hidden px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28"
      >
        {/* Starry night background */}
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

        <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-700/10 blur-[100px] sm:h-96 sm:w-96" />

        <div className="mx-auto max-w-3xl text-center">
          {/* Circular profile image */}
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

        {/* Vertical navigation cards on mobile */}
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-4 sm:mt-20 sm:grid-cols-2">
          {homeCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="group relative flex min-h-[154px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#19191d] px-5 py-7 text-center shadow-[0_8px_28px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#1d1d24]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/[0.10] blur-3xl transition group-hover:bg-blue-500/[0.20]"
              />
              <span className="relative text-4xl">{card.icon}</span>
              <h2 className="relative mt-4 text-xl font-medium text-white">
                {card.title}
              </h2>
              <p className="relative mt-2 text-sm text-[#9999a5]">
                {card.subtitle}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-20 border-t border-white/[0.08] bg-[#101014] px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="text-sm font-medium text-violet-300">ABOUT ME</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                A little about my journey.
              </h2>
            </div>
            <div className="space-y-6 text-base leading-8 text-[#b5b5bf]">
              <p>
                I&apos;m Anamul Islam, a Bangladeshi Software Engineering
                student, youth leader, and community-driven innovator based in
                Kuala Lumpur, Malaysia.
              </p>
              <p>
                My journey so far has been shaped by university, leadership,
                international experiences, and the people I have met along the
                way. I&apos;m interested in ethical technology, youth
                empowerment, cross-cultural engagement, and creating
                opportunities for meaningful representation.
              </p>
              <p>
                I previously served as Vice President of the Bangladesh Youth
                Alliance Malaysia (BYAM), City University Malaysia Chapter. It
                was an experience that introduced me to student representation,
                welfare, institutional dialogue, and working with people from
                different backgrounds.
              </p>
              <p>
                I have also participated in various international programs as
                an international volunteer. Those experiences helped me see
                things from different perspectives and made me appreciate the
                importance of understanding, respect, and collaboration.
              </p>
              <p>
                I don&apos;t have everything figured out—and I think that&apos;s
                part of the journey. I&apos;m learning, trying, making mistakes,
                and becoming better through experience.
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-white/10 pt-9">
            <p className="text-sm font-medium text-violet-300">THINGS I CARE ABOUT</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {values.map((value) => (
                <span
                  key={value}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-[#c7c7d0]"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>

          {/* ANAMULFIED */}
          <div className="mt-16 border-t border-white/10 pt-10">
            <p className="text-sm font-medium text-violet-300">A PERSONAL PROJECT</p>
            <h3 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Anamul<span className="text-violet-300">fied</span>
            </h3>
            <p className="mt-4 text-lg text-[#d1d1d8]">
              Real experiences. Honest lessons. Your next step.
            </p>
            <div className="mt-7 max-w-3xl space-y-5 text-base leading-8 text-[#b5b5bf]">
              <p>
                Anamulfied is something personal to me. It started when I
                wanted to study abroad but didn&apos;t know where to begin. I
                searched online, asked questions, and often struggled to find
                information that felt clear and useful.
              </p>
              <p>
                With time, I learned through research, experiences, mistakes,
                and conversations. I wanted to share what I learned so someone
                else might have an easier starting point than I did.
              </p>
              <p>
                It&apos;s not about presenting a perfect journey. I want to
                share real experiences—what worked, what didn&apos;t, and
                lessons I wish I had known earlier. From studying abroad and
                scholarships to opportunities, travel, and personal reflections,
                the idea is to make information more approachable.
              </p>
              <p>
                If you&apos;re trying to figure out your next step, I hope
                something I share can help you along the way.
              </p>
            </div>
            <p className="mt-7 text-violet-300">Welcome to Anamulfied.</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
      >
        <p className="text-sm font-medium text-violet-300">WHAT I HAVE BEEN LEARNING</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Skills & Tools
        </h2>
        <p className="mt-5 max-w-2xl leading-8 text-[#a9a9b4]">
          These are technologies and tools I have studied, used, or explored
          through academic learning and practical work. I&apos;m still
          developing my skills and learning more as I go.
        </p>

        <div className="mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="border-t border-white/15 pt-5">
              <h3 className="text-base font-medium text-white">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3">
                {group.skills.map((skill) => (
                  <span key={skill} className="text-sm text-[#b5b5bf]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="scroll-mt-20 border-t border-white/[0.08] bg-[#101014] px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium text-violet-300">THINGS I HAVE WORKED ON</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Selected Projects
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-[#a9a9b4]">
            A couple of projects from my academic journey. Each one has been an
            opportunity to explore ideas, work with technology, and learn
            something new.
          </p>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.number}
                className="rounded-2xl border border-white/[0.08] bg-[#19191d] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-violet-300">{project.type}</span>
                  <span className="text-sm text-[#777783]">{project.number}</span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold leading-snug text-white">
                  {project.title}
                </h3>
                <p className="mt-5 leading-8 text-[#b5b5bf]">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-violet-300/20 bg-violet-300/[0.06] px-3 py-1.5 text-xs text-violet-200"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
      >
        <p className="text-sm font-medium text-violet-300">WORK AND LEADERSHIP</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Experience
        </h2>

        <div className="mt-12">
          {experiences.map((experience) => (
            <article
              key={experience.title + experience.organization}
              className="grid gap-4 border-t border-white/15 py-8 md:grid-cols-[220px_1fr]"
            >
              <div>
                <p className="text-sm text-violet-300">{experience.period}</p>
                <p className="mt-2 text-sm text-[#858591]">{experience.type}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{experience.title}</h3>
                <p className="mt-1 text-[#d0d0d8]">{experience.organization}</p>
                <p className="mt-4 max-w-3xl leading-8 text-[#b5b5bf]">
                  {experience.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ACTIVITIES */}
      <section
        id="activities"
        className="scroll-mt-20 border-t border-white/[0.08] bg-[#101014] px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium text-violet-300">OUTSIDE THE CLASSROOM</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Experiences & Involvement
          </h2>
          <div className="mt-12 grid gap-7 sm:grid-cols-2">
            {activities.map((activity) => (
              <article
                key={activity.title}
                className="border-t border-white/15 pt-5"
              >
                <h3 className="text-lg font-semibold text-white">{activity.title}</h3>
                <p className="mt-3 leading-7 text-[#b5b5bf]">{activity.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RESUME */}
      <section
        id="resume"
        className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="rounded-2xl border border-white/10 bg-[#19191d] p-7 sm:p-10">
          <p className="text-sm font-medium text-violet-300">WANT TO KNOW MORE?</p>
          <div className="mt-4 grid gap-7 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                My Resume
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#b5b5bf]">
                My resume includes my education, work experience, leadership,
                skills, and other experiences.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={resumePath}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-violet-300 px-5 py-3 font-medium text-[#111018] transition hover:bg-violet-200"
              >
                View Resume ↗
              </a>
              <a
                href={resumePath}
                download="Anamul_Islam_Resume.pdf"
                className="rounded-lg border border-white/20 px-5 py-3 font-medium text-white transition hover:border-violet-300"
              >
                Download PDF ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-white/[0.08] bg-[#101014] px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium text-violet-300">SAY HELLO</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Always happy to meet, learn, and exchange ideas.
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-[#b5b5bf]">
            If you have an interesting idea, an opportunity, or simply want to
            have a conversation, feel free to reach out. I&apos;m always open
            to meaningful connections.
          </p>
          <a
            href="mailto:contact.islamanamul@gmail.com"
            className="mt-8 inline-block break-all text-lg text-violet-300 underline underline-offset-8 transition hover:text-white"
          >
            contact.islamanamul@gmail.com ↗
          </a>
          <div className="mt-10 flex flex-wrap gap-7 text-sm text-[#b5b5bf]">
            <a
              href="https://github.com/anamulislam202409010064"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/islam-anamul/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn ↗
            </a>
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

          <p className="text-xs text-[#777783]">Made with care by Anamul.</p>
        </div>
      </footer>
    </main>
  );
}