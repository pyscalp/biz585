import { motion } from 'framer-motion';

/**
 * Reusable component for section headings with animation.
 * @param {object} props - Component props.
 * @param {string} props.title - The main title of the section.
 * @param {string} [props.subtitle] - An optional subtitle for the section.
 * @param {string} [props.className=''] - Additional CSS classes for the container.
 */
function SectionHeading({ title, subtitle, className = '' }) {
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className={`text-center mb-12 ${className}`}>
      {subtitle && (
        <motion.p
          className="text-primary text-lg font-semibold mb-2"
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.h2
        className="text-4xl font-bold text-textDark mb-4"
        variants={textVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {title}
      </motion.h2>
      <motion.div
        className="w-24 h-1 bg-secondary mx-auto rounded-full"
        initial={{ width: 0 }}
        whileInView={{ width: 96 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: true, amount: 0.5 }}
      ></motion.div>
    </div>
  );
}

export default SectionHeading;