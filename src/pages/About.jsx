import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Zap, Star } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Star,
      title: 'Rasa Otentik',
      description: 'Kami menggunakan resep warisan dengan bumbu rahasia yang membuat rasa seblak kami khas dan tak tertandingi.',
    },
    {
      icon: Heart,
      title: 'Bahan Berkualitas',
      description: 'Hanya bahan-bahan segar dan pilihan terbaik yang kami gunakan untuk menjamin kualitas di setiap mangkuknya.',
    },
    {
      icon: Zap,
      title: 'Pelayanan Cepat & Ramah',
      description: 'Kami berkomitmen untuk memberikan pengalaman terbaik, mulai dari pesanan hingga seblak siap dinikmati.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    },
  };

  return (
    <div className="bg-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-primary">Tentang Warung Seblak Ocha</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Lebih dari sekadar makanan, kami menyajikan cerita dan kehangatan dalam setiap suapan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
          >
            <img src="/images/gallery-3.svg" alt="Warung Seblak Ocha" className="rounded-lg shadow-xl w-full h-auto" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold font-serif text-accent mb-4">Kisah di Balik Semangkuk Seblak</h2>
            <p className="text-gray-700 mb-4">
              Warung Seblak Ocha berawal dari kecintaan sang pemilik, "Teh Ocha", terhadap kuliner pedas khas Sunda. Dengan tekad untuk melestarikan resep keluarga, Teh Ocha membuka warung kecil ini dengan harapan dapat berbagi kelezatan seblak otentik kepada semua orang.
            </p>
            <p className="text-gray-700">
              Setiap bumbu diracik dengan penuh cinta, dan setiap bahan dipilih dengan teliti. Bagi kami, kepuasan pelanggan adalah prioritas utama, dan senyum mereka setelah mencicipi seblak kami adalah penghargaan terbesar.
            </p>
          </motion.div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-12">Nilai-Nilai Kami</h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {values.map((value, index) => (
              <motion.div key={index} className="text-center p-6 bg-white rounded-lg shadow-md" variants={itemVariants}>
                <div className="flex justify-center mb-4">
                  <div className="bg-secondary p-4 rounded-full">
                    <value.icon size={32} className="text-dark" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-accent mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;