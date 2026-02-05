import React from 'react';
import { Star } from 'lucide-react';

const GalleryPage = () => {
  const beforeAfter = [
    {
      before: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600',
      after: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600',
      treatment: 'Teeth Whitening',
      duration: '1 Session'
    },
    {
      before: 'https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=600',
      after: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600',
      treatment: 'Orthodontic Treatment',
      duration: '18 Months'
    },
    {
      before: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600',
      after: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600',
      treatment: 'Dental Implants',
      duration: '6 Months'
    },
    {
      before: 'https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=600',
      after: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600',
      treatment: 'Smile Makeover',
      duration: '3 Months'
    }
  ];

  const gallery = [
    'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800',
    'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800',
    'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800',
    'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800',
    'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800',
    'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800',
    'https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=800',
    'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800'
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-cyan-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/2 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white animate-fadeInUp">
            <h1 className="text-6xl font-black mb-6">Our Gallery</h1>
            <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
              Real transformations, real smiles, real results
            </p>
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Transformations</span>
            <h2 className="text-5xl font-black text-gray-800 mt-3">
              Before & After Results
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            {beforeAfter.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl overflow-hidden group animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src={item.before} alt="Before" className="w-full h-64 object-cover" />
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                      Before
                    </div>
                  </div>
                  <div className="relative">
                    <img src={item.after} alt="After" className="w-full h-64 object-cover" />
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                      After
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-gray-800 mb-2">{item.treatment}</h3>
                  <p className="text-gray-600">
                    <span className="font-semibold">Treatment Duration:</span> {item.duration}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Gallery */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Our Clinic</span>
            <h2 className="text-5xl font-black text-gray-800 mt-3">
              State-of-the-Art Facility
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer animate-fadeInUp"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Reviews */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-cyan-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white animate-fadeInUp">
            <h2 className="text-5xl font-black mb-8">What Patients Are Saying</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                { rating: 5, count: '2,500+', label: '5-Star Reviews' },
                { rating: 4.9, count: '98%', label: 'Satisfaction Rate' },
                { rating: 5, count: '10,000+', label: 'Happy Patients' }
              ].map((stat, index) => (
                <div key={index} className="text-center animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex justify-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-5xl font-black mb-2">{stat.count}</p>
                  <p className="text-blue-100 text-lg font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;
