import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="space-y-20 px-6 py-12">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}


