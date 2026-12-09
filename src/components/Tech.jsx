import { styles } from '../styles';
import { technologies } from '../constants';

// One tile per technology. A separate 3D canvas for each icon blows past the
// WebGL context limit on desktop (the hero canvas then goes black) and mobile
// browsers reload the page.
const TechTile = ({ name, icon, index }) => (
  <div className='flex flex-col items-center gap-2'>
    <div
      className='tech-tile w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#fff8eb] flex items-center justify-center shadow-card transition-shadow duration-300 hover:shadow-[0_12px_30px_-12px_rgba(145,94,255,0.85)]'
      style={{ animationDelay: `${(index % 4) * 0.35}s` }}
    >
      <img src={icon} alt={name} loading='lazy' className='w-11 h-11 sm:w-12 sm:h-12 object-contain' />
    </div>
    <p className='text-secondary text-[12px] sm:text-[13px] text-center'>{name}</p>
  </div>
);

const Tech = () => {
  return (
    <section className={`${styles.padding} max-w-7xl mx-auto relative z-0`}>
      <div className='grid grid-cols-3 xs:grid-cols-4 sm:grid-cols-5 lg:grid-cols-6 gap-x-4 gap-y-8 sm:gap-x-6'>
        {technologies.map((tech, index) => (
          <TechTile key={tech.name} index={index} {...tech} />
        ))}
      </div>
    </section>
  );
};

export default Tech;
