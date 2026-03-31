const projects = [
  {
    title: "AgriAI — AI-Powered Agricultural Insights",
    stack: "Next.js • Tailwind CSS • Vercel",
    href: "https://kris-hinova.vercel.app/",
    points: [
      "Built an AI-driven platform to deliver actionable insights for farmers",
      "Optimized frontend performance for fast load times and smooth interactions",
    ],
  },
  {
    title: "College Resource Platform",
    stack: "Full Stack • Web Platform",
    href: "https://www.mmmut.xyz/",
    points: [
      "Developed a centralized platform for accessing academic and campus resources",
      "Built as a scalable system to support continuous content expansion",
    ],
  },
  {
    title: "AI Resume Optimizer",
    stack: "React • Python • FastAPI",
    href: "#",
    points: [
      "Engineered an ATS-focused resume optimization tool using AI",
      "Integrated FastAPI backend with React frontend for seamless interaction",
    ],
  },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/GovindSharma0708" },
  { label: "X", href: "https://x.com/sharma070815" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/govind-sharma-b44a1232b",
  },
];

export default function HomePage() {
  return (
    <div>
      <header className="fixed inset-x-0 top-0 z-10 border-b border-zinc-900/80 bg-black/80 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-6 py-4">
          <nav className="flex items-center justify-between">
            <a
              href="#home"
              className="text-sm font-semibold tracking-tight text-zinc-100"
            >
              Govind.
            </a>
            <ul className="flex items-center gap-5 text-sm text-zinc-400">
              <li>
                <a href="#work" className="transition hover:text-zinc-100">
                  Work
                </a>
              </li>
              <li>
                <a href="#projects" className="transition hover:text-zinc-100">
                  Projects
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-zinc-100">
                  About
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-4xl flex-col px-6 pb-24 pt-28">
        <section id="home" className="scroll-mt-24">
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
            Portfolio
          </p>
          <h1 className="mt-4 max-w-4xl text-left text-5xl font-extrabold leading-[1.05] tracking-tight text-zinc-100 md:text-7xl">
            Full Stack Developer crafting focused, high-performance products.
          </h1>
          <p className="mt-8 max-w-2xl text-left text-lg leading-relaxed text-zinc-400 md:text-xl">
            Clean code, strong UI, and practical engineering decisions.
          </p>
        </section>

        <section id="work" className="scroll-mt-24 pt-28">
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
            Work
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 md:text-4xl">
            Experience
          </h2>
          <ul className="mt-8 space-y-10">
            <li>
              <h3 className="flex items-center justify-between text-xl text-zinc-100">
                {/* LEFT SIDE */}
                <span>
                  <span className="font-semibold">Full-Stack Developer</span>
                  <span className="ml-2 font-normal text-zinc-400">
                    at Indigle
                  </span>
                </span>

                {/* RIGHT SIDE */}
                <span className="text-sm font-normal text-zinc-500">
                  July 2024 – Present
                </span>
              </h3>

              <p className="mt-3 max-w-3xl text-base leading-8 text-zinc-400">
                Building scalable web features with React, Node.js, and
                API-first architecture while keeping performance and usability
                as first-class priorities.
              </p>
            </li>
            <li>
              <h3 className="flex items-center justify-between text-xl text-zinc-100">
                {/* LEFT SIDE */}
                <span>
                  <span className="font-semibold">Freelance Developer</span>
                </span>

                {/* RIGHT SIDE */}
                <span className="text-sm font-normal text-zinc-500">
                  May 2025 – Present
                </span>
              </h3>

              <p className="mt-3 max-w-3xl text-base leading-8 text-zinc-400">
                Building and delivering custom web applications using React and
                Node.js, focusing on performance, scalability, and clean user
                experience. Collaborating with clients to translate business
                needs into reliable, production-ready solutions.
              </p>
            </li>
          </ul>
        </section>

        <section id="projects" className="scroll-mt-24 pt-28">
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
            Projects
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 md:text-4xl">
            Selected Builds
          </h2>

          <ul className="mt-8 space-y-10">
            {projects.map((project) => (
              <li key={project.title} className="group">
                {/* Title */}
                <h3 className="text-2xl font-semibold text-zinc-100 transition group-hover:opacity-85">
                  {project.title}
                </h3>

                {/* Points */}
                <ul className="mt-3 space-y-2 text-base text-zinc-400 group-hover:text-zinc-300">
                  {project.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-zinc-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack */}
                <p className="mt-3 text-sm text-zinc-500">{project.stack}</p>

                {/* Link */}
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm text-zinc-300 underline underline-offset-4 transition hover:text-zinc-100"
                >
                  View Project
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="scroll-mt-24 pt-28">
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
            About
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 md:text-4xl">
            About Me
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-300 md:text-lg">
            I am Govind, a developer who likes building minimal products that
            feel smooth and dependable in real use. I care deeply about writing
            maintainable code, shipping practical features fast, and creating
            interfaces that stay clear even as complexity grows.
          </p>
        </section>

        <section id="contact" className="scroll-mt-24 pt-28">
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
            Connect
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-100 md:text-4xl">
            Find Me Online
          </h2>
          <p className="mt-6 text-base leading-8 text-zinc-400">
            Email:{" "}
            <a
              className="underline underline-offset-4 hover:text-zinc-200"
              href="mailto:govindsharma22277@gmail.com"
            >
              govindsharma22277@gmail.com
            </a>
          </p>
          <ul className="mt-6 flex flex-wrap gap-5 text-base text-zinc-300">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-4 transition hover:underline hover:text-zinc-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
