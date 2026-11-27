import { Sprite } from './components/Icon';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Beyond from './components/Beyond';
import Contact from './components/Contact';
import TrickyGuide from './components/TrickyGuide';
import { SiteProvider } from './context/SiteContext';
import { TrickyProvider } from './context/TrickyContext';

export default function App() {
  return (
    <SiteProvider>
      <TrickyProvider>
        <a className="skip-link" href="#main">Skip to content</a>
        <Sprite />
        <Header />

        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Beyond />
          <Contact />
        </main>

        <TrickyGuide />
      </TrickyProvider>
    </SiteProvider>
  );
}
