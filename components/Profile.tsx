import React from "react";
import { TypeAnimation } from "react-type-animation";
import { Sun, Moon, Globe } from "lucide-react";

interface ProfileProps {
  theme?: string;
  toggleTheme?: () => void;
  lang?: string;
  toggleLang?: () => void;
}

const profileText = {
  es: {
    name: "PACHECO NATALI",
    summary: "Desarrolladora Full Stack con más de 4 años de experiencia en el diseño e implementación de soluciones tecnológicas escalables. Experta en desarrollo web con tecnologías como .NET Core, C#, React.js, Angular, SQL Server, Azure, y automatización con herramientas como Power Automate. Enfocada en mejorar procesos empresariales mediante la creación de sistemas eficientes, seguros y mantenibles.",
    animation: ["Full Stack Developer", 2000, "Desarrolladora de Software", 2000, "Ingeniera de Sistemas", 2000],
  },
  en: {
    name: "NATALI PACHECO",
    summary: "Full Stack Developer with over 4 years of experience designing and implementing scalable technology solutions. Expert in web development with technologies such as .NET Core, C#, React.js, Angular, SQL Server, Azure, and automation with tools like Power Automate. Focused on improving business processes by creating efficient, secure, and maintainable systems.",
    animation: ["Full Stack Developer", 2000, "Software Engineer", 2000, "Systems Engineer", 2000],
  }
};

export default function Profile({ theme, toggleTheme, lang = "es", toggleLang }: ProfileProps) {
  const t = profileText[lang as "es" | "en"];
  return (
    <section className="card flex flex-col items-center text-center relative">
      <TypeAnimation
        sequence={t.animation}
        wrapper="span"
        speed={50}
        style={{ fontSize: '1.2em', display: 'inline-block', color: theme === 'dark' ? '#f8fafc' : '#22223b', fontWeight: 600 }}
        repeat={Infinity}
      />
      <p className={`mt-4 max-w-xl mx-auto ${theme === 'dark' ? 'text-white' : 'text-gray-900'} text-base font-medium`}>
        {t.summary}
      </p>
    </section>
  );
}
