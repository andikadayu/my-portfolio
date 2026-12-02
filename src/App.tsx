import { MotionConfig } from "framer-motion";
import Navigation from "@/components/navigation";
import About from "@/components/about";
import Skills from "@/components/skills";
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Contact from "@/components/contact";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navigation />
      <main className="relative pt-14" role="main">
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </MotionConfig>
  );
}
