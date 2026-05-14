import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const frontendSkills = [
    {
      name: "React",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "JavaScript",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      name: "CSS3",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
      name: "Tailwind",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
      name: "HTML5",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
  ];

  const backendSkills = [
    {
      name: "Node.js",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "MongoDB",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    },
    {
      name: "Express.js",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    },
    {
      name: "JWT",
      img: "https://cdn-icons-png.flaticon.com/512/2991/2991148.png",
    },
  ];

  const tools = [
    {
      name: "Git",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
      name: "GitHub",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    },
    {
      name: "VS Code",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    },
    {
      name: "Postman",
      img: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg",
    },
    {
      name: "Figma",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    },
  ];

  const hobbies = ["Coding", "Gaming", "Traveling"];

  const SkillCard = ({ title, items, color }) => (
    <div className="rounded-xl p-5 border border-white/10 bg-white/5 hover:-translate-y-1 transition-all">
      <h3 className="text-xl font-bold mb-4">{title}</h3>

      <div className="flex flex-wrap gap-5 justify-center">
        {items.map((tech, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center gap-2 hover:scale-110 transition-transform"
          >
            <img
              src={tech.img}
              alt={tech.name}
              loading="lazy"
              className="w-12 h-12 object-contain"
            />
            <span className={`text-sm ${color}`}>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section
      id="about"
      className="min-h-screen w-full flex items-center justify-center py-20 px-4 bg-black"
    >
      <RevealOnScroll>
        <div className="w-full max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>

          {/* Main Card */}
          <div className="rounded-xl p-6 border border-white/10 bg-white/5">
            <p className="text-gray-300 mb-8">
              Skilled in building responsive web apps using modern technologies.
              Always learning and improving development skills.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SkillCard
                title="Frontend"
                items={frontendSkills}
                color="text-blue-400"
              />
              <SkillCard
                title="Backend"
                items={backendSkills}
                color="text-green-400"
              />
            </div>

            <div className="mt-6">
              <SkillCard
                title="Tools & Platforms"
                items={tools}
                color="text-gray-300"
              />
            </div>
          </div>

          {/* Education + Work */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 text-left">
            <div className="p-6 rounded-xl border border-white/10 bg-white/5">
              <h3 className="text-xl font-bold mb-4">🏫 Education</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  <strong>Class 12 Computer Engineering</strong> – B.R.S.S
                  (2022–Present)
                </li>
                <li>
                  Web Development, Basic ML, Programming fundamentals
                </li>
                <li>Participated in coding projects and competitions</li>
              </ul>
            </div>

            <div className="p-6 rounded-xl border border-white/10 bg-white/5">
              <h3 className="text-xl font-bold mb-4">🏢 Experience</h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h4 className="font-semibold">Personal Projects</h4>
                  <p>Built web apps like calculators, UI clones, and dashboards.</p>
                </div>
                <div>
                  <h4 className="font-semibold">Team Projects</h4>
                  <p>Worked on frontend and API integration in group work.</p>
                </div>
                <div>
                  <h4 className="font-semibold">Freelance Practice</h4>
                  <p>Created small business websites and automation tools.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hobbies */}
    <div className="p-6 rounded-2xl border border-white/10 bg-white/5 mt-8 hover:border-purple-500/30 transition-all duration-300">

  {/* Header */}
  <div className="flex items-center gap-2 mb-5">
    <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
    <h3 className="text-xl font-bold">Hobbies & Interests</h3>
  </div>

  {/* Hobbies grid */}
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

    {hobbies.map((hobby, i) => (
      <div
        key={i}
        className="group relative px-4 py-3 rounded-xl bg-black/20 border border-white/10 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all duration-300 overflow-hidden"
        style={{ animationDelay: `${i * 80}ms` }}
      >
        {/* glow effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-purple-500/10 to-transparent transition" />

        {/* text */}
        <span className="relative text-sm text-gray-300 group-hover:text-white transition font-medium">
          {hobby}
        </span>
      </div>
    ))}

  </div>
</div>
        </div>
      </RevealOnScroll>
    </section>
  ); 
};