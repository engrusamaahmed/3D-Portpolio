import { BrowserRouter } from "react-router-dom";
import About from "./components/About";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Tech from "./components/Tech";
import Works from "./components/Works";
import Resume from "./components/Resume";
import Feedbacks from "./components/Feedbacks";
import Contact from "./components/Contact";
import Stars from "./components/canvas/Stars";



const App = () => {
  return (
    <BrowserRouter>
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
         {/* <Feedbacks /> */}
        <div className='relative z-0'>
          <Contact />
          {/* <StarsCanvas /> */}
          <Stars/>
        </div>
        <footer className='border-t border-white/10 py-6 px-6 text-center text-[13px] text-secondary'>
          <p>© {new Date().getFullYear()} Engr Usama Ahmed. All rights reserved.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;