import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      title: 'General Dentistry',
      icon: '🦷',
      gradient: 'from-blue-500 to-cyan-400',
      treatments: [
        'Dental Checkups & Cleanings',
        'Cavity Fillings',
        'Root Canal Treatment',
        'Tooth Extractions',
        'Gum Disease Treatment',
        'Fluoride Treatment'
      ],
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800',
      description: 'Comprehensive preventive and restorative dental care for the whole family.'
    },
    {
      title: 'Cosmetic Dentistry',
      icon: '✨',
      gradient: 'from-purple-500 to-pink-400',
      treatments: [
        'Teeth Whitening',
        'Porcelain Veneers',
        'Dental Bonding',
        'Smile Makeovers',
        'Gum Contouring',
        'Composite Fillings'
      ],
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800',
      description: 'Transform your smile with our advanced cosmetic dental procedures.'
    },
    {
      title: 'Orthodontics',
      icon: '🎯',
      gradient: 'from-green-500 to-teal-400',
      treatments: [
        'Metal Braces',
        'Ceramic Braces',
        'Clear Aligners (Invisalign)',
        'Retainers',
        'Orthodontic Appliances',
        'Early Intervention'
      ],
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800',
      description: 'Straighten your teeth and perfect your bite with modern orthodontic solutions.'
    },
    {
      title: 'Dental Implants',
      icon: '🔩',
      gradient: 'from-orange-500 to-yellow-400',
      treatments: [
        'Single Tooth Implants',
        'Multiple Tooth Implants',
        'Full Arch Restoration',
        'Implant-Supported Dentures',
        'Bone Grafting',
        'Sinus Lift'
      ],
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800',
      description: 'Permanent tooth replacement solutions that look and feel natural.'
    },
    {
      title: 'Pediatric Dentistry',
      icon: '👶',
      gradient: 'from-pink-500 to-rose-400',
      treatments: [
        'Children\'s Dental Exams',
        'Preventive Care',
        'Dental Sealants',
        'Fluoride Treatments',
        'Cavity Treatment',
        'Habit Counseling'
      ],
      image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800',
      description: 'Specialized dental care for children in a fun, friendly environment.'
    },
    {
      title: 'Emergency Dental Care',
      icon: '🚨',
      gradient: 'from-red-500 to-orange-400',
      treatments: [
        'Toothache Relief',
        'Broken Tooth Repair',
        'Lost Filling Replacement',
        'Abscess Treatment',
        'Knocked-Out Tooth',
        'Soft Tissue Injuries'
      ],
      image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800',
      description: '24/7 emergency dental services when you need them most.'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-cyan-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white animate-fadeInUp">
            <h1 className="text-6xl font-black mb-6">Our Services</h1>
            <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive dental care solutions tailored to your unique needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => {
              // Map service titles to ids for anchor navigation
              const idMap = {
                'General Dentistry': 'general-dentistry',
                'Cosmetic Dentistry': 'cosmetic-dentistry',
                'Orthodontics': 'orthodontics',
                'Dental Implants': 'dental-implants',
                'Emergency Dental Care': 'emergency-care',
              };
              const sectionId = idMap[service.title] || undefined;
              return (
                <div
                  key={index}
                  id={sectionId}
                  className={`grid md:grid-cols-2 gap-12 items-center animate-fadeInUp ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                  style={{ animationDelay: `${index * 100}ms`, scrollMarginTop: '100px' }}
                >
                  <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                    <div className="relative">
                      <div className={`absolute -top-6 -left-6 w-full h-full bg-gradient-to-br ${service.gradient} opacity-20 rounded-3xl transform ${index % 2 === 0 ? 'rotate-3' : '-rotate-3'}`} />
                      <img
                        src={service.image}
                        alt={service.title}
                        className="relative rounded-3xl shadow-2xl object-cover w-full h-96"
                      />
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center text-4xl`}>
                        {service.icon}
                      </div>
                      <h2 className="text-4xl font-black text-gray-800">{service.title}</h2>
                    </div>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="space-y-3">
                      {service.treatments.map((treatment, i) => (
                        <div key={i} className="flex items-center space-x-3">
                          <div className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full`} />
                          <span className="text-gray-700 font-medium">{treatment}</span>
                        </div>
                      ))}
                    </div>
                    <button className={`mt-8 px-8 py-4 bg-gradient-to-r ${service.gradient} text-white rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300`}>
                      Learn More
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Pricing</span>
            <h2 className="text-5xl font-black text-gray-800 mt-3 mb-4">
              Transparent, Affordable Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe in honest pricing with no hidden fees. Insurance and payment plans available.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Basic Care', price: '$99', features: ['Dental Checkup', 'Professional Cleaning', 'X-rays', 'Consultation'] },
              { title: 'Complete Care', price: '$299', features: ['Everything in Basic', 'Fluoride Treatment', 'Oral Cancer Screening', 'Custom Treatment Plan', 'Priority Booking'], featured: true },
              { title: 'Premium Care', price: '$599', features: ['Everything in Complete', 'Teeth Whitening', 'Cosmetic Consultation', 'VIP Treatment', '24/7 Emergency Care'] }
            ].map((plan, index) => (
              <div
                key={index}
                className={`p-8 rounded-3xl ${plan.featured ? 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-2xl scale-105' : 'bg-gray-50 text-gray-800'} animate-fadeInUp`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-2xl font-black mb-2">{plan.title}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-black">{plan.price}</span>
                  <span className={plan.featured ? 'text-blue-100' : 'text-gray-600'}>/visit</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <CheckCircle2 className={`w-5 h-5 ${plan.featured ? 'text-white' : 'text-blue-600'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${plan.featured ? 'bg-white text-blue-700 hover:bg-blue-50' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
