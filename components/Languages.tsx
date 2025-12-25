import React from "react";

interface LanguagesProps {
  lang?: string;
}

const langText = {
  es: {
    title: "Idiomas",
    spanish: "Español:",
    spanishLevel: "Nativo",
    english: "Inglés:",
    englishLevel: "Básico"
  },
  en: {
    title: "Languages",
    spanish: "Spanish:",
    spanishLevel: "Native",
    english: "English:",
    englishLevel: "Basic"
  }
};

export default function Languages({ lang = "es" }: LanguagesProps) {
  const t = langText[lang as "es" | "en"];
  return (
    <section className="card">
      <h3 className="section-title">{t.title}</h3>
      <ul className="space-y-2">
        <li>
          <span className="font-bold text-pink-500 dark:text-pink-300">{t.spanish}</span> <span className="text-gray-700 dark:text-gray-200">{t.spanishLevel}</span>
        </li>
        <li>
          <span className="font-bold text-blue-500 dark:text-blue-300">{t.english}</span> <span className="text-gray-700 dark:text-gray-200">{t.englishLevel}</span>
        </li>
      </ul>
    </section>
  );
}
