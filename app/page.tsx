"use client";

import CoverParticles from "@/components/cover-particles";
import Introduction from "@/components/introduction";
import TransitionPage from "@/components/transition-page";
import Profile from "@/components/Profile";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Languages from "@/components/Languages";
import Navbar from "@/components/navbar";
import Header from "@/components/header";

interface HomeProps {
  theme?: string;
  toggleTheme?: () => void;
  lang?: string;
  toggleLang?: () => void;
}

export default function Home(props: HomeProps) {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#181a20] via-[#23243a] to-[#1a2236]">
      {/* Barra lateral vertical */}
      <aside className="w-24 bg-[#23243a] flex flex-col items-center py-8 gap-8 shadow-xl fixed left-0 top-0 h-full z-50 border-r-2 border-[#ff9800]">
        <Navbar theme={props.theme} toggleTheme={props.toggleTheme} lang={props.lang} toggleLang={props.toggleLang} />
      </aside>
      {/* Contenido principal centrado */}
      <div className="flex-1 ml-24 flex flex-col items-center">
        <Header theme={props.theme} lang={props.lang} />
        <main className="w-full max-w-5xl px-6 py-8 flex flex-col gap-8">
          {/* Perfil */}
          <section id="profile" className="card flex flex-col items-center justify-center bg-gradient-to-br from-[#23243a] via-[#20212c] to-[#181a20] border border-[#ff9800] shadow-lg mb-8">
            <Profile theme={props.theme} toggleTheme={props.toggleTheme} lang={props.lang} toggleLang={props.toggleLang} />
          </section>
          {/* Contacto */}
          <section id="contact" className="card bg-gradient-to-br from-[#20212c] via-[#23243a] to-[#181a20] border-l-4 border-[#2196f3] shadow-md mb-8">
            <Contact lang={props.lang} />
          </section>
          {/* Educación */}
          <section id="education" className="card bg-gradient-to-br from-[#20212c] via-[#23243a] to-[#181a20] border-l-4 border-[#ff9800] shadow-md mb-8">
            <Education lang={props.lang} />
          </section>
          {/* Habilidades */}
          <section id="skills" className="card bg-gradient-to-br from-[#23243a] via-[#20212c] to-[#181a20] border-t-4 border-[#2196f3] shadow-md flex flex-col items-center justify-center mb-8">
            <Skills lang={props.lang} />
          </section>
          {/* Experiencia */}
          <section id="experience" className="card bg-gradient-to-br from-[#23243a] via-[#20212c] to-[#181a20] border-t-4 border-[#ff9800] shadow-md flex flex-col items-center justify-center mb-8">
            <Experience lang={props.lang} />
          </section>
          {/* Idiomas */}
          <section id="languages" className="card bg-gradient-to-br from-[#23243a] via-[#20212c] to-[#181a20] border-t-4 border-[#2196f3] shadow-md flex flex-col items-center justify-center w-full mb-8">
            <Languages lang={props.lang} />
          </section>
        </main>
      </div>
    </div>
  );
}


