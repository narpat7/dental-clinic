import React from 'react';

const AboutPage = () => {
  const values = [
    { icon: '🎯', title: 'Excellence', description: 'We strive for perfection in every procedure and patient interaction.' },
    { icon: '💙', title: 'Compassion', description: 'Your comfort and wellbeing are our top priorities.' },
    { icon: '🔬', title: 'Innovation', description: 'Using the latest technology and techniques in dentistry.' },
    { icon: '🤝', title: 'Integrity', description: 'Honest, transparent communication with every patient.' }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-cyan-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white animate-fadeInUp">
            <h1 className="text-6xl font-black mb-6">About BrightSmile</h1>
            <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
              Dedicated to providing exceptional dental care with compassion, expertise, and state-of-the-art technology
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-fadeInUp">
              <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="text-5xl font-black text-gray-800 mt-3 mb-6">
                15 Years of Transforming Smiles
              </h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded in 2009, BrightSmile Dental Care Center began with a simple mission: to make quality dental care accessible, comfortable, and transformative for everyone.
                </p>
                <p>
                  What started as a small practice with two dentists has grown into a comprehensive dental center with over 50 specialists, serving more than 10,000 satisfied patients.
                </p>
                <p>
                  Our commitment to excellence, continuous education, and patient-centered care has made us the most trusted dental clinic in the region.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-blue-50 rounded-2xl">
                  <p className="text-4xl font-black text-blue-700">15+</p>
                  <p className="text-gray-600 font-semibold mt-2">Years of Service</p>
                </div>
                <div className="text-center p-6 bg-cyan-50 rounded-2xl">
                  <p className="text-4xl font-black text-cyan-700">50+</p>
                  <p className="text-gray-600 font-semibold mt-2">Expert Dentists</p>
                </div>
              </div>
            </div>
            <div className="relative animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <div className="absolute -top-6 -right-6 w-full h-full bg-gradient-to-br from-blue-200 to-cyan-200 rounded-3xl transform rotate-3" />
              <img
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800"
                alt="Dental Clinic"
                className="relative rounded-3xl shadow-2xl object-cover w-full h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="text-5xl font-black text-gray-800 mt-3">
              What We Stand For
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center group animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Our Facility</span>
            <h2 className="text-5xl font-black text-gray-800 mt-3 mb-4">
              State-of-the-Art Technology
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Equipped with the latest dental technology to provide you with the best care possible
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { image: 'https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=800', title: 'Modern Equipment' },
              { image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800', title: 'Comfortable Rooms' },
              { image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800', title: 'Advanced Lab' }
            ].map((item, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-3xl shadow-xl group animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-3xl font-black text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
