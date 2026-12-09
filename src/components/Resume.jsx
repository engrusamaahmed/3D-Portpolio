import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { resume } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import useNearView from "../hooks/useNearView";

const Resume = () => {
  const [frameRef, showPdf] = useNearView("400px 0px");

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My CV</p>
        <h2 className={styles.sectionHeadText}>Resume.</h2>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6'
      >
        <p className='text-secondary text-[17px] max-w-3xl leading-[30px]'>
          Read my CV right here, or download it as a PDF.
        </p>

        <div className='flex flex-wrap gap-3'>
          <a
            href={resume.pdf}
            download={resume.pdfName}
            className='bg-[#915EFF] hover:bg-[#7a45f0] py-3 px-6 rounded-xl text-[#fff] font-bold transition-colors'
          >
            Download PDF
          </a>
          <a
            href={resume.pdf}
            target='_blank'
            rel='noreferrer'
            className='bg-tertiary hover:bg-black-100 py-3 px-6 rounded-xl text-white font-bold border border-[#915EFF]/40 transition-colors'
          >
            Open in new tab ↗
          </a>
        </div>
      </motion.div>

      <motion.div
        variants={fadeIn("up", "spring", 0.2, 0.75)}
        className='mt-10 green-pink-gradient p-[1px] rounded-2xl shadow-card'
      >
        {/* Phones and tablets often can't show a PDF inline, so they get the buttons above instead. */}
        <div ref={frameRef} className='hidden md:block bg-tertiary rounded-2xl overflow-hidden'>
          {showPdf ? (
            <iframe
              src={`${resume.pdf}#view=FitH&toolbar=1`}
              title='Engr Usama Ahmed CV'
              className='w-full h-[85vh] min-h-[600px] bg-[#fff]'
            />
          ) : (
            <div className='w-full h-[85vh] min-h-[600px] bg-[#fff]' />
          )}
        </div>
        <div className='md:hidden bg-tertiary rounded-2xl p-6 text-center'>
          <p className='text-white font-bold text-[18px]'>Engr Usama Ahmed CV</p>
          <p className='mt-2 text-secondary text-[14px]'>
            Tap &quot;Open in new tab&quot; to read it, or download the PDF above.
          </p>
        </div>
      </motion.div>
    </>
  );
};

export default SectionWrapper(Resume, "resume");
