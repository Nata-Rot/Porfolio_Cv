"use client"

import { socialNetworks } from "@/data";
import Link from "next/link";
import { MotionTransition } from "./transition-component";

interface HeaderProps {
  theme?: string;
  lang?: string;
}

const Header = ({ theme = "light", lang = "es" }: HeaderProps) => {
    return (
        <MotionTransition position="bottom" className={`relative z-40 w-full py-8 ${theme === "dark" ? "bg-[#23243a]" : "bg-white"} shadow-md`}>
            <header>
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between px-8">
                    <Link href='/'>
                        <h1 className="my-3 text-6xl font-extrabold tracking-tight text-center md:text-left font-[Montserrat,Urbanist,Poppins,sans-serif] text-orange-500 dark:text-orange-400 drop-shadow-lg">
                            Natali Pacheco
                            <span className={`block text-2xl font-bold ${theme === "dark" ? "text-blue-300" : "text-blue-500"} mt-2 drop-shadow-lg`}>
                              {lang === "es" ? "Desarrolladora Full Stack" : "Full Stack Developer"}
                            </span>
                        </h1>
                    </Link>
                    <div className="flex items-center gap-6 mt-4 md:mt-0 flex-wrap">
                        {socialNetworks.map(({ logo, src, id }) => (
                            <Link
                                key={id}
                                href={src}
                                target="_blank"
                                className={`transition-all duration-300 hover:text-orange-500 dark:hover:text-orange-400 text-4xl drop-shadow-lg`}
                                rel="noopener noreferrer"
                            >
                                {logo}
                            </Link>
                        ))}
                    </div>
                </div>
            </header>
        </MotionTransition>
    );
}

export default Header;