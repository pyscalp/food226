import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const Home = () => {
  const menuHighlights = [
    {
      imageSrc: '/images/seblak-original.svg',
      title: 'Seblak Original',
      description: 'Rasa klasik yang tak pernah salah. Pedasnya pas, toppingnya lengkap.',
      price: 'Rp 15.000',
    },
    {
      imageSrc: '/images/seblak-ceker.svg',
      title: 'Seblak Ceker Mercon',
      description: 'Paduan ceker empuk dengan kuah super pedas yang meledak di mulut.',
      price: 'Rp 18.000',
    },
    {
      imageSrc: '/images/seblak-spesial.svg',
      title: 'Seblak Spesial Ocha',
      description: 'Semua topping jadi satu! Porsi jumbo untuk kepuasan maksimal.',
      price: 'Rp 25.000',
    },
  ];

  const testimonials = [
    {
      name: 'Andi Pratama',
      quote: 'Seblaknya paling juara! Bumbunya medok, pedesnya nampol tapi bikin nagih. Wajib coba yang Spesial Ocha!',
    },
    {
      name: 'Citra Lestari',
      quote: 'Tempatnya bersih, pelayanannya cepat. Cekernya empuk banget, kuahnya seger. Selalu jadi pilihan utama kalau lagi pengen seblak.',
    },
    {
      name: 'Budi Santoso',
      quote: 'Harga terjangkau, rasa bintang lima. Porsinya juga banyak. Recommended banget buat kumpul bareng teman-teman.',
    },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center text-white bg-gradient-to-br from-primary to-secondary">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 p-4">
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif mb-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            Pedasnya Nagih, Rasanya Juara!
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            Selamat datang di Warung Seblak Ocha, tempat di mana setiap mangkuknya menyajikan sensasi pedas nikmat yang tak terlupakan.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Button as={Link} to="/menu" variant="secondary" className="text-lg">
              Lihat Menu Kami
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Menu Highlights Section */}
      <section className="py-16 lg:py-24 bg-light">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary">Menu Andalan Kami</h2>
            <p className="mt-4 text-lg text-gray-600">Cicipi varian terlaris yang jadi favorit semua orang.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuHighlights.map((item, index) => (
              <Card key={index} {...item} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/menu" className="inline-flex items-center font-semibold text-primary hover:text-red-700 transition-colors duration-300">
              Lihat Semua Menu <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary">Kata Pelanggan Setia</h2>
            <p className="mt-4 text-lg text-gray-600">Kami bangga bisa menyajikan kebahagiaan dalam semangkuk seblak.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-light p-8 rounded-lg shadow-md"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 italic mb-6">"{testimonial.quote}"</p>
                <p className="font-bold text-dark">{testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary text-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold font-serif mb-4">Siap Merasakan Pedasnya?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">Kunjungi warung kami atau hubungi untuk pemesanan. Kami tunggu kedatanganmu!</p>
          <Button as={Link} to="/kontak" variant="primary">
            Hubungi & Kunjungi Kami
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;