import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';

const Menu = () => {
  const menuItems = [
    {
      imageSrc: '/images/seblak-original.svg',
      title: 'Seblak Original',
      description: 'Kerupuk, makaroni, telur, sayuran, dan sosis dengan kuah pedas original.',
      price: 'Rp 15.000',
    },
    {
      imageSrc: '/images/seblak-ceker.svg',
      title: 'Seblak Ceker Mercon',
      description: 'Seblak original ditambah ceker ayam empuk yang dimasak dengan bumbu mercon.',
      price: 'Rp 18.000',
    },
    {
      imageSrc: '/images/seblak-spesial.svg',
      title: 'Seblak Spesial Ocha',
      description: 'Komplit! Isian original ditambah ceker, bakso, siomay, dan tulang.',
      price: 'Rp 25.000',
    },
    {
      imageSrc: '/images/gallery-1.svg',
      title: 'Seblak Tulang Rangu',
      description: 'Sensasi kriuk tulang rangu sapi dalam kuah seblak yang pedas dan gurih.',
      price: 'Rp 20.000',
    },
    {
      imageSrc: '/images/gallery-2.svg',
      title: 'Seblak Seafood',
      description: 'Isian kerupuk, udang, cumi, dan bakso ikan untuk para pecinta hidangan laut.',
      price: 'Rp 22.000',
    },
    {
      imageSrc: '/images/gallery-4.svg',
      title: 'Seblak Mie',
      description: 'Porsi mengenyangkan dengan tambahan mie instan dalam kuah seblak favoritmu.',
      price: 'Rp 17.000',
    },
  ];

  const toppings = [
    'Ekstra Telur', 'Ekstra Sosis', 'Bakso Aci', 'Siomay Kering', 'Batagor Kering', 'Kwetiau', 'Jamur Enoki', 'Keju Mozzarella'
  ];

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-primary">Menu Lengkap Kami</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Pilih level pedasmu dan nikmati berbagai varian seblak yang kami tawarkan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {menuItems.map((item, index) => (
            <Card key={index} {...item} />
          ))}
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold font-serif text-center text-primary mb-8">Topping Tambahan</h2>
          <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-center">
            {toppings.map((topping, index) => (
              <motion.div
                key={index}
                className="bg-light p-4 rounded-lg shadow-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <p className="font-medium text-dark">{topping}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;