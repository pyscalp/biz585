import { motion } from 'framer-motion';

/**
 * Reusable Card component for displaying content in a structured box.
 * @param {object} props - Component props.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {boolean} [props.animated=false] - If true, applies a fade-in animation on scroll.
 */
function Card({ className = '', children, animated = false }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.div
      className={`bg-white rounded-lg shadow-md p-6 ${className}`}
      variants={animated ? cardVariants : undefined}
      initial={animated ? "hidden" : undefined}
      whileInView={animated ? "visible" : undefined}
      viewport={animated ? { once: true, amount: 0.3 } : undefined}
    >
      {children}
    </motion.div>
  );
}

export default Card;