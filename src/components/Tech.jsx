import React from 'react';
import {BallCanvas} from './canvas';
import {SectionWrapper} from '../hoc';
import { technologies } from '../constants';
import useMediaQuery from '../hooks/useMediaQuery';

// Phones get light icon tiles: twelve 3D canvases is more WebGL than mobile
// browsers allow at once, and older iPhones blank or reload the page.
const TechTile = ({ name, icon, index }) => (
  <div className='flex flex-col items-center gap-2'>
    <div
      className='tech-tile w-20 h-20 rounded-full bg-[#fff8eb] flex items-center justify-center shadow-card'
      style={{ animationDelay: `${(index % 4) * 0.35}s` }}
    >
      <img src={icon} alt={name} loading='lazy' className='w-11 h-11 object-contain' />
    </div>
    <p className='text-secondary text-[12px] text-center'>{name}</p>
  </div>
);

const Tech = () => {
  const isMobile = useMediaQuery('(max-width: 767px)');

  if (isMobile) {
    return (
      <div className='grid grid-cols-3 xs:grid-cols-4 gap-x-4 gap-y-6'>
        {technologies.map((tech, index) => (
          <TechTile key={tech.name} index={index} {...tech} />
        ))}
      </div>
    );
  }

  return (
    <div className='flex flex-row flex-wrap justify-center gap-10'>
      {technologies.map((technoLogy) => (
        <div className='h-28 w-28' key={technoLogy.name}>
          <BallCanvas icon={technoLogy.icon}/>
        </div>
      ))}
    </div>
  )
}

export default Tech
