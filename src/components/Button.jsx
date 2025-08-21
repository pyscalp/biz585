import { motion } from 'framer-motion';

/**
 * Reusable Button component with variant support and hover effects.
 * @param {object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline'} [props.variant='primary'] - The button's visual style.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {Function} [props.onClick] - Click event handler.
 * @param {string} [props.type='button'] - Button type (e.g., 'submit', 'button').
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 */
function Button({ variant = 'primary', className = '', children, onClick, type = 'button', disabled = false }) {
  let baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-secondary text-white hover:bg-yellow-700 focus:ring-secondary';
      break;
    case 'secondary':
      variantClasses = 'bg-primary text-white hover:bg-green-900 focus:ring-primary';
      break;
    case 'outline':
      variantClasses = 'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary';
      break;
    default:
      variantClasses = 'bg-secondary text-white hover:bg-yellow-700 focus:ring-secondary';
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}

export default Button;