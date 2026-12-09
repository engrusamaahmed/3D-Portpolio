import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, reveal, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  caseStudy,
  onOpenCaseStudy,
}) => {
  return (
    <motion.div
      {...reveal(fadeIn("up", "spring", (index % 3) * 0.15, 0.75))}
      className="h-full"
    >
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary p-5 rounded-2xl w-full h-full flex flex-col"
      >
        <div className="relative w-full h-[230px]">
          {image ? (
            <img
              src={image}
              alt={name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-2xl"
            />
          ) : (
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#804dee] to-[#1d1836] flex flex-col justify-center items-center p-6 text-center">
              <p className="text-[#fff] font-black text-[28px] leading-tight">
                {name}
              </p>
            </div>
          )}

          {source_code_link && (
            <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
              <div
                onClick={() => window.open(source_code_link, "_blank")}
                title={source_code_link.includes("github.com") ? "View code" : "Visit site"}
                className="black-gradient h-10 w-10 rounded-full flex justify-center items-center cursor-pointer"
              >
                {source_code_link.includes("github.com") ? (
                  <img
                    src={github}
                    alt="Github"
                    className="w-1/2 h-1/2 object-contain"
                  />
                ) : (
                  <span className="text-[#fff] text-[18px] font-bold">↗</span>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px]">{name}</h3>
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
        </div>

        <div className="mt-auto pt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <p key={tag.name} className={`text-[14px] ${tag.color}`}>
                #{tag.name}
              </p>
            ))}
        </div>

        {caseStudy && (
          <button
            type="button"
            onClick={onOpenCaseStudy}
            className="mt-4 w-full py-2.5 rounded-xl border border-[#915EFF]/50 text-white text-[14px] font-semibold hover:bg-[#915EFF] hover:text-[#fff] transition-colors"
          >
            Read case study →
          </button>
        )}
      </Tilt>
    </motion.div>
  );
};

const CaseStudyModal = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  const { name, image, source_code_link, caseStudy: cs } = project;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${name} case study`}
    >
      <div
        className="relative bg-tertiary rounded-2xl w-full max-w-3xl max-h-[88vh] overflow-y-auto border border-[#915EFF]/30 shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full black-gradient text-[#fff] text-[22px] leading-none"
        >
          ×
        </button>

        {image && (
          <img src={image} alt={name} className="w-full h-[220px] sm:h-[280px] object-cover rounded-t-2xl" />
        )}

        <div className="p-6 sm:p-8">
          <p className="text-[13px] uppercase tracking-wider text-[#915EFF]">Case study</p>
          <h3 className="text-white font-black text-[28px] sm:text-[34px] leading-tight">{name}</h3>
          <p className="mt-1 text-secondary text-[15px]">
            {cs.client} · {cs.role}
          </p>

          <h4 className="mt-6 text-white font-bold text-[18px]">The challenge</h4>
          <p className="mt-2 text-white-100 text-[15px] leading-[26px]">{cs.challenge}</p>

          <h4 className="mt-6 text-white font-bold text-[18px]">What I built</h4>
          <ul className="mt-2 list-disc ml-5 space-y-2">
            {cs.built.map((item) => (
              <li key={item} className="text-white-100 text-[15px] leading-[24px]">
                {item}
              </li>
            ))}
          </ul>

          <h4 className="mt-6 text-white font-bold text-[18px]">Outcome</h4>
          <p className="mt-2 text-white-100 text-[15px] leading-[26px]">{cs.outcome}</p>

          <h4 className="mt-6 text-white font-bold text-[18px]">Tech stack</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {cs.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full bg-black-100 border border-[#915EFF]/30 text-white text-[13px]"
              >
                {tech}
              </span>
            ))}
          </div>

          {source_code_link && (
            <a
              href={source_code_link}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-8 bg-[#915EFF] hover:bg-[#7a45f0] py-3 px-6 rounded-xl text-[#fff] font-bold transition-colors"
            >
              Visit live site ↗
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

const Works = () => {
  const [openProject, setOpenProject] = useState(null);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.heroSubText}>My Work</p>
        <h2 className={styles.heroHeadText}>Projects.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Selected work across healthcare, telecom, enterprise and fintech,
          from cloud infrastructure and CI/CD to full-stack product
          development and AI features. Client projects link to their live
          sites where they are public; personal and earlier work links to its
          source code.
        </motion.p>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 md:auto-rows-fr gap-7">
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            index={index}
            {...project}
            onOpenCaseStudy={() => setOpenProject(project)}
          />
        ))}
      </div>

      {openProject && (
        <CaseStudyModal project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </>
  );
};

export default SectionWrapper(Works, "projects");
