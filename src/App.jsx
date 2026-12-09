import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import About from "./components/About";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Tech from "./components/Tech";
import Works from "./components/Works";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import { StarsCanvas } from "./components/canvas";



const App = () => {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
      <div className='relative z-0  bg-primary'>
        <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
          <Navbar />
          <Hero />
        </div>
      <About/>
          <Experience />
        <Tech />
        <Works />
        <Resume />
        <div className='relative z-0'>
          <Contact />
          <StarsCanvas />
        </div>
        <footer className='border-t border-white/10 py-6 px-6 text-center text-[13px] text-secondary'>
          <p>© {new Date().getFullYear()} Engr Usama Ahmed. All rights reserved.</p>
        </footer>
      </div>
      </MotionConfig>
    </BrowserRouter>
  );
}

export default App;