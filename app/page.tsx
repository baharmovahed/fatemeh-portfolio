// import About from "@/components/About";
// import Projects from "@/components/Projects";
// import Experience from "@/components/Experience";
// import Footer from "@/components/Footer";

import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main className="bg-[#F6F1E7] text-[#1C1C1C]">
      <Hero />
     <About />
      <Projects />
      <Experience />
      <Footer />  
    </main>
  );
}