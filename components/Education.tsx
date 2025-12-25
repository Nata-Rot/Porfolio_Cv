import React from "react";

interface EducationProps {
  lang?: string;
}

const educationText = {
  es: {
    title: "Educación",
    ecci: "Ingeniería de Sistemas (2019 - 2024)",
    ecci2: "Tecnología en Desarrollo de Software (2014 - 2017)",
    sena: "Tecnología en Redes",
    sena2: "Técnico en Sistemas"
  },
  en: {
    title: "Education",
    ecci: "Systems Engineering (2019 - 2024)",
    ecci2: "Software Development Technology (2014 - 2017)",
    sena: "Network Technology",
    sena2: "Systems Technician"
  }
};

export default function Education({ lang = "es" }: EducationProps) {
  const t = educationText[lang as "es" | "en"];
  return (
    <section className="card">
      <h3 className="section-title">{t.title}</h3>
      <ul className="space-y-2">
        <li>
          <span className="font-bold text-indigo-500 dark:text-indigo-300">UNIVERSIDAD ECCI</span> <br />
          <span className="text-gray-700 dark:text-gray-200">{t.ecci}</span> <br />
          <span className="text-gray-700 dark:text-gray-200">{t.ecci2}</span>
        </li>
        <li>
          <span className="font-bold text-purple-500 dark:text-purple-300">SENA</span> <br />
          <span className="text-gray-700 dark:text-gray-200">{t.sena}</span> <br />
          <span className="text-gray-700 dark:text-gray-200">{t.sena2}</span>
        </li>
      </ul>
    </section>
  );
}
