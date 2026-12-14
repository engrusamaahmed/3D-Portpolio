import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

import { styles } from "../styles";
import { docker, kubernetes, terraform } from "../assets";

const STEPS = [
  {
    title: "Code",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 8 4 12l4 4M16 8l4 4-4 4M13 6l-2 12" />
      </svg>
    ),
  },
  {
    title: "Docker",
    icon: <img src={docker} alt="" className="h-7 w-7 object-contain sm:h-9 sm:w-9" />,
  },
  {
    title: "Kubernetes",
    icon: <img src={kubernetes} alt="" className="h-7 w-7 object-contain sm:h-9 sm:w-9" />,
  },
  {
    title: "Terraform",
    icon: <img src={terraform} alt="" className="h-7 w-7 object-contain sm:h-9 sm:w-9" />,
  },
  {
    title: "Production",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <path strokeLinecap="round" d="M8.1 8.1a5.5 5.5 0 0 0 0 7.8M15.9 8.1a5.5 5.5 0 0 1 0 7.8" />
        <path strokeLinecap="round" d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
      </svg>
    ),
  },
];

const Step = ({ step, index, total, progress, reduce }) => {
  const start = index / (total - 1);
  const from = index === 0 ? 0 : start - 0.1;
  const to = index === 0 ? 0.06 : start;
  const lit = useTransform(progress, [from, to], [0, 1]);
  const fade = useTransform(lit, [0, 1], [0.4, 1]);
  const ring = useTransform(lit, [0, 1], [0.2, 1]);
  const glow = useTransform(lit, [0, 1], [0, 0.7]);
  const boxShadow = useMotionTemplate`0 0 0 2px rgba(145, 94, 255, ${ring}), 0 0 22px rgba(145, 94, 255, ${glow})`;
  const litShadow = "0 0 0 2px rgba(145, 94, 255, 1), 0 0 22px rgba(145, 94, 255, 0.7)";

  return (
    <li className="flex flex-col items-center">
      <motion.div
        style={{ opacity: reduce ? 1 : fade, boxShadow: reduce ? litShadow : boxShadow }}
        className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-tertiary text-white sm:h-16 sm:w-16"
      >
        {step.icon}
      </motion.div>
      <motion.p
        style={{ opacity: reduce ? 1 : fade }}
        className="mt-3 text-center text-[11px] font-semibold leading-tight text-white sm:text-[15px]"
      >
        {step.title}
      </motion.p>
    </li>
  );
};

const Ship = () => {
  const trackRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.82", "start 0.38"],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="relative z-0 mt-16">
      <p className={styles.sectionSubText}>Delivery</p>
      <h2 className={styles.sectionHeadText}>How I ship.</h2>
      <p className="mt-4 max-w-3xl text-[17px] leading-[30px] text-secondary">
        A change starts as code, gets packaged, is scheduled onto a cluster, and
        lands on infrastructure that is declared rather than clicked together.
      </p>

      <div ref={trackRef} className="relative mt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[10%] right-[10%] top-6 h-[3px] -translate-y-1/2 rounded-full bg-secondary/25 sm:top-8"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleX: reduce ? 1 : scaleX }}
          className="pointer-events-none absolute left-[10%] right-[10%] top-6 h-[3px] origin-left -translate-y-1/2 rounded-full bg-gradient-to-r from-[#915EFF] to-[#2EE6C5] sm:top-8"
        />
        <ol className="relative grid grid-cols-5">
          {STEPS.map((step, index) => (
            <Step
              key={step.title}
              step={step}
              index={index}
              total={STEPS.length}
              progress={scrollYProgress}
              reduce={reduce}
            />
          ))}
        </ol>
      </div>
    </div>
  );
};

export default Ship;
