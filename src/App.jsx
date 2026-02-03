import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Experience from './components/Experience';
import FadeInSection from './components/FadeInSection';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main className="container">
        <FadeInSection>
          <Hero />
        </FadeInSection>

        <FadeInSection>
          <Experience />
        </FadeInSection>

        <FadeInSection>
          <Skills />
        </FadeInSection>

        <FadeInSection>
          <Projects />
        </FadeInSection>

        <FadeInSection>
          <Certificates />
        </FadeInSection>

        <FadeInSection>
          <Contact />
        </FadeInSection>
      </main>
    </div>
  )
}

export default App
