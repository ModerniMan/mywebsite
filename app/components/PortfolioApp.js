'use client';

import { LangProvider, useLang } from '@/lib/LangContext';
import Navbar from './Navbar';
import Hero from './Hero';
import Experience from './Experience';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';

export default function PortfolioApp({ githubProjects = [] }) {
  return (
    <LangProvider>
      <ResumeShell githubProjects={githubProjects} />
    </LangProvider>
  );
}

function ResumeShell({ githubProjects }) {
  const { dir } = useLang();

  return (
    <div dir={dir} className="cv-shell">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects githubProjects={githubProjects} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
