"use client"

import Link from "next/link";

import { itemsNavbar } from "@/data";

import { MotionTransition } from "./transition-component";
import { usePathname } from "next/navigation";

interface NavbarProps {
  theme?: string;
  lang?: string;
  toggleTheme?: () => void;
  toggleLang?: () => void;
}

const Navbar = ({ theme = "light", lang = "es", toggleTheme, toggleLang }: NavbarProps) => {
    const router = usePathname()

    return (
        <MotionTransition position="right" className="fixed z-40 flex flex-col items-center justify-center w-full mt-auto h-max bottom-10">
            <nav>
                <div className={`flex items-center justify-center gap-3 px-6 py-2 rounded-full ${theme === "dark" ? "bg-[#23243a]/90" : "bg-white/90"} shadow-lg`}>
                    {itemsNavbar.map((item) => (
                        <div
                            key={item.id}
                            className={`px-4 py-3 transition duration-150 rounded-full cursor-pointer hover:bg-orange-100 dark:hover:bg-orange-900`}
                            data-tooltip-target="tooltip-default">
                            <a href={item.link} className="text-2xl text-orange-500 dark:text-orange-400">{item.icon}</a>
                        </div>
                    ))}
                    {/* Botones de tema e idioma */}
                    <button aria-label="Cambiar tema" onClick={toggleTheme} className="ml-3 p-3 rounded-full bg-orange-500 hover:bg-orange-600 dark:bg-orange-400 dark:hover:bg-orange-500 transition shadow-lg">
                      {theme === "dark" ? (
                        <span className="text-white text-2xl">🌙</span>
                      ) : (
                        <span className="text-white text-2xl">☀️</span>
                      )}
                    </button>
                    <button aria-label="Cambiar idioma" onClick={toggleLang} className="ml-3 p-3 rounded-full bg-blue-500 hover:bg-blue-600 dark:bg-blue-400 dark:hover:bg-blue-500 transition shadow-lg">
                      <span className="text-white text-2xl">🌐</span>
                    </button>
                </div>
            </nav>
        </MotionTransition>
    );
}

export default Navbar;