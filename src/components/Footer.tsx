import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-navy text-cream pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <img 
                src="https://i.imgur.com/7TSXm6T.png" 
                alt="The Organiser Logo" 
                className="h-16"
              />
            </Link>
            <p className="text-pale-blue max-w-xs mb-6 text-lg">
              Bringing imagination to reality. Our dedicated team weaves dreams into exceptional experiences.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-pale-blue hover:text-gold-300 transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-pale-blue hover:text-gold-300 transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm8.75 2.75a.75.75 0 1 1 1.5 0 .75.75 0 0 1-1.5 0ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-pale-blue hover:text-gold-300 transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-6 text-gold-300">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Home</Link></li>
              <li><Link to="/about" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">About Us</Link></li>
              <li><Link to="/services" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Services</Link></li>
              <li><Link to="/portfolio" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Portfolio</Link></li>
              <li><Link to="/testimonials" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Testimonials</Link></li>
              <li><Link to="/blog" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Event Blog</Link></li>
              <li><Link to="/faq" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">FAQ</Link></li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-6 text-gold-300">Our Services</h3>
            <ul className="space-y-3">
              <li><Link to="/services/weddings" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Luxury Weddings</Link></li>
              <li><Link to="/services/corporate" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Corporate Galas</Link></li>
              <li><Link to="/services/seminars" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Executive Seminars</Link></li>
              <li><Link to="/services/destination" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Destination Events</Link></li>
              <li><Link to="/services/sports" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Sports Events</Link></li>
              <li><Link to="/services/charity" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Charity Galas</Link></li>
              <li><Link to="/services/product" className="text-pale-blue hover:text-gold-300 transition-colors block text-lg">Product Launches</Link></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-6 text-gold-300">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg className="h-6 w-6 text-gold-300 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <span className="text-pale-blue text-lg">Opposite Of Road No-3,Near Hotel Jagat Palace,Ashok Kunj, Ashok Nagar, Ranchi, Jharkhand 834002</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-gold-300 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span className="text-pale-blue text-lg">+91-8018132259</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-gold-300 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span className="text-pale-blue text-lg">akram@apkritmy.in</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-gold-300 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span className="text-pale-blue text-lg">Mon-Fri: 9AM - 6PM<br/>Sat: 10AM - 4PM</span>
              </li>
              <li className="mt-6">
                <Link to="/contact" className="btn btn-secondary inline-block">
                  Request Consultation
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-navy-300 mt-12 pt-8 text-center">
          <p className="text-pale-blue text-lg">
            &copy; {currentYear} The Organiser. All rights reserved. 
            <span className="mx-2">|</span>
            <Link to="/privacy" className="text-pale-blue hover:text-gold-300 transition-colors">Privacy Policy</Link>
            <span className="mx-2">|</span>
            <Link to="/terms" className="text-pale-blue hover:text-gold-300 transition-colors">Terms of Service</Link>
            <span className="mx-2">|</span>
            <Link to="/accessibility" className="text-pale-blue hover:text-gold-300 transition-colors">Accessibility Statement</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
