'use client';
import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import translations from '@/lib/translations';

const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState('he');
  const t = translations[lang];
  const dir = lang === 'he' ? 'rtl' : 'ltr';
  const toggle = useCallback(() => setLang(l => l === 'he' ? 'en' : 'he'), []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  return (
    <LangContext.Provider value={{ lang, t, dir, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
