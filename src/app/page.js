import dynamic from "next/dynamic";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Footer from "@/components/Footer";

// Below-the-fold sections are code-split so the hero paints first.
const Skills = dynamic(() => import("@/sections/Skills"));
const Experience = dynamic(() => import("@/sections/Experience"));
const Projects = dynamic(() => import("@/sections/Projects"));
const Achievements = dynamic(() => import("@/sections/Achievements"));
const TechStack = dynamic(() => import("@/sections/TechStack"));
const GitHubActivity = dynamic(() => import("@/sections/GitHubActivity"));
const Contact = dynamic(() => import("@/sections/Contact"));

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <TechStack />
      <GitHubActivity />
      <Contact />
      <Footer />
    </>
  );
}
