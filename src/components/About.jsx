import React from "react";
import {Tilt} from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services, certifications, achievements } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
// hello
const ServiceCard = ({ index, title, icon }) => (
  <Tilt className='xs:w-[250px] w-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
      >
        <img
          src={icon}
          alt='web-development'
          className='w-16 h-16 object-contain'
        />

        <h3 className='text-white text-[20px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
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
        I'm a Cloud, DevOps and Full-Stack Software Engineer with 3+ years of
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
        variants={fadeIn("", "", 0.2, 1)}
        className='mt-8 grid sm:grid-cols-2 gap-6 max-w-4xl'
      >
        <div>
          <p className={styles.sectionSubText}>Certifications</p>
          <ul className='mt-3 space-y-2'>
            {certifications.map((cert) => (
              <li key={cert.title} className='text-white text-[15px]'>
                {cert.title}
                <span className='block text-secondary text-[13px]'>
                  {cert.issuer}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={styles.sectionSubText}>Achievements</p>
          <ul className='mt-3 space-y-2'>
            {achievements.map((item) => (
              <li key={item.title} className='text-white text-[15px]'>
                {item.title}
                <span className='block text-secondary text-[13px]'>
                  {item.issuer}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
