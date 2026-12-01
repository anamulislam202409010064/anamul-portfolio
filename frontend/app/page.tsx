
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
    skills: ["Git", "GitHub", "VS Code", "Figma", "XAMPP", "MATLAB", "AutoCAD"],
  },
  {
    title: "Other Tools",
    skills: ["Microsoft Office", "Canva", "NI Multisim", "Proteus", "NI LabVIEW"],
  },
];

const projects = [
  {
    number: "01",
    type: "Academic Project · 2023",
    title: "Optimizing Software Performance Using Machine Learning",
    description:
      "An academic project exploring predictive models, Python, TensorFlow, and optimization techniques to investigate software performance.",
    technologies: ["Python", "TensorFlow", "Machine Learning"],
  },
  {
    number: "02",
    type: "Academic Project",
    title: "Hotel Management & Booking System",
    description:
      "A bachelor-level project focused on a hotel management and booking system, with planned role-based workflows for administrators, staff, and managers.",
    technologies: ["Software Engineering", "Web Application", "Database"],
  },
];

const experiences = [
  {
    period: "2024 – Present",
    type: "Work Experience",
    title: "Junior Executive",
    organization: "Aotrek Tourism Limited",
    description:
      "Working across marketing strategy, market research, client relationships, promotional activities, social media, and sales-related analysis.",
  },
  {
    period: "Previous Leadership Role",
    type: "Student Leadership",
    title: "Vice President",
    organization: "BYAM · City University Malaysia Chapter",
    description:
      "Contributed to student representation, student welfare initiatives, institutional dialogue, and intercultural collaboration.",
  },
  {
    period: "2023",
    type: "Internship",
    title: "Intern",
    organization: "DPDC",
    description:
      "Gained exposure to electrical distribution systems and equipment, including transformers, motors, feeders, circuit breakers, and protection systems.",
  },
];

