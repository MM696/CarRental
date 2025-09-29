import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaCalendarAlt, FaCar } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Hero: React.FC = () => {
  const [bookingData, setBookingData] = useState<{
    location: string;
    pickupDate: string;
    returnDate: string;
  }>({
    location: '',
    pickupDate: '',
    returnDate: ''
  });

  const [isLoaded, setIsLoaded] = useState(false);
  const { ref: heroRef } = useScrollAnimation({ threshold: 0.1 });
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: stepsRef, isVisible: stepsVisible } = useScrollAnimation({ threshold: 0.1 });

  useEffect(() => {
    // Page load animation
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle booking form submission
    console.log('Booking data:', bookingData);
    // Scroll to cars section
    document.getElementById('cars')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16 pb-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/CAR IMAGES/car5.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div 
            ref={heroRef}
            className={`text-white mt-20 transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              We Are Always <span className="text-primary-500">There For You</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 leading-relaxed">
              We always try to make a smile on your face.<br />
              We serve cars at the best deals.<br />
              We always respect your time.
            </p>
            <Link 
              to="/signup" 
              className="btn-primary text-lg px-8 py-4 inline-block transform hover:scale-105 transition-transform duration-300"
            >
              Join Us
            </Link>
          </div>

          {/* Right Content - Booking Form */}
          <div 
            ref={formRef}
            className={`lg:ml-auto transition-all duration-1000 ease-out delay-300 ${
              formVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="card max-w-md mx-auto lg:mx-0 bg-white/95 backdrop-blur-sm">
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Book Your Dream Car
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <FaMapMarkerAlt className="absolute left-3 top-4 text-gray-400" />
                    <input
                      type="text"
                      name="location"
                      placeholder="Choose location"
                      value={bookingData.location}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="relative">
                    <FaCalendarAlt className="absolute left-3 top-4 text-gray-400" />
                    <input
                      type="date"
                      name="pickupDate"
                      value={bookingData.pickupDate}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="relative">
                    <FaCalendarAlt className="absolute left-3 top-4 text-gray-400" />
                    <input
                      type="date"
                      name="returnDate"
                      value={bookingData.returnDate}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary py-3"
                  >
                    Find Cars
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <div 
          ref={stepsRef}
          className={`mt-20 transition-all duration-1000 ease-out ${
            stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-300">
              Rent with few easy steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className={`text-center text-white transition-all duration-700 ease-out delay-100 ${
              stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4 transform hover:scale-110 transition-transform duration-300">
                <FaMapMarkerAlt className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Choose a Location</h3>
              <p className="text-gray-300">
                Choose your desired location from where you want to pickup a car.
              </p>
            </div>

            <div className={`text-center text-white transition-all duration-700 ease-out delay-200 ${
              stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4 transform hover:scale-110 transition-transform duration-300">
                <FaCalendarAlt className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Book a Date</h3>
              <p className="text-gray-300">
                Choose the date when you are available. We serve 24 hours.
              </p>
            </div>

            <div className={`text-center text-white transition-all duration-700 ease-out delay-300 ${
              stepsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4 transform hover:scale-110 transition-transform duration-300">
                <FaCar className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Book a Car</h3>
              <p className="text-gray-300">
                Choose your dream cars. We respect your dreams.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
