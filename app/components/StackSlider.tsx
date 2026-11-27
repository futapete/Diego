"use client";

const techStack = [
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Vue.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" },
  { name: "Tailwind CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Laravel", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
  { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Express.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", invert: true },
  { name: "Electron", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg" },
  { name: "MySQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "SQLite", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" },
  { name: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "REST API", src: "https://cdn.jsdelivr.net/npm/@mdi/svg@7.4.47/svg/api.svg", invert: true },
  { name: "PHP", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", invert: true },
  { name: "CodeIgniter", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/codeigniter/codeigniter-plain.svg" },
  { name: "HTML5", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "GitHub", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", invert: true },
];

export const techCount = techStack.length;

export function StackSlider() {
  return (
    <div className="stack-slider flex w-full items-center justify-start overflow-hidden">
      <div className="stack-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-3 pr-3" aria-hidden={copy === 1}>
            {techStack.map((tech) => (
              <div key={`${copy}-${tech.name}`} className="flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-2 text-center">
                <span className="flex h-8 w-8 items-center justify-center">
                  <img src={tech.src} alt="" className={`h-8 w-8 object-contain ${tech.invert ? "dark:invert" : ""}`} />
                </span>
                <span className="px-1 text-[11px] leading-tight font-medium tracking-tight text-zinc-500">{tech.name}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
