import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Globe, href: '#', name: 'Instagram' },
    { icon: Globe, href: '#', name: 'TikTok' },
    { icon: Globe, href: '#', name: 'Facebook' },
  ];

  const quickLinks = [
    { name: 'Tentang Kami', path: '/tentang' },
    { name: 'Menu Lengkap', path: '/menu' },
    { name: 'Galeri', path: '/galeri' },
    { name: 'Kontak', path: '/kontak' },
  ];

  return (
    <footer className="bg-dark text-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-serif font-bold text-secondary mb-4">
              Warung Seblak Ocha
            </h3>
            <p className="text-gray-300 text-sm">
              Menyajikan seblak dengan cita rasa otentik, pedasnya nampol, dan bumbu yang meresap sempurna.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Navigasi</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-300 hover:text-secondary transition-colors duration-300 text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Hubungi Kami</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 mt-1 text-secondary flex-shrink-0" />
                <span className="text-gray-300">Jl. Kenangan No. 123, Jakarta, Indonesia</span>
              </li>
              <li className="flex items-center">
                <Phone size={16} className="mr-3 text-secondary flex-shrink-0" />
                <a href="tel:+6281234567890" className="text-gray-300 hover:text-secondary transition-colors duration-300">(+62) 812-3456-7890</a>
              </li>
              <li className="flex items-center">
                <Mail size={16} className="mr-3 text-secondary flex-shrink-0" />
                <a href="mailto:info@seblakocha.com" className="text-gray-300 hover:text-secondary transition-colors duration-300">info@seblakocha.com</a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Ikuti Kami</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.href} aria-label={social.name} className="text-gray-300 hover:text-secondary transition-colors duration-300">
                  <social.icon size={24} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Warung Seblak Ocha. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;