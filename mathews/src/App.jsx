import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./Page/Hero";
import About from "./Page/About";
import Skills from "./Page/Skills";
import Projects from "./Page/Projects";
import Contact from "./Page/Contact";
import TerminalBackground from "./components/TerminalBackground";

function App() {
  return (
    <>
      <TerminalBackground />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
