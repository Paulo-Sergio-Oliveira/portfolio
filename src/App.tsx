import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Publications } from './components/sections/Publications';
import { About } from './components/sections/About';
import { TechStack } from './components/sections/TechStack';
import { Contact } from './components/sections/Contact';

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-bg-primary text-text-primary transition-colors duration-300">
          <Navbar />
          <main>
            <Hero />
            <Projects />
            <Publications />
            <About />
            <TechStack />
            <Contact />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;