const activities = [
  {
    title: "International Volunteering",
    description:
      "Participated as an international volunteer in various international programs and initiatives.",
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

export default function Home()  {
  return (
    <main className="min-h-screen bg-[#101110] text-[#e9e9e5]">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#101110]/95 backdrop-blur-md">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
        >
          <a
            href="#home"
            className="text-xl font-semibold tracking-tight text-white"
          >
            Anamul Islam<span className="text-[#a6c9bd]">.</span>
          </a>

          {/* Desktop menu */}
          <div className="hidden items-center gap-5 text-sm text-[#b5b8b3] xl:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile menu */}
          <details className="relative xl:hidden">
            <summary className="cursor-pointer list-none rounded-md border border-white/15 px-4 py-2 text-sm text-white [&::-webkit-details-marker]:hidden">
              Menu +
            </summary>

            <div className="absolute right-0 top-full mt-3 w-64 rounded-lg border border-white/10 bg-[#191b19] p-3 shadow-xl">
              <div className="flex flex-col">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="rounded-md px-3 py-3 text-sm text-[#c4c7c2] hover:bg-white/[0.05] hover:text-white"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </details>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="mb-8 text-sm text-[#a6c9bd]">
              Software Engineering student · Kuala Lumpur, Malaysia
            </p>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
              Technology is what I study.
              <span className="mt-2 block text-[#a6c9bd]">
                People and experiences are what shape me.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#b8bbb6] sm:text-lg">
              Hello, I&apos;m Anamul Islam. I&apos;m a Bangladeshi Software
              Engineering student in Malaysia, interested in technology,
              leadership, and the experiences that help us understand the world
              a little better.
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-[#b8bbb6]">
              I enjoy learning new things, working with people from different
              backgrounds, and exploring ideas that can make a difference.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-md bg-[#a6c9bd] px-6 py-3 font-medium text-[#101110] transition hover:bg-[#bdd8ce]"
              >
                See my projects
              </a>

              <a
                href="#contact"
                className="rounded-md border border-white/20 px-6 py-3 font-medium text-white transition hover:border-[#a6c9bd] hover:text-[#a6c9bd]"
              >
                Get in touch
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#929690]">
              <a
                href="https://github.com/anamulislam202409010064"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/islam-anamul/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                LinkedIn ↗
              </a>
              <a href={resumePath} target="_blank" rel="noreferrer" className="hover:text-white">
                Resume ↗
              </a>
            </div>
          </div>

          {/* PROFILE PHOTO */}
          <div className="mx-auto w-full max-w-md lg:ml-auto">
            <div className="overflow-hidden rounded-2xl bg-[#1b1d1b]">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/anamul-profile.png"
                  alt="Anamul Islam"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-sm text-[#929690]">
              <span>Based in Kuala Lumpur</span>
              <span>Bangladesh · Malaysia</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-24 border-t border-white/[0.08] bg-[#171917] px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm text-[#a6c9bd]">A little about me</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Not just a student. Still figuring things out.
              </h2>
            </div>

            <div className="space-y-6 text-base leading-8 text-[#b8bbb6]">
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

          {/* VALUES */}
          <div className="mt-20 border-t border-white/[0.08] pt-10">
            <p className="text-sm text-[#a6c9bd]">Things I care about</p>

            <div className="mt-7 flex flex-wrap gap-3">
              {values.map((value) => (
                <span
                  key={value}
                  className="rounded-md border border-white/10 px-4 py-2.5 text-sm text-[#d1d4ce]"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>

          {/* ANAMULFIED */}
          <div className="mt-20 border-t border-white/[0.08] pt-10">
            <p className="text-sm text-[#a6c9bd]">A personal project</p>

            <h3 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Anamul<span className="text-[#a6c9bd]">fied</span>
            </h3>

            <p className="mt-4 text-lg text-[#d1d4ce]">
              Real experiences. Honest lessons. Your next step.
            </p>

            <div className="mt-7 max-w-3xl space-y-5 text-base leading-8 text-[#b8bbb6]">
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

            <p className="mt-8 text-[#a6c9bd]">
              Welcome to Anamulfied.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="max-w-2xl">
          <p className="text-sm text-[#a6c9bd]">What I&apos;ve been learning</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Skills & tools
          </h2>
          <p className="mt-5 leading-8 text-[#b8bbb6]">
            These are technologies and tools I have studied, used, or explored
            through academic learning and practical work. I&apos;m still
            developing my skills and learning more as I go.
          </p>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="border-t border-white/15 pt-5">
              <h3 className="text-base font-medium text-white">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3">
                {group.skills.map((skill) => (
                  <span key={skill} className="text-sm text-[#b8bbb6]">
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
        className="scroll-mt-24 border-t border-white/[0.08] bg-[#171917] px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm text-[#a6c9bd]">Things I&apos;ve worked on</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Selected projects
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-[#b8bbb6]">
            A couple of projects from my academic journey. Each one has been an
            opportunity to explore ideas, work with technology, and learn
            something new.
          </p>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.number}
                className="border-t border-white/15 pt-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-[#a6c9bd]">{project.type}</span>
                  <span className="text-sm text-[#777d76]">{project.number}</span>
                </div>

                <h3 className="mt-5 text-2xl font-medium leading-snug text-white">
                  {project.title}
                </h3>

                <p className="mt-5 leading-8 text-[#b8bbb6]">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="text-sm text-[#a6c9bd]">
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
        className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24"
      >
        <p className="text-sm text-[#a6c9bd]">Work and leadership</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Experience
        </h2>

        <div className="mt-12 space-y-0">
          {experiences.map((experience, index) => (
            <article
              key={experience.title + experience.organization}
              className="grid gap-4 border-t border-white/15 py-8 md:grid-cols-[220px_1fr]"
            >
              <div>
                <p className="text-sm text-[#a6c9bd]">{experience.period}</p>
                <p className="mt-2 text-sm text-[#858a84]">{experience.type}</p>
              </div>

              <div>
                <h3 className="text-xl font-medium text-white">
                  {experience.title}
                </h3>
                <p className="mt-1 text-[#d0d3cd]">{experience.organization}</p>
                <p className="mt-4 max-w-3xl leading-8 text-[#b8bbb6]">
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
        className="scroll-mt-24 border-t border-white/[0.08] bg-[#171917] px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm text-[#a6c9bd]">Outside the classroom</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Experiences & involvement
          </h2>

          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {activities.map((activity) => (
              <article key={activity.title} className="border-t border-white/15 pt-5">
                <h3 className="text-lg font-medium text-white">{activity.title}</h3>
                <p className="mt-3 leading-7 text-[#b8bbb6]">
                  {activity.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RESUME */}
      <section
        id="resume"
        className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="border-y border-white/15 py-10 sm:py-14">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm text-[#a6c9bd]">Want to know more?</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                My resume
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#b8bbb6]">
                My resume includes my education, work experience, leadership,
                skills, and other experiences.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={resumePath}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-[#a6c9bd] px-6 py-3 font-medium text-[#101110] hover:bg-[#bdd8ce]"
              >
                View resume ↗
              </a>
              <a
                href={resumePath}
                download="Anamul_Islam_Resume.pdf"
                className="rounded-md border border-white/20 px-6 py-3 font-medium text-white hover:border-[#a6c9bd] hover:text-[#a6c9bd]"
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
        className="scroll-mt-24 border-t border-white/[0.08] bg-[#171917] px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm text-[#a6c9bd]">Say hello</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Always happy to meet, learn, and exchange ideas.
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-[#b8bbb6]">
            If you have an interesting idea, an opportunity, or simply want to
            have a conversation, feel free to reach out. I&apos;m always open
            to meaningful connections.
          </p>

          <a
            href="mailto:contact.islamanamul@gmail.com"
            className="mt-8 inline-block text-lg text-[#a6c9bd] underline underline-offset-8 transition hover:text-white"
          >
            contact.islamanamul@gmail.com ↗
          </a>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#b8bbb6]">
            <a
              href="https://github.com/anamulislam202409010064"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/islam-anamul/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-[#858a84] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Anamul Islam. All rights reserved.</p>

          <div className="flex flex-col gap-1">
            <LiveDateTime />
            <p>Kuala Lumpur, Malaysia</p>
          </div>

          <p>Made with care by Anamul.</p>
        </div>
      </footer>
    </main>
  );
}
