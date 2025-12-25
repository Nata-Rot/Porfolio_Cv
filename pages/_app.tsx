import '../app/globals.css';
import React, { useEffect, useState } from 'react';

export default function MyApp({ Component, pageProps }: any) {
  // Theme state
  const [theme, setTheme] = useState('light');


  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    if (theme === 'dark') {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    } else {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
  };

  // Language state
  const [lang, setLang] = useState('es');
  const toggleLang = () => setLang(lang === 'es' ? 'en' : 'es');

  return (
    <Component theme={theme} toggleTheme={toggleTheme} lang={lang} toggleLang={toggleLang} />
  );
}
