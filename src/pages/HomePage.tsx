import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const HomePage: React.FC = () => {
  useEffect(() => {
    window._wq = window._wq || [];
    window._wq.push({
      id: '2l3jmdzjb4',
      onReady: function (video: any) {
        video.play();
        video.loop(true);
        video.volume(0);
      },
    });
  }, []);

  const services = [
    {
      name: 'Wedding Planning',
      icon: '💍',
      image: 'https://i.imgur.com/76jJI1s.jpeg',
      description: 'Creating unforgettable moments for your special day',
    },
    {
      name: 'Corporate Events',
      icon: '💼',
      image: 'https://i.imgur.com/sCQQ0An.jpeg',
      description: 'Professional events that impress clients and employees',
    },
    {
      name: 'Sports Events',
      icon: '🏆',
      image: 'https://i.imgur.com/QhVEy7M.jpeg',
      description: 'End-to-end management of tournaments and competitions',
    },
    {
      name: 'Destination Weddings',
      icon: '✈️',
      image: 'https://i.imgur.com/bI2P4bg.jpeg',
      description: 'Exotic locations with seamless execution',
    },
  ];

  const clientLogos = [
    'https://i.imgur.com/eJcTXhX.png',
    'https://i.imgur.com/RuVGwGj.png',
    'https://i.imgur.com/jF9xWVX.png',
    'https://i.imgur.com/UnXgZoo.png',
    'https://i.imgur.com/z7TYS6D.png',
    'https://i.imgur.com/UHciK1S.png',
    'https://i.imgur.com/OeQl9Ce.png',
    'https://i.imgur.com/IhIbF7e.png',
    'https://i.imgur.com/DgbSHJH.png',
    'https://i.imgur.com/3XLh2BM.png',
    'https://i.imgur.com/k1Hr8mh.jpeg',
    'https://i.imgur.com/Z05bN1E.jpeg',
    'https://i.imgur.com/0PNQqb8.jpeg',
    'https://i.imgur.com/K0hMuIi.jpeg',
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 w-full h-full z-0">
          <div className="wistia_responsive_padding" style={{ padding: '56.25% 0 0 0', position: 'relative' }}>
            <div className="wistia_responsive_wrapper" style={{ height: '100%', left: 0, position: 'absolute', top: 0, width: '100%' }}>
              <div className="wistia_embed wistia_async_2l3jmdzjb4 seo=false videoFoam=true" style={{ height: '100%', width: '100%' }}></div>
            </div>
          </div>
          <div className="absolute inset-0 bg-black opacity-40" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Transform Your Events <br />
              Into <span className="text-purple-400">Unforgettable</span> Experiences
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <p className="text-xl max-w-3xl mx-auto mb-10 text-gray-200">
              Premium event planning services that turn your vision into reality with precision and creativity
            </p>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-8 rounded-full transition">
                Book Consultation
              </Link>
              <Link to="/portfolio" className="bg-white hover:bg-gray-200 text-purple-700 font-medium py-3 px-8 rounded-full transition">
                View Portfolio
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Specialized Services</h2>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <p className="text-gray-600 max-w-2xl mx-auto">
                From intimate gatherings to large-scale tournaments, we handle every detail with precision and creativity
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={index} delay={index * 100}>
                <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition border border-gray-100 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-40 object-cover mb-4"
                  />
                  <div className="p-6">
                    <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.name}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <Link
                      to="/services"
                      className="text-purple-600 hover:text-purple-800 font-medium flex items-center"
                    >
                      Learn more <ChevronRight size={18} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="mt-16 text-center">
            <AnimatedSection delay={400}>
              <Link to="/services" className="inline-flex items-center text-purple-600 hover:text-purple-800 font-medium text-lg">
                View all services <ChevronRight size={20} className="ml-1" />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Trusted by 200+ clients</h2>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We proudly present our clients who trusted us and gave us a chance to prove
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">
            {clientLogos.map((logo, index) => (
              <AnimatedSection key={index} delay={index * 50}>
                <div className="bg-gray-50 rounded-lg p-4 flex items-center justify-center h-32 hover:shadow-md transition">
                  <img src={logo} alt={`Client ${index + 1}`} className="max-h-16 max-w-full object-contain" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-purple-50 text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Ready to Create an Unforgettable Event?
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <p className="text-gray-600 max-w-2xl mx-auto mb-10">
              Contact us today for a personalized consultation and let us bring your vision to life
            </p>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <Link
              to="/contact"
              className="bg-purple-700 hover:bg-purple-800 text-white font-medium py-3 px-8 rounded-full inline-flex items-center transition"
            >
              Get Started Now <ChevronRight size={20} className="ml-2" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
