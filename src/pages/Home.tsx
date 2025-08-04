import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-navy pt-16">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-navy-300/20 to-navy/80"></div>
          <img 
            src="https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg" 
            alt="Luxury event setup"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container-narrow relative z-10 py-28">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-cream mb-6 animate-fade-in">
              Crafting <span className="text-gold">Unforgettable</span> Experiences
            </h1>
            <p className="text-xl md:text-2xl text-cream/90 mb-10 max-w-lg animate-fade-in delay-100">
              Where imagination meets perfection. We transform visions into extraordinary events that leave lasting impressions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in delay-200">
              <Link to="/portfolio" className="btn btn-primary">
                View Our Work
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Plan Your Event
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-cream">
        <div className="container-narrow text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our <span className="text-gold">Premium</span> Services</h2>
          <div className="gold-divider"></div>
          <p className="text-xl text-navy/80 max-w-2xl mx-auto mb-16">
            From intimate gatherings to grand celebrations, we deliver excellence in every detail.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-navygold transition-transform duration-300 hover:-translate-y-2"
              >
                <div className="bg-navy/5 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-gold-300 text-3xl">{service.icon}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-navy/80 mb-6">{service.description}</p>
                <Link 
                  to={`/services/${service.link}`} 
                  className="text-gold-300 font-medium hover:text-gold-200 transition-colors"
                >
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 bg-gradient-to-r from-navy-300 to-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/2651794/pexels-photo-2651794.jpeg')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy-300/90 to-navy/90"></div>
        </div>
        
        <div className="container-narrow relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-cream mb-6">
            Ready to Create Magic?
          </h2>
          <p className="text-xl text-pale-blue max-w-2xl mx-auto mb-10">
            Let's discuss how we can transform your vision into an extraordinary reality.
          </p>
          <Link 
            to="/contact" 
            className="btn btn-primary mx-auto"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

const services = [
  {
    icon: '👰',
    title: 'Luxury Weddings',
    description: 'Bespoke celebrations that reflect your unique love story with impeccable attention to detail.',
    link: 'weddings'
  },
  {
    icon: '🏢',
    title: 'Corporate Galas',
    description: 'Immersive brand experiences that impress stakeholders and create lasting connections.',
    link: 'corporate'
  },
  {
    icon: '✈️',
    title: 'Destination Events',
    description: 'Seamless international events in breathtaking locations around the globe.',
    link: 'destination'
  }
];

export default Home;
