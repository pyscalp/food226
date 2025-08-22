import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.imageSrc
 * @param {string} props.title
 * @param {string} props.description
 * @param {string} [props.price]
 */
const Card = ({ imageSrc, title, description, price }) => {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <img
        src={imageSrc}
        alt={title}
        className="w-full h-48 object-cover"
        loading="lazy"
      />
      <div className="p-6">
        <h3 className="text-xl font-bold font-serif text-primary mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        {price && (
          <p className="text-lg font-semibold text-accent">{price}</p>
        )}
      </div>
    </motion.div>
  );
};

export default Card;