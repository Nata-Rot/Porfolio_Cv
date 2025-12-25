
import React from "react";
import { FaReact, FaAngular, FaPython, FaJava, FaPhp, FaHtml5, FaCss3Alt, FaNodeJs, FaGitAlt, FaWordpress, FaFigma, FaBootstrap, FaVuejs, FaMicrosoft, FaDatabase } from "react-icons/fa";
import { SiCsharp, SiDotnet, SiJavascript, SiTypescript, SiTailwindcss, SiPostgresql, SiMysql, SiMongodb, SiAzuredevops, SiAdobe, SiVisualstudio, SiPostman, SiScrumalliance } from "react-icons/si";

const skills = {
  es: [
    { name: "C#", icon: <SiCsharp className="text-blue-700" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
    { name: "Angular", icon: <FaAngular className="text-red-600" /> },
    { name: "Python", icon: <FaPython className="text-blue-400" /> },
    { name: "Java", icon: <FaJava className="text-orange-700" /> },
    { name: "Visual Basic", icon: <SiVisualstudio className="text-indigo-700" /> },
    { name: "PHP", icon: <FaPhp className="text-indigo-400" /> },
    { name: ".NET Core", icon: <SiDotnet className="text-purple-700" /> },
    { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
    { name: "Vue.js", icon: <FaVuejs className="text-green-500" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500" /> },
    { name: "Next.js", icon: <FaReact className="text-black" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-sky-400" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
    { name: "SQL Server", icon: <FaDatabase className="text-red-700" /> },
    { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
    { name: "Postgresql", icon: <SiPostgresql className="text-blue-800" /> },
    { name: "Microsoft Azure (Power Automate, Power Apps, etc.)", icon: <FaMicrosoft className="text-blue-700" /> },
    { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
    { name: "Visual Studio", icon: <SiVisualstudio className="text-indigo-700" /> },
    { name: "Figma", icon: <FaFigma className="text-pink-500" /> },
    { name: "Adobe", icon: <SiAdobe className="text-red-500" /> },
    { name: "WordPress", icon: <FaWordpress className="text-blue-900" /> },
    { name: "Automatización", icon: <SiAzuredevops className="text-blue-500" /> },
    { name: "Postman", icon: <SiPostman className="text-orange-400" /> },
    { name: "Scrum", icon: <SiScrumalliance className="text-yellow-700" /> },
    { name: "Agile", icon: <span className="text-green-700 font-bold">Agile</span> },
  ],
  en: [
    { name: "C#", icon: <SiCsharp className="text-blue-700" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
    { name: "Angular", icon: <FaAngular className="text-red-600" /> },
    { name: "Python", icon: <FaPython className="text-blue-400" /> },
    { name: "Java", icon: <FaJava className="text-orange-700" /> },
    { name: "Visual Basic", icon: <SiVisualstudio className="text-indigo-700" /> },
    { name: "PHP", icon: <FaPhp className="text-indigo-400" /> },
    { name: ".NET Core", icon: <SiDotnet className="text-purple-700" /> },
    { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
    { name: "Vue.js", icon: <FaVuejs className="text-green-500" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500" /> },
    { name: "Next.js", icon: <FaReact className="text-black" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-sky-400" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
    { name: "SQL Server", icon: <FaDatabase className="text-red-700" /> },
    { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
    { name: "Postgresql", icon: <SiPostgresql className="text-blue-800" /> },
    { name: "Microsoft Azure (Power Automate, Power Apps, etc.)", icon: <FaMicrosoft className="text-blue-700" /> },
    { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
    { name: "Visual Studio", icon: <SiVisualstudio className="text-indigo-700" /> },
    { name: "Figma", icon: <FaFigma className="text-pink-500" /> },
    { name: "Adobe", icon: <SiAdobe className="text-red-500" /> },
    { name: "WordPress", icon: <FaWordpress className="text-blue-900" /> },
    { name: "Automation", icon: <SiAzuredevops className="text-blue-500" /> },
    { name: "Postman", icon: <SiPostman className="text-orange-400" /> },
    { name: "Scrum", icon: <SiScrumalliance className="text-yellow-700" /> },
    { name: "Agile", icon: <span className="text-green-700 font-bold">Agile</span> },
  ]
};

interface SkillsProps {
  lang?: string;
}

const sectionTitle = {
  es: "Habilidades",
  en: "Skills"
};

export default function Skills({ lang = "es" }: SkillsProps) {
  const skillsList = skills[lang as "es" | "en"];
  const title = sectionTitle[lang as "es" | "en"];
    return (
      <section className="card">
        <h3 className="section-title">{title}</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skillsList.map((skill, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center p-2 rounded-lg bg-[#f1f5f9] dark:bg-[#23243a] shadow">
              <span className="text-2xl mb-1">{skill.icon}</span>
              <span className="text-xs font-semibold text-indigo-500 dark:text-indigo-300 text-center">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>
    );
}
