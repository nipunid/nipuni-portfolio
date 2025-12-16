import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="container-custom">
          <div className="text-center">
            <p className="text-white/90 text-sm mb-2">
              © {new Date().getFullYear()} Nipuni. All rights reserved.
            </p>
            <p className="text-white/70 text-xs uppercase tracking-wider">
              Built with React & Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
