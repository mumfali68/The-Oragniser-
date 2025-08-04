import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const PortfolioPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: 'All Events' },
    { id: 'weddings', name: 'Weddings' },
    { id: 'corporate', name: 'Corporate' },
    { id: 'sports', name: 'Sports Events' },
    { id: 'birthdays', name: 'Birthdays' },
  ];

  const portfolioItems = [
    {
      id: 1,
      title: 'Ranchi Corporate Summit',
      category: 'corporate',
      description: 'Annual leadership conference for 500+ executives',
      image: 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg'
    },
    {
      id: 2,
      title: 'Traditional Jharkhand Wedding',
      category: 'weddings',
      description: 'Three-day wedding celebration with local traditions',
      image: 'https://images.pexels.com/photos/1694000/pexels-photo-1694000.jpeg'
    },
    {
      id: 3,
      title: 'State Basketball Championship',
      category: 'sports',
      description: 'Inter-school tournament with 32 teams',
      image: 'https://images.pexels.com/photos/998941/pexels-photo-998941.jpeg'
    },
    {
      id: 4,
      title: 'Tech Product Launch',
      category: 'corporate',
      description: 'Next-gen product unveiling event',
      image: 'https://images.pexels.com/photos/3182755/pexels-photo-3182755.jpeg'
    },
    {
      id: 5,
      title: 'Destination Beach Wedding',
      category: 'weddings',
      description: 'Seaside wedding in Goa for 200 guests',
      image: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg'
    },
    {
      id: 6,
      title: 'College Cricket Tournament',
      category: 'sports',
      description: 'Inter-college championship with 16 teams',
      image: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg'
    },
    {
      id: 7,
      title: 'Milestone Birthday Celebration',
      category: 'birthdays',
      description: 'Elegant 50th birthday gala dinner',
      image: 'https://images.pexels.com/photos/2531540/pexels-photo-2531540.jpeg'
    },
    {
      id: 8,
      title: 'Charity Sports Event',
      category: 'sports',
      description: 'Fundraising marathon for local NGO',
      image: 'https://images.pexels.com/photos/248547/pexels-photo-248547.jpeg'
    },
    {
      id: 9,
      title: 'Corporate Team Building',
      category: 'corporate',
      description: 'Adventure-based team activities',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg'
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Portfolio</h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Explore our successful events and see how we've brought visions to life across 
            weddings, corporate functions, and sports tournaments
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <div 
              key={item.id}
              className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <span className="text-xs font-medium text-white bg-blue-600 px-2 py-1 rounded">
                    {categories.find(cat => cat.id === item.category)?.name}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <button className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                  View Details <ChevronDown size={18} className="ml-2 transform rotate-90" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-full inline-flex items-center transition-all duration-300">
            Load More Projects
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;
