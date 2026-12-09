import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({experience}) => (
  <VerticalTimelineElement
  contentStyle={{background : 'rgb(var(--c-tertiary))' , color : 'rgb(var(--c-heading))', boxShadow: '0 3px 0 rgb(var(--c-black-200))'}}
  contentArrowStyle={{borderRight : '7px solid rgb(var(--c-tertiary))'}}
  date={experience.date}
  dateClassName="text-white"
  iconStyle={{background : experience.iconBg}}
  icon = {
    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full">
      <img
        src={experience.icon}
        alt={experience.company_name}
        className="h-full w-full object-cover"
      />
    </div>
  }
  >
   <div>
    <h3 className="text-white text-[24px] font-bold">
      {experience.title}
    </h3>
    <p className="text-secondary text-[16px] font-semibold" style={{margin : 0}}>
      {experience.company_name}
    </p>
   </div>

   <ul className="mt-5 list-disc ml-5 space-y-2">

   {experience.points.map((point, index) => (
    <li 
    key={`experience-point-${index}`}
    className="text-white-100 text-[14px] pl-1 tracking-wider "
    >
      {point}
    </li>
   ))}

   </ul>

  </VerticalTimelineElement>
)
const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>

      <p className={styles.heroSubText}>
        What I have Done so far
      </p>
      <h2 className={styles.heroHeadText}>
        Work Experience
      </h2>

      </motion.div>

      <div className="mt-20 flex flex-col">
      <VerticalTimeline lineColor="rgb(var(--c-secondary) / 0.5)">
        {experiences.map((experience,index)=> (
          <ExperienceCard key={index} experience={experience} />
        ))}
      </VerticalTimeline>

      </div>
    </>
  )
}

export default SectionWrapper(Experience,'work');
