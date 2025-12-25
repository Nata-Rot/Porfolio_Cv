import React from "react";

interface ExperienceProps {
  lang?: string;
}

const experiences = {
  es: [
    {
      company: "Expocredit Financial Group",
      role: "Full Stack Developer",
      date: "Ago. 2023 - Actualidad",
      description: [
        "Desarrollo y mantenimiento de sistemas informáticos financieros.",
        "Creación de nuevos módulos para automatización de procesos.",
        "Administración de infraestructura en la nube con Azure.",
        "Uso de tecnologías como .NET C#, JavaScript, Swagger, Arquitectura hexagonal, Angular, SQL Server, Postgresql, Postman, principios SOLID y Python."
      ]
    },
    {
      company: "Multisponsor SAS",
      role: "Frontend Developer",
      date: "Abr. 2022 - Ago. 2023",
      description: [
        "Implementación de arquitectura MVC, integración de versiones, y control de calidad.",
        "Desarrollo de sitios web para agencias de publicidad.",
        "Creación de catálogos virtuales, campañas publicitarias y correos HTML.",
        "Tecnologías: HTML5, CSS, JavaScript, Bootstrap, Next.js, Angular, React, Vue, WordPress."
      ]
    },
    {
      company: "Merkaorgánico Natural SAS",
      role: "Backend Developer",
      date: "Nov. 2021 - Abr. 2022",
      description: [
        "Automatización de procesos empresariales con enfoque en IA.",
        "Configuración de infraestructura básica para soluciones RPA y Machine Learning.",
        "Tecnologías: Python, Java, Visual Basic, SQL Server, MySQL, JSON."
      ]
    },
    {
      company: "Multisponsor SAS",
      role: "Training Developer",
      date: "May. 2021 - Nov. 2021",
      description: [
        "Desarrollo de sitios web para agencias de publicidad.",
        "Creación de catálogos virtuales, campañas publicitarias y correos HTML.",
        "Tecnologías: HTML5, CSS, JavaScript, Bootstrap, Angular, React, Vue, Magento, WordPress."
      ]
    }
  ],
  en: [
    {
      company: "Expocredit Financial Group",
      role: "Full Stack Developer",
      date: "Aug. 2023 - Present",
      description: [
        "Development and maintenance of financial IT systems.",
        "Creation of new modules for process automation.",
        "Cloud infrastructure management with Azure.",
        "Use of technologies such as .NET C#, JavaScript, Swagger, Hexagonal Architecture, Angular, SQL Server, Postgresql, Postman, SOLID principles, and Python."
      ]
    },
    {
      company: "Multisponsor SAS",
      role: "Frontend Developer",
      date: "Apr. 2022 - Aug. 2023",
      description: [
        "Implementation of MVC architecture, version integration, and quality control.",
        "Development of websites for advertising agencies.",
        "Creation of virtual catalogs, advertising campaigns, and HTML emails.",
        "Technologies: HTML5, CSS, JavaScript, Bootstrap, Next.js, Angular, React, Vue, WordPress."
      ]
    },
    {
      company: "Merkaorgánico Natural SAS",
      role: "Backend Developer",
      date: "Nov. 2021 - Apr. 2022",
      description: [
        "Business process automation with AI focus.",
        "Basic infrastructure setup for RPA and Machine Learning solutions.",
        "Technologies: Python, Java, Visual Basic, SQL Server, MySQL, JSON."
      ]
    },
    {
      company: "Multisponsor SAS",
      role: "Training Developer",
      date: "May 2021 - Nov. 2021",
      description: [
        "Development of websites for advertising agencies.",
        "Creation of virtual catalogs, advertising campaigns, and HTML emails.",
        "Technologies: HTML5, CSS, JavaScript, Bootstrap, Angular, React, Vue, Magento, WordPress."
      ]
    }
  ]
};

const sectionTitle = {
  es: "Experiencia",
  en: "Experience"
};

export default function Experience({ lang = "es" }: ExperienceProps) {
  const exps = experiences[lang as "es" | "en"];
  const title = sectionTitle[lang as "es" | "en"];
  return (
    <section className="card">
      <h3 className="section-title">{title}</h3>
      <div className="space-y-4">
        {exps.map((exp, idx) => (
          <div key={idx} className="p-4 rounded-lg bg-[#f1f5f9] dark:bg-[#23243a] shadow">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-indigo-500 dark:text-indigo-300">{exp.company}</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">{exp.date}</span>
            </div>
            <div className="font-semibold text-indigo-700 dark:text-indigo-200">{exp.role}</div>
            <ul className="list-disc ml-6 text-gray-700 dark:text-gray-200">
              {exp.description.map((desc, i) => (
                <li key={i}>{desc}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
