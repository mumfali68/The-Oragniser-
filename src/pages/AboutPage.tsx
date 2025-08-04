import React from 'react';
import { Users, MapPin, Phone, Mail, Clock } from 'lucide-react';

const AboutPage: React.FC = () => {
  const teamMembers = [
    {
      name: 'Akram Khan',
      role: 'Founder & CEO',
      bio: 'With over 15 years in event management, Akram brings visionary leadership to every project.',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg'
    },
    {
      name: 'Priya Sharma',
      role: 'Creative Director',
      bio: 'Priya transforms concepts into stunning visual experiences with her design expertise.',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg'
    },
    {
      name: 'Rajiv Mehta',
      role: 'Operations Head',
      bio: 'Rajiv ensures flawless execution with his meticulous planning and vendor management.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg'
    },
    {
      name: 'Sunita Patel',
      role: 'Sports Events Specialist',
      bio: 'Sunita brings 10+ years of experience in managing large-scale sports tournaments.',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg'
    }
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">About The Organiser</h1>
          <div className="max-w-3xl mx-auto">
            <p className="text-xl text-gray-600 mb-8">
              Bringing imagination to reality since 2010
            </p>
            <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl p-8 text-white text-left">
              <p className="text-lg italic">
                "The Organiser Pvt Ltd is a top and well-known event planner and organizer, 
                bringing imagination to reality. Our dedicated team weaves dreams into exceptional 
                experiences across weddings, corporate events, seminars, destination celebrations, 
                and large-scale sports events."
              </p>
            </div>
          </div>
        </div>

        {/* Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Journey</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Founded in 2010 in Ranchi, The Organiser began with a simple mission: to transform 
                ordinary events into extraordinary experiences. What started as a small team of three 
                passionate individuals has grown into Jharkhand's premier event management company.
              </p>
              <p>
                Over the past decade, we've curated more than 500 events, each with its unique 
                challenges and triumphs. From intimate wedding celebrations to large-scale sports 
                tournaments with thousands of participants, our commitment to excellence remains 
                unwavering.
              </p>
              <p>
                Our evolution has been marked by continuous innovation. In 2018, we pioneered 
                sports event management in the region, filling a critical gap in professional 
                tournament organization. Today, we're proud to be the go-to partner for schools, 
                colleges, and professional sports associations across Eastern India.
              </p>
            </div>
          </div>
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96 flex items-center justify-center text-gray-500">
            Company History Timeline Infographic
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Meet Our Team</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Passionate professionals dedicated to making your event extraordinary
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                  <p className="text-blue-600 mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl p-12 text-white mb-20">
          <h2 className="text-3xl font-bold mb-10 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Creativity</h3>
              <p>Innovative solutions that transform visions into memorable experiences</p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Precision</h3>
              <p>Meticulous attention to every detail for flawless execution</p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Passion</h3>
              <p>Genuine enthusiasm that elevates every event we touch</p>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Get In Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Our Office</h3>
              <div className="space-y-4 text-gray-600">
                <div className="flex items-start">
                  <MapPin className="text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <span>Opposite Of Road No-3, Near Hotel Jagat Palace, Ashok Kunj, Ashok Nagar, Ranchi, Jharkhand 834002</span>
                </div>
                <div className="flex items-center">
                  <Phone className="text-blue-600 mr-3" />
                  <span>+91-8018132259</span>
                </div>
                <div className="flex items-center">
                  <Mail className="text-blue-600 mr-3" />
                  <span>akram@apkritmy.in</span>
                </div>
                <div className="flex items-center">
                  <Clock className="text-blue-600 mr-3" />
                  <span>Mon – Sun : 09:30 AM – 11:45 PM / 12:00 AM – 12:00 AM</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-64 flex items-center justify-center text-gray-500">
              Office Location Map
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
