import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {'primary' | 'secondary'} [props.variant='primary']
 * @param {string} [props.className]
 * @param {React.ElementType} [props.as='button']
 * @param {object} [props.otherProps]
 */
const Button = ({ children, variant = 'primary', className = '', as: Component = 'button', ...otherProps }) => {
  const baseClasses = 'px-6 py-3 font-semibold rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variants = {
    primary: 'bg-primary text-white hover:bg-red-700 focus:ring-primary',
    secondary: 'bg-secondary text-dark hover:bg-amber-500 focus:ring-secondary',
  };

  const combinedClasses = `${baseClasses} ${variants[variant]} ${className}`;

  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Component className={combinedClasses} {...otherProps}>
        {children}
      </Component>
    </motion.div>
  );
};

export default Button;