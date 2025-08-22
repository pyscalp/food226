import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Button from '../components/Button';

const Contact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    // In a real app, you would handle form submission here (e.g., send to an API)
    console.log(data);
    alert('Pesan Anda telah terkirim! (Simulasi)');
  };

  const infoItems = [
    { icon: MapPin, title: 'Alamat Kami', text: 'Jl. Kenangan No. 123, Jakarta, Indonesia' },
    { icon: Phone, title: 'Telepon', text: '(+62) 812-3456-7890', href: 'tel:+6281234567890' },
    { icon: Mail, title: 'Email', text: 'info@seblakocha.com', href: 'mailto:info@seblakocha.com' },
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
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-primary">Hubungi Kami</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Punya pertanyaan, saran, atau ingin pesan? Jangan ragu untuk menghubungi kami.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-light p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl font-bold text-accent mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-dark">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  {...register('name', { required: 'Nama tidak boleh kosong' })}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary"
                />
                {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-dark">Email</label>
                <input
                  type="email"
                  id="email"
                  {...register('email', { required: 'Email tidak boleh kosong', pattern: { value: /^\S+@\S+$/i, message: 'Format email tidak valid' } })}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary"
                />
                {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-dark">Pesan</label>
                <textarea
                  id="message"
                  rows="4"
                  {...register('message', { required: 'Pesan tidak boleh kosong' })}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary"
                ></textarea>
                {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>}
              </div>
              <div>
                <Button type="submit" variant="primary" className="w-full flex items-center justify-center">
                  Kirim Pesan <Send size={18} className="ml-2" />
                </Button>
              </div>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="space-y-8">
              {infoItems.map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 bg-secondary p-3 rounded-full">
                    <item.icon className="h-6 w-6 text-dark" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-accent">{item.title}</h3>
                    {item.href ? (
                      <a href={item.href} className="text-gray-600 hover:text-primary">{item.text}</a>
                    ) : (
                      <p className="text-gray-600">{item.text}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-accent mb-4">Lokasi Kami</h3>
              <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
                {/* This is a placeholder for an embedded map. */}
                <div className="bg-gray-300 flex items-center justify-center">
                  <p className="text-gray-500 font-medium">Google Maps Placeholder</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;