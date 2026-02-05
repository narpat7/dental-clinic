import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = ({ setCurrentPage }) => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-blue-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <img src={logo} alt="Logo" className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110" />
              <div>
                <h3 className="text-xl font-bold">BrightSmile</h3>
                <p className="text-xs text-blue-200">Dental Care Center</p>
              </div>
            </div>
            <p className="text-blue-100 leading-relaxed mb-4">
              Your trusted partner for comprehensive dental care and beautiful smiles since 2009.
            </p>
            <div className="flex space-x-3">
              {[
                { Icon: Facebook, link: '#' },
                { Icon: Instagram, link: '#' },
                { Icon: Twitter, link: '#' },
                { Icon: Linkedin, link: '#' }
              ].map(({ Icon }, index) => (
                <button
                  key={index}
                  className="w-10 h-10 bg-white/10 backdrop-blur-lg rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['home', 'about', 'services', 'team'].map((page) => (
                <li key={page}>
                  <button
                    onClick={() => setCurrentPage(page)}
                    className="text-blue-100 hover:text-white transition-colors capitalize"
                  >
                    {page === 'home' ? 'Home' : page === 'about' ? 'About Us' : page === 'services' ? 'Services' : 'Our Team'}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-blue-100">
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('services');
                    setTimeout(() => {
                      const el = document.getElementById('general-dentistry');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="hover:text-white transition-colors w-full text-left"
                >
                  General Dentistry
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('services');
                    setTimeout(() => {
                      const el = document.getElementById('cosmetic-dentistry');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="hover:text-white transition-colors w-full text-left"
                >
                  Cosmetic Dentistry
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('services');
                    setTimeout(() => {
                      const el = document.getElementById('orthodontics');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="hover:text-white transition-colors w-full text-left"
                >
                  Orthodontics
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('services');
                    setTimeout(() => {
                      const el = document.getElementById('dental-implants');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="hover:text-white transition-colors w-full text-left"
                >
                  Dental Implants
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('services');
                    setTimeout(() => {
                      const el = document.getElementById('emergency-care');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="hover:text-white transition-colors w-full text-left"
                >
                  Emergency Care
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-3 text-blue-100">
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@brightsmile.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span>123 Dental Street<br />Healthcare City, HC 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-blue-200 text-sm">
              © 2026 BrightSmile Dental Care. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-blue-200">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
              <button className="hover:text-white transition-colors">Cookie Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
