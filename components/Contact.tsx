import React from "react";
import { Mail, Phone, MapPin, Github } from "lucide-react";

interface ContactProps {
  lang?: string;
}


const contactText = {
  es: {
    title: "Contacto",
    location: "Bogotá, Colombia",
    github: "Ver GitHub",
    whatsapp: "Enviar WhatsApp"
  },
  en: {
    title: "Contact",
    location: "Bogotá, Colombia",
    github: "View GitHub",
    whatsapp: "Send WhatsApp"
  }
};

export default function Contact({ lang = "es" }: ContactProps) {
  const t = contactText[lang as "es" | "en"];
  return (
    <section className="card">
      <h3 className="section-title">{t.title}</h3>
      <ul className="space-y-2">
        <li className="flex items-center gap-2">
          <Phone className="w-5 h-5 text-pink-400 dark:text-pink-200" />
          <a href="https://wa.me/573123878521" target="_blank" rel="noopener noreferrer" className="underline hover:text-green-500 dark:hover:text-green-300">
            +57 312 387 8521
          </a>
          <span className="text-xs text-gray-500 dark:text-gray-300 ml-2">(<a href="https://wa.me/573123878521" target="_blank" rel="noopener noreferrer" className="underline hover:text-green-500 dark:hover:text-green-300">{t.whatsapp}</a>)</span>
        </li>
        <li className="flex items-center gap-2"><Mail className="w-5 h-5 text-blue-400 dark:text-blue-200" /> <span className="text-gray-700 dark:text-gray-200">natalipacheco2012@gmail.com</span></li>
        <li className="flex items-center gap-2"><MapPin className="w-5 h-5 text-purple-400 dark:text-purple-200" /> <span className="text-gray-700 dark:text-gray-200">{t.location}</span></li>
        <li className="flex items-center gap-2">
          <Github className="w-5 h-5 text-indigo-400 dark:text-indigo-200" />
          <a href="https://github.com/Nata-Rot" target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-500 dark:hover:text-indigo-300">
            github.com/Nata-Rot
          </a>
          <span className="text-xs text-gray-500 dark:text-gray-300 ml-2">(<a href="https://github.com/Nata-Rot" target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-500 dark:hover:text-indigo-300">{t.github}</a>)</span>
        </li>
      </ul>
    </section>
  );
}
