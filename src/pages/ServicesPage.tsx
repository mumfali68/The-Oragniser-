import React from 'react';
import { ChevronDown, Calendar, Users, MapPin, Gift, Mic, Trophy } from 'lucide-react';

const ServicesPage: React.FC = () => {
  const services = [
    {
      title: 'Wedding Planning',
      icon: <Calendar size={24} className="text-amber-500" />,
      image: "https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg",
      description: 'Comprehensive wedding planning from concept to execution',
      details: [
        'Venue selection and decoration',
        'Vendor management (catering, photography, etc.)',
        'Guest management and RSVP tracking',
        'Day-of coordination',
        'Budget planning and management'
      ]
    },
    {
      title: 'Corporate Events',
      icon: <Users size={24} className="text-blue-500" />,
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg",
      description: 'Professional events that drive business objectives',
      details: [
        'Conferences and seminars',
        'Product launches and exhibitions',
        'Team building activities',
        'Annual meetings and award ceremonies',
        'Brand activation events'
      ]
    },
    {
      title: 'Sports Events Management',
      icon: <Trophy size={24} className="text-green-500" />,
      image: "https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg",
      description: 'End-to-end management of tournaments and competitions',
      details: [
        'School, college and professional tournaments',
        'On-ground logistics and equipment management',
        'Branding and sponsorship coordination',
        'Crowd management and security',
        'Player registration and coordination',
        'Tie-ups with sports authorities and venues',
        'Awards ceremony management'
      ]
    },
    {
      title: 'Destination Weddings',
      icon: <MapPin size={24} className="text-purple-500" />,
      image: "https://images.pexels.com/photos/169191/pexels-photo-169191.jpeg",
      description: 'Exotic locations with seamless execution',
      details: [
        'Destination selection and venue scouting',
        'Travel and accommodation coordination',
        'Local vendor management',
        'Cultural and legal compliance',
        'Guest experience management'
      ]
    },
    {
      title: 'Birthday Celebrations',
      icon: <Gift size={24} className="text-pink-500" />,
      image: "https://images.pexels.com/photos/2531546/pexels-photo-2531546.jpeg",
      description: 'Memorable celebrations for all ages',
      details: [
        'Theme development and decoration',
        'Entertainment and activity planning',
        'Catering and cake design',
        'Invitation design and management',
        'Special surprises and moments'
      ]
    },
    {
      title: 'Conferences & Seminars',
      icon: <Mic size={24} className="text-red-500" />,
      image: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg",
      description: 'Knowledge-sharing events with impact',
      details: [
        'Agenda and content planning',
        'Speaker coordination and management',
        'Registration and attendee management',
        'Technology and AV setup',
        'Networking session coordination'
      ]
    }
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Event Services</h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Comprehensive event planning and management solutions tailored to your unique needs. 
            From intimate gatherings to large-scale tournaments, we handle every detail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-lg group"
            >
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              
              <div className="p-6">
                <div className="flex items-start mb-4">
                  <div className="bg-gray-100 p-3 rounded-lg mr-4">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{service.title}</h3>
                    <p className="text-gray-600 mt-1">{service.description}</p>
                  </div>
                </div>
                
                <div className="mt-4">
                  <h4 className="font-medium text-gray-700 mb-2">Key Features:</h4>
                  <ul className="space-y-2">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-start">
                        <ChevronDown size={16} className="text-amber-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-gray-600">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                <button className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                  Request a Quote <ChevronDown size={18} className="ml-2 transform rotate-90" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl p-8 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Why Choose The Organiser?</h2>
            <p className="text-blue-200 mb-6">
              With over a decade of experience in event management, we bring unparalleled expertise, 
              creativity, and attention to detail to every project.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white/10 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-2">500+ Events</h3>
                <p>Successfully executed events of all scales</p>
              </div>
              <div className="bg-white/10 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-2">98% Satisfaction</h3>
                <p>Client satisfaction rate across all events</p>
              </div>
              <div className="bg-white/10 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-2">End-to-End</h3>
                <p>Comprehensive solutions from planning to execution</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
