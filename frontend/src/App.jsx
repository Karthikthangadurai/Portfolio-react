
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import SparkBackground from "./components/SparkBackground";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#070b18] text-white">

      {/* Animated Background */}
      <SparkBackground />

      {/* Website Content */}
      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </div>

    </div>
  );
}
