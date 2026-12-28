"use client";

import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiCodeigniter,
  SiMysql,
  SiPostman,
  SiGit,
  SiDocker,
  SiKubernetes,
  SiFigma,
  SiCanva,
} from "react-icons/si";

export default function Skills() {
  const techStack = [
    { name: "HTML", icon: SiHtml5, color: "#E34F26" },
    { name: "CSS", icon: SiCss, color: "#1572B6" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },

    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#111827" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },

    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "Express.js", icon: SiExpress, color: "#111827" },
    { name: "PHP", icon: SiPhp, color: "#777BB4" },
    { name: "CodeIgniter", icon: SiCodeigniter, color: "#EE4623" },

    { name: "MySQL", icon: SiMysql, color: "#4479A1" },

    { name: "Git", icon: SiGit, color: "#F05032" },
    { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },

    { name: "Figma", icon: SiFigma, color: "#F24E1E" },
    { name: "Canva", icon: SiCanva, color: "#00C4CC" },
  ];

  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-6 lg:px-30 mt-10 mb-35 lg:mt-0 bg-[#0f2e51]"
    >
      <h2
        className="text-3xl lg:text-4xl text-[#ffffff] mb-1"
        style={{ fontFamily: "'Anton', sans-serif" }}
      >
        Tech & Tools
      </h2>
      <p className="text-xs lg:text-base text-[#b4dbdc] mb-5">
        Technologies and tools I actively use and learn
      </p>

      <motion.div
        className="
          grid
          grid-cols-4
          lg:grid-cols-[repeat(5,92px)]
          md:grid-cols-[repeat(5,92px)]
          gap-3
        "
      >
        {techStack.map((skill, idx) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.03 }}
              className="
                bg-white
                w-[92px]
                min-h-[88px]
                rounded-md
                shadow-sm
                flex flex-col items-center justify-center gap-1
                hover:-translate-y-0.5 hover:shadow-md
                transition-all
              "
              title={skill.name}
            >
              <Icon
                className="text-3xl"
                style={{ color: skill.color }}
                aria-hidden="true"
              />
              <span className="w-full px-1 text-center text-[10px] font-semibold leading-tight text-[#0f2e51]">
                {skill.name}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
