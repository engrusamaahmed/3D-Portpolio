import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import { profile, resume } from "../constants";
import useMediaQuery from "../hooks/useMediaQuery";

// Types each role out, pauses, deletes it, then moves to the next one.
// The first role is visible immediately. Reduced motion keeps that role still.
const useTypingText = (words, typeMs = 80, deleteMs = 40, pauseMs = 1600) => {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(() => words[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const word = words[index % words.length];
    let delay = deleting ? deleteMs : typeMs;
    if (!deleting && text === word) delay = pauseMs;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words, typeMs, deleteMs, pauseMs, reduceMotion]);

  return reduceMotion ? words[0] ?? "" : text;
};

const Hero = () => {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const role = useTypingText(profile.roles);
  // The 3D desk takes a moment to download, so a still image of it shows
  // first and fades out once the live model has drawn its first frame.
  // Reduced motion and Save-Data keep the still image and skip WebGL.
  const [saveData] = useState(() => navigator.connection?.saveData === true);
  const stillHero = reduceMotion || saveData;
  const [modelReady, setModelReady] = useState(false);
  const onModelReady = useCallback(() => setModelReady(true), []);

  return (
    <section className={`relative w-full min-h-screen sm:h-screen mx-auto`}>
      <div
        className={`relative pt-[96px] sm:pt-0 sm:absolute sm:inset-0 sm:top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 z-10 pointer-events-none`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
          <div className='w-1 sm:h-80 h-40 violet-gradient' />
        </div>

        <div className='min-w-0 flex-1'>
          {profile.openToWork && (
            <a
              href='#contact'
              title="I'm available for new roles. Get in touch"
              className='group pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#915EFF]/50 bg-[#915EFF]/10 px-3 py-1 text-[13px] text-white-100 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:border-green-400 hover:bg-green-400/15 hover:text-white hover:shadow-[0_0_18px_rgba(74,222,128,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400'
            >
              <span className='relative flex h-2.5 w-2.5'>
                <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75' />
                <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400' />
              </span>
              Open to work
              <span
                aria-hidden='true'
                className='inline-block max-w-0 opacity-0 -translate-x-1 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-[120px] group-hover:opacity-100 group-hover:translate-x-0'
              >
                · Let&apos;s talk →
              </span>
            </a>
          )}

          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className='text-[#915EFF]'>Engr Usama Ahmed</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            <span className='sr-only'>{profile.roles.join(", ")}</span>
            <span aria-hidden='true'>
              <span className='text-white font-semibold'>{role}</span>
              {!reduceMotion && (
                <span className='ml-0.5 inline-block w-[3px] h-[0.9em] align-[-0.1em] bg-[#915EFF] animate-pulse' />
              )}
            </span>
            <br />
            <span className='block mt-1 text-[14px] sm:text-[18px] lg:text-[20px] leading-snug text-secondary'>
              I build and ship cloud apps with AWS, Kubernetes, Terraform, Node.js & React.
            </span>
          </p>

          {/* Each button floats on its own wrapper so hover scale doesn't cancel the motion.
              Download CV rises while View projects drops, by the same amount. */}
          <div className='mt-5 sm:mt-6 pointer-events-auto'>
            <div className='flex w-full flex-row items-stretch gap-2 sm:inline-flex sm:w-auto sm:flex-col sm:gap-3'>
              <span className='inline-flex min-w-0 flex-1 animate-float sm:flex-none'>
              <a
                href={resume.pdf}
                download={resume.pdfName}
                className='cv-btn inline-flex min-w-0 w-full flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-3 text-[12px] font-bold text-white xs:gap-2 xs:px-3 xs:text-[13px] sm:flex-none sm:px-6 sm:text-base'
              >
                <svg
                  className='cv-icon relative z-[2]'
                  width='18'
                  height='18'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2.2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  aria-hidden='true'
                >
                  <path d='M12 3v12M7 10l5 5 5-5M5 21h14' />
                </svg>
                <span className='relative z-[2]'>Download CV</span>
              </a>
              </span>
              <span className='inline-flex min-w-0 flex-1 animate-float-down sm:flex-none'>
              <a
                href='#projects'
                className='cv-btn inline-flex min-w-0 w-full flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-3 text-[12px] font-bold text-white xs:gap-2 xs:px-3 xs:text-[13px] sm:flex-none sm:px-6 sm:text-base'
              >
                <svg
                  className='cv-icon relative z-[2]'
                  width='18'
                  height='18'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2.2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  aria-hidden='true'
                >
                  <rect x='3' y='3' width='7' height='7' rx='1.5' />
                  <rect x='14' y='3' width='7' height='7' rx='1.5' />
                  <rect x='3' y='14' width='7' height='7' rx='1.5' />
                  <rect x='14' y='14' width='7' height='7' rx='1.5' />
                </svg>
                <span className='relative z-[2]'>View projects</span>
              </a>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* On phones the model sits in the flow right under the text, so the gap
          below Download CV is the same on every screen height. The negative
          margin cancels the empty space above the desk inside the canvas,
          leaving a 40px gap. */}
      <div className='relative overflow-hidden h-[420px] -mt-[97px] sm:mt-0 sm:h-auto sm:absolute sm:inset-0'>
        <picture>
          <source media='(max-width: 500px)' srcSet='/hero-pc-mobile.webp' />
          <img
            src='/hero-pc.webp'
            alt=''
            aria-hidden='true'
            fetchpriority='high'
            decoding='async'
            className={`hero-poster ${modelReady ? 'opacity-0' : 'opacity-100'}`}
          />
        </picture>
        {!stillHero && <ComputersCanvas onReady={onModelReady} />}
      </div>

      <div className='absolute bottom-6 xs:bottom-10 w-full flex justify-center items-center'>
        <a href='#about' aria-label='Scroll to about'>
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
