import type { Text } from "./i18n";

/** Proyecto personal destacado. Captura de 1280 × 800 en public/proyectos. */
export const project: { name: string; url: string; image: string; text: Text; features: Text[] } = {
  name: "Bitandes",
  url: "https://bitandes-solutions.vercel.app/",
  image: "/proyectos/bitandes.jpg",
  text: {
    es: "Mi sitio de servicios de software para empresas: muestra en qué puedo ayudar, permite calcular un presupuesto y contactarme directamente.",
    en: "My software services site for businesses: it shows how I can help, lets visitors estimate a budget, and puts them in direct contact with me.",
  },
  features: [
    { es: "Calculadora de presupuesto", en: "Budget calculator" },
    { es: "Chat de contacto", en: "Contact chat" },
    { es: "Español e inglés", en: "Spanish and English" },
    { es: "Colores personalizables", en: "Customizable colors" },
  ],
};
