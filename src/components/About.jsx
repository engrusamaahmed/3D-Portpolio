import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {Tilt} from "react-tilt";
import { motion, useInView } from "framer-motion";

import { styles } from "../styles";
import { services, certifications, achievements, stats } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, reveal, textVariant } from "../utils/motion";
import useDialog from "../hooks/useDialog";
import useMediaQuery from "../hooks/useMediaQuery";

const ServiceCard = ({ index, title, icon, still }) => {
  const card = (
    <motion.div
      {...reveal(fadeIn("right", "spring", (index % 2) * 0.2, 0.75))}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'>
        <img
          src={icon}
          alt=''
          className='w-20 h-20 object-contain'
        />

        <h3 className='text-white text-[20px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  );

  if (still) return <div className='xs:w-[250px] w-full'>{card}</div>;

  return (
    <Tilt options={{ max: 15, scale: 1, speed: 450 }} className='xs:w-[250px] w-full'>
      {card}
    </Tilt>
  );
};

// Counts a stat like "10+" up from 0 the first time it scrolls into view.
const StatCard = ({ value, label }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [, target = "0", suffix = ""] = String(value).match(/^(\d+)(.*)$/) || [];
  const end = Number(target);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(end);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const duration = 1200;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(end * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, end]);

  return (
    <div
      ref={ref}
      className='group bg-tertiary rounded-2xl py-5 px-4 text-center border border-[#915EFF]/20 transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#915EFF]/70 hover:shadow-[0_14px_34px_-10px_rgba(145,94,255,0.6)] cursor-default'
    >
      <p className='text-[40px] sm:text-[48px] font-black leading-none bg-gradient-to-r from-[#915EFF] to-[#00cea8] bg-clip-text text-transparent transition-transform duration-300 group-hover:scale-110'>
        {Number.isNaN(end) ? value : `${count}${suffix}`}
      </p>
      <p className='mt-2 text-secondary text-[14px] transition-colors duration-300 group-hover:text-white'>
        {label}
      </p>
    </div>
  );
};

const CertBadge = ({ index, title, level, issuer, logo, accent, verifyUrl }) => (
  <motion.div {...reveal(fadeIn("up", "spring", index * 0.2, 0.75))} className='h-full'>
    {/* Hover lives on this inner wrapper: framer-motion controls the outer element's transform. */}
    <div
      className='group h-full green-pink-gradient p-[1px] rounded-2xl shadow-card transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_18px_40px_-10px_rgba(145,94,255,0.65)]'
    >
    <div className='bg-tertiary rounded-2xl p-5 h-full flex items-center gap-5'>
      <div
        className='shrink-0 w-20 h-20 rounded-full bg-[#fff] flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-[10deg]'
        style={{ boxShadow: `0 0 0 4px ${accent}55, 0 0 24px ${accent}55` }}
      >
        <img src={logo} alt={issuer} className='w-12 h-12 object-contain' />
      </div>
      <div className='min-w-0'>
        <p className='text-[12px] uppercase tracking-wider' style={{ color: accent }}>
          {issuer}
        </p>
        <h3 className='text-white font-bold text-[18px] leading-snug transition-colors duration-300 group-hover:text-[#915EFF]'>{title}</h3>
        <p className='text-secondary text-[14px]'>{level}</p>
        {verifyUrl ? (
          <a
            href={verifyUrl}
            target='_blank'
            rel='noreferrer'
            className='inline-block mt-2 text-[13px] text-white underline decoration-[#915EFF] underline-offset-4 hover:text-[#915EFF]'
          >
            Verify credential ↗
          </a>
        ) : (
          <span className='inline-flex items-center gap-1 mt-2 text-[13px] text-green-400'>
            ✓ Certified
          </span>
        )}
      </div>
    </div>
    </div>
  </motion.div>
);

