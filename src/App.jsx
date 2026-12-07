import About from "./components/About";
import BlobMascot from "./components/BlobMascot";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-zinc-950 text-zinc-100 animate-page-enter">
      {/* Subtle ambient background accents */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="animate-ambient-slow absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-sky-500/[0.06] blur-3xl" />
        <div className="animate-ambient-slow-reverse absolute top-1/2 -right-24 h-80 w-80 rounded-full bg-indigo-500/[0.05] blur-3xl" />
      </div>

      <Navbar />
      <BlobMascot />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
