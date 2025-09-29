import React from 'react';
import { FaCheckCircle, FaUsers, FaCar, FaAward, FaStar } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';

const About: React.FC = () => {
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation({ threshold: 0.1 });

  const stats = [
    { icon: FaUsers, value: '10,000+', label: 'Happy Customers' },
    { icon: FaCar, value: '500+', label: 'Cars Available' },
    { icon: FaAward, value: '4.9/5', label: 'Customer Rating' },
  ];

  const features = [
    '24/7 Customer Support',
    'Best Price Guarantee',
    'Flexible Booking Options',
    'Premium Car Collection',
    'Easy Pickup & Return',
    'Insurance Coverage'
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Image */}
          <div 
            ref={imageRef}
            className={`relative transition-all duration-1000 ease-out ${
              imageVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/CAR IMAGES/ferrari_812.jpg"
                alt="About Us"
                className="w-full h-96 object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            
            {/* Floating Stats Cards */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">10+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Right Content - Text */}
          <div 
            ref={contentRef}
            className={`transition-all duration-1000 ease-out delay-300 ${
              contentVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-4">
                About Us
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Best Customer Experiences
              </h2>
            </div>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Just about cars only where we serve you best deals for your grand value that measure a 
              premium experience that makes you happy every moment. We try to always provide things 
              which make you happy and satisfied.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our commitment to excellence and customer satisfaction has made us the leading choice 
              for luxury car rentals. We understand that every journey matters, and we're here to 
              make each one unforgettable.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <FaCheckCircle className="text-primary-600 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <button className="btn-primary">
              Learn More
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div 
          ref={statsRef}
          className={`mt-20 transition-all duration-1000 ease-out ${
            statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`text-center transition-all duration-700 ease-out delay-${(index + 1) * 100} ${
                  statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4 transform hover:scale-110 transition-transform duration-300">
                  <stat.icon className="text-2xl text-primary-600" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h3>
            <p className="text-lg text-gray-600">
              Don't just take our word for it
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "John Smith",
                role: "Business Executive",
                content: "Amazing service! The car was in perfect condition and the booking process was so smooth.",
                rating: 5
              },
              {
                name: "Sarah Johnson",
                role: "Travel Enthusiast",
                content: "Best car rental experience I've ever had. Professional team and premium cars.",
                rating: 5
              },
              {
                name: "Mike Chen",
                role: "Luxury Car Lover",
                content: "Finally found a place that understands luxury. The Ferrari was absolutely stunning!",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