const AwardFeature = ({ title, year, issuer, description, presentedAt, image, fullImage }) => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const dialogRef = useDialog(open, close);

  return (
    <motion.div
      {...reveal(fadeIn("up", "spring", 0.1, 0.75), 0.1)}
      className='mt-4 p-[1px] rounded-2xl shadow-card bg-gradient-to-r from-[#f5c26b] via-[#915EFF] to-[#f5c26b]'
    >
      <div className='bg-tertiary rounded-2xl overflow-hidden grid md:grid-cols-[1.15fr_1fr]'>
        <button
          type='button'
          onClick={() => setOpen(true)}
          className='group relative block overflow-hidden text-left'
          aria-label='View award photo'
        >
          <img
            src={image}
            alt={`${title} presentation at ${issuer}`}
            loading='lazy'
            className='w-full h-full max-h-[460px] object-cover transition-transform duration-500 group-hover:scale-105'
          />
          <span className='absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-[12px] text-[#fff] opacity-90 group-hover:opacity-100'>
            🔍 Click to enlarge
          </span>
        </button>

        <div className='p-6 sm:p-8 flex flex-col justify-center'>
          <div className='flex items-center gap-3'>
            <span className='text-[40px]' aria-hidden='true'>🏆</span>
            <span className='rounded-full border border-[#f5c26b]/60 bg-[#f5c26b]/10 px-3 py-1 text-[13px] font-semibold text-gold'>
              {year}
            </span>
          </div>
          <h3 className='mt-4 text-white font-black text-[26px] sm:text-[32px] leading-tight'>
            {title}
          </h3>
          <p className='mt-1 text-gold font-semibold text-[16px]'>{issuer}</p>
          <p className='mt-4 text-white-100 text-[16px] leading-[28px]'>{description}</p>
          <p className='mt-3 text-secondary text-[14px] italic'>{presentedAt}</p>
        </div>
      </div>

      {open &&
        createPortal(
          <div
            ref={dialogRef}
            className='fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4'
            onClick={close}
            role='dialog'
            aria-modal='true'
            aria-label={`${title} photo`}
          >
            <button
              type='button'
              onClick={close}
              aria-label='Close'
              data-autofocus
              className='absolute top-4 right-4 w-11 h-11 rounded-full black-gradient text-[#fff] text-[24px] leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]'
            >
              ×
            </button>
            <figure className='max-w-6xl w-full' onClick={(e) => e.stopPropagation()}>
              <img src={fullImage} alt={`${title} presentation at ${issuer}`} className='w-full max-h-[80vh] object-contain rounded-xl' />
              <figcaption className='mt-3 text-center text-[#f3f3f3] text-[14px]'>
                {title} {year}, {issuer}. {presentedAt}
              </figcaption>
            </figure>
          </div>,
          document.body
        )}
    </motion.div>
  );
};

const About = () => {
  const stillCards = useMediaQuery("(pointer: coarse), (prefers-reduced-motion: reduce)");

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I'm a Cloud, DevOps and Full-Stack Software Engineer with 4 years of
        experience designing, building and deploying scalable, secure
        applications for Saudi healthcare, US telecom and enterprise clients. I
        work across AWS, Azure and Huawei Cloud, containerize and orchestrate
        with Docker, Kubernetes and Helm, manage infrastructure as code with
        Terraform, and automate releases with CI/CD, backed by full-stack
        development in Node.js, NestJS, React, Next.js and Vue.js with
        PostgreSQL, MySQL and MongoDB. I also build AI chatbots, AI agents and
        n8n automations into real products. I care about systems that stay
        reliable, secure and maintainable long after release.
      </motion.p>

      <motion.div
        {...reveal(fadeIn("", "", 0.1, 1))}
        className='mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4'
      >
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </motion.div>

      <div className='mt-12'>
        <p className={styles.sectionSubText}>Certifications</p>
        <div className='mt-4 grid md:grid-cols-2 gap-6'>
          {certifications.map((cert, index) => (
            <CertBadge key={cert.title} index={index} {...cert} />
          ))}
        </div>
      </div>

      <div className='mt-12'>
        <p className={styles.sectionSubText}>Recognition</p>
        {achievements.map((award) => (
          <AwardFeature key={award.title} {...award} />
        ))}
      </div>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} still={stillCards} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
