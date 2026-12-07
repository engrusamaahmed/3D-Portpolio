import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import { profile, resume } from "../constants";

// Types each role out, pauses, deletes it, then moves to the next one.
const useTypingText = (words, typeMs = 80, deleteMs = 40, pauseMs = 1600) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let delay = deleting ? deleteMs : typeMs;
    if (!deleting && text === word) delay = pauseMs;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words, typeMs, deleteMs, pauseMs]);

  return text;
};

const Hero = () => {
  const role = useTypingText(profile.roles);

  return (
    <section className={`relative w-full h-screen mx-auto`}>
      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 z-10 pointer-events-none`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
          <div className='w-1 sm:h-80 h-40 violet-gradient' />
        </div>

        <div>
          {profile.openToWork && (
            <span className='inline-flex items-center gap-2 rounded-full border border-[#915EFF]/50 bg-[#915EFF]/10 px-3 py-1 text-[13px] text-white-100'>
              <span className='relative flex h-2.5 w-2.5'>
                <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75' />
                <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400' />
              </span>
              Open to work
            </span>
          )}

          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className='text-[#915EFF]'>Engr Usama Ahmed</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            <span className='text-white font-semibold'>{role}</span>
            <span className='ml-0.5 inline-block w-[3px] h-[0.9em] align-[-0.1em] bg-[#915EFF] animate-pulse' />
            <br />
            <span className='text-[15px] sm:text-[18px] lg:text-[20px] text-secondary'>
              I build and ship cloud apps with AWS, Kubernetes, Terraform, Node.js & React.
            </span>
          </p>

          <div className='mt-6 flex flex-wrap gap-3 pointer-events-auto'>
            <a
              href='#contact'
              className='bg-[#915EFF] hover:bg-[#7a45f0] py-3 px-6 rounded-xl text-[#fff] font-bold shadow-lg shadow-[#915EFF]/30 transition-colors'
            >
              Hire Me
            </a>
            <a
              href={resume.pdf}
              download={resume.pdfName}
              className='bg-tertiary/80 hover:bg-tertiary py-3 px-6 rounded-xl text-white font-bold border border-[#915EFF]/50 transition-colors'
            >
              Download CV
            </a>
          </div>
        </div>
      </div>

      <ComputersCanvas/>

      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center'>
        <a href='#about'>
        {/* moveable dot box */}
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
