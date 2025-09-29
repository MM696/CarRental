import React, { useState } from 'react';
import { FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaClock, FaUsers } from 'react-icons/fa';

const CarSearch: React.FC = () => {
  const [searchData, setSearchData] = useState<{
    location: string;
    pickupDate: string;
    returnDate: string;
    pickupTime: string;
    returnTime: string;
    passengers: number;
  }>({
    location: '',
    pickupDate: '',
    returnDate: '',
    pickupTime: '',
    returnTime: '',
    passengers: 1
  });

  const [showResults, setShowResults] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Search data:', searchData);
    setShowResults(true);
    // Here you would typically filter cars based on search criteria
  };

  const locations = [
    'New York, NY',
    'Los Angeles, CA',
    'Chicago, IL',
    'Houston, TX',
    'Phoenix, AZ',
    'Philadelphia, PA',
    'San Antonio, TX',
    'San Diego, CA',
    'Dallas, TX',
    'San Jose, CA'
  ];

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Find Your Perfect Car
        </h2>
        <p className="text-gray-600 text-lg">
          Search and compare the best rental deals
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FaMapMarkerAlt className="inline mr-2" />
            Pickup Location
          </label>
          <select
            name="location"
            value={searchData.location}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
          >
            <option value="">Select a location</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Date and Time Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Pickup Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaCalendarAlt className="inline mr-2" />
              Pickup Date
            </label>
            <input
              type="date"
              name="pickupDate"
              value={searchData.pickupDate}
              onChange={handleChange}
              required
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Pickup Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaClock className="inline mr-2" />
              Pickup Time
            </label>
            <input
              type="time"
              name="pickupTime"
              value={searchData.pickupTime}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Return Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaCalendarAlt className="inline mr-2" />
              Return Date
            </label>
            <input
              type="date"
              name="returnDate"
              value={searchData.returnDate}
              onChange={handleChange}
              required
              min={searchData.pickupDate || new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Return Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaClock className="inline mr-2" />
              Return Time
            </label>
            <input
              type="time"
              name="returnTime"
              value={searchData.returnTime}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
            />
          </div>
        </div>

        {/* Passengers */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FaUsers className="inline mr-2" />
            Number of Passengers
          </label>
          <select
            name="passengers"
            value={searchData.passengers}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
          >
            <option value={1}>1 Passenger</option>
            <option value={2}>2 Passengers</option>
            <option value={3}>3 Passengers</option>
            <option value={4}>4 Passengers</option>
            <option value={5}>5+ Passengers</option>
          </select>
        </div>

        {/* Search Button */}
        <div className="text-center">
          <button
            type="submit"
            className="btn-primary text-lg px-12 py-4 flex items-center mx-auto"
          >
            <FaSearch className="mr-3" />
            Search Cars
          </button>
        </div>
      </form>

      {/* Search Results Preview */}
      {showResults && (
        <div className="mt-8 p-6 bg-gray-50 rounded-xl">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Search Results</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-semibold">Economy Car</h4>
              <p className="text-gray-600">Perfect for city driving</p>
              <p className="text-primary-600 font-bold">$25/day</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-semibold">Compact SUV</h4>
              <p className="text-gray-600">Great for families</p>
              <p className="text-primary-600 font-bold">$45/day</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-semibold">Luxury Sedan</h4>
              <p className="text-gray-600">Premium comfort</p>
              <p className="text-primary-600 font-bold">$75/day</p>
            </div>
          </div>
          <div className="text-center mt-6">
            <button 
              onClick={() => {
                // Scroll to car grid section
                document.getElementById('cars')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-secondary"
            >
              View All Available Cars
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarSearch;
