import React from 'react';
import { Users, Award, Star, CheckCircle2, ArrowRight, ChevronRight } from 'lucide-react';

const HomePage = ({ setCurrentPage }) => {
  const stats = [
    { icon: Users, value: '10,000+', label: 'Happy Patients' },
    { icon: Award, value: '15+', label: 'Years Experience' },
    { icon: Star, value: '4.9/5', label: 'Patient Rating' },
    { icon: CheckCircle2, value: '50+', label: 'Expert Dentists' }
  ];

  const services = [
    {
      title: 'General Dentistry',
      description: 'Comprehensive oral health care including checkups, cleanings, and preventive treatments.',
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800',
      gradient: 'from-blue-500 to-cyan-400'
    },
    {
      title: 'Cosmetic Dentistry',
      description: 'Transform your smile with teeth whitening, veneers, and aesthetic treatments.',
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800',
      gradient: 'from-purple-500 to-pink-400'
    },
    {
      title: 'Orthodontics',
      description: 'Straighten your teeth with braces, clear aligners, and modern orthodontic solutions.',
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800',
      gradient: 'from-green-500 to-teal-400'
    },
    {
      title: 'Dental Implants',
      description: 'Permanent tooth replacement solutions with natural-looking results.',
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800',
      gradient: 'from-orange-500 to-yellow-400'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Patient',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      rating: 5,
      text: 'The best dental experience I\'ve ever had! The staff is incredibly professional and caring. My smile has never looked better!'
    },
    {
      name: 'Michael Chen',
      role: 'Patient',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      rating: 5,
      text: 'I was terrified of dentists, but the team here made me feel comfortable. The painless procedures and gentle approach are amazing!'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Patient',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      rating: 5,
      text: 'From consultation to treatment, everything was perfect. They use the latest technology and really care about their patients.'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-cyan-500/5 to-purple-600/10" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fadeInUp">
              <div className="inline-block">
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-bold">
                  ⭐ #1 Dental Clinic in the City
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                <span className="bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-800 bg-clip-text text-transparent">
                  Your Perfect
                </span>
                <br />
                <span className="text-gray-800">Smile Starts Here</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Experience world-class dental care with cutting-edge technology and compassionate professionals. 
                We're committed to making every visit comfortable and every smile beautiful.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => setCurrentPage('services')}
                  className="px-8 py-4 border-2 border-blue-600 text-blue-700 rounded-xl font-bold hover:bg-blue-50 transition-all duration-300"
                >
                  Explore Services
                </button>
              </div>
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img
                      key={i}
                      src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${i * 10}.jpg`}
                      alt="Patient"
                      className="w-12 h-12 rounded-full border-4 border-white shadow-lg"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 font-semibold mt-1">Trusted by 10,000+ patients</p>
                </div>
              </div>
            </div>

            <div className="relative animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <div className="relative">
                <div className="absolute -top-6 -right-6 w-full h-full bg-gradient-to-br from-blue-200 to-cyan-200 rounded-3xl transform rotate-6" />
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800"
                  alt="Dental Clinic"
                  className="relative rounded-3xl shadow-2xl object-cover w-full h-[600px]"
                />
                <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-2xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className="text-3xl font-black text-gray-800">99%</p>
                      <p className="text-sm text-gray-600">Success Rate</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-cyan-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center group animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-10 h-10 text-white" />
                  </div>
                </div>
                <p className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}</p>
                <p className="text-blue-100 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-5xl font-black text-gray-800 mt-3 mb-4">
              Complete Dental Care Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From routine checkups to advanced cosmetic procedures, we offer comprehensive dental services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const idMap = {
                'General Dentistry': 'general-dentistry',
                'Cosmetic Dentistry': 'cosmetic-dentistry',
                'Orthodontics': 'orthodontics',
                'Dental Implants': 'dental-implants',
              };
              const sectionId = idMap[service.title] || undefined;
              return (
                <div
                  key={index}
                  className="group cursor-pointer animate-fadeInUp"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => {
                    if (sectionId) {
                      setCurrentPage('services');
                      setTimeout(() => {
                        const el = document.getElementById(sectionId);
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    } else {
                      setCurrentPage('services');
                    }
                  }}
                >
                  <div className="relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                      <p className="text-sm text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {service.description}
                      </p>
                    </div>
                    <div className={`absolute top-4 right-4 w-12 h-12 bg-gradient-to-br ${service.gradient} rounded-full flex items-center justify-center group-hover:scale-125 transition-transform duration-300`}>
                      <ChevronRight className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => setCurrentPage('services')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 inline-flex items-center space-x-2"
            >
              <span>View All Services</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-5xl font-black text-gray-800 mt-3 mb-4">
              What Our Patients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories from real patients who trusted us with their smiles
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover ring-4 ring-blue-200"
                  />
                  <div>
                    <p className="font-bold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl font-black text-white mb-6 animate-fadeInUp">
            Ready for Your Best Smile?
          </h2>
          <p className="text-2xl text-blue-100 mb-10 animate-fadeInUp" style={{ animationDelay: '100ms' }}>
            Book your appointment today and experience the difference of exceptional dental care
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fadeInUp" style={{ animationDelay: '200ms' }}>
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-10 py-5 bg-white text-blue-700 rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Schedule Consultation
            </button>
            <button className="px-10 py-5 border-2 border-white text-white rounded-xl font-bold hover:bg-white hover:text-blue-700 transition-all duration-300">
              Call: (555) 123-4567
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
