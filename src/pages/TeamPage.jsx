import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const TeamPage = () => {
  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Dental Officer',
      specialty: 'Cosmetic & Restorative Dentistry',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      bio: '15+ years of experience in transforming smiles. Specializes in complex cosmetic cases.',
      credentials: ['DDS, Harvard School of Dental Medicine', 'Board Certified', 'Fellowship in Cosmetic Dentistry']
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Senior Orthodontist',
      specialty: 'Orthodontics & Invisalign',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      bio: 'Expert in clear aligner therapy and modern orthodontic solutions for all ages.',
      credentials: ['DMD, University of Pennsylvania', 'Invisalign Diamond Provider', 'American Board of Orthodontics']
    },
    {
      name: 'Dr. Emily Rodriguez',
      role: 'Pediatric Dentist',
      specialty: 'Children\'s Dentistry',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      bio: 'Dedicated to making dental visits fun and stress-free for children.',
      credentials: ['DDS, NYU College of Dentistry', 'Pediatric Dentistry Certification', 'Child Psychology Training']
    },
    {
      name: 'Dr. James Wilson',
      role: 'Oral Surgeon',
      specialty: 'Dental Implants & Surgery',
      image: 'https://randomuser.me/api/portraits/men/52.jpg',
      bio: 'Specializes in complex surgical procedures and dental implant placements.',
      credentials: ['DMD, Columbia University', 'Oral Surgery Board Certified', '1000+ Successful Implants']
    },
    {
      name: 'Dr. Lisa Anderson',
      role: 'Endodontist',
      specialty: 'Root Canal Specialist',
      image: 'https://randomuser.me/api/portraits/women/32.jpg',
      bio: 'Expert in pain-free root canal treatments using advanced microsurgery techniques.',
      credentials: ['DDS, UCLA School of Dentistry', 'Endodontic Specialty Certification', 'Microscopic Dentistry Expert']
    },
    {
      name: 'Dr. Robert Taylor',
      role: 'Periodontist',
      specialty: 'Gum Disease & Implants',
      image: 'https://randomuser.me/api/portraits/men/67.jpg',
      bio: 'Focuses on gum health, bone grafting, and implant-supported restorations.',
      credentials: ['DMD, Boston University', 'Board Certified Periodontist', 'Laser Dentistry Specialist']
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-cyan-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white animate-fadeInUp">
            <h1 className="text-6xl font-black mb-6">Meet Our Expert Team</h1>
            <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
              Award-winning dentists committed to your oral health and beautiful smile
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-bold mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm mb-4">{member.specialty}</p>
                  <div className="space-y-2">
                    {member.credentials.map((cred, i) => (
                      <div key={i} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{cred}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-5xl font-black text-gray-800 mt-3">
              Expert Care You Can Trust
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: '🎓', title: 'Highly Qualified', desc: 'Board-certified dentists with advanced training' },
              { icon: '💼', title: 'Experience', desc: 'Combined 100+ years of dental expertise' },
              { icon: '🏆', title: 'Award-Winning', desc: 'Recognized for excellence in patient care' },
              { icon: '💡', title: 'Continuing Education', desc: 'Always learning the latest techniques' }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl group hover:shadow-xl transition-all duration-300 animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-black text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeamPage;
