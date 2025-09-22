import React, { useState } from 'react';
import { Search, MapPin, Filter, Star } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Card from '../ui/Card';
import BarberProfileCard from '../barber/BarberProfileCard';
import { useApp } from '../../contexts/AppContext';

const CustomerHome = () => {
  const { state } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    available: false,
    rating: 0,
    distance: 5
  });

  const filteredBarbers = state.barbers.filter(barber => {
    const matchesSearch = barber.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         barber.specialties.some(specialty => 
                           specialty.toLowerCase().includes(searchQuery.toLowerCase())
                         );
    
    const matchesAvailable = !selectedFilters.available || barber.available;
    const matchesRating = barber.rating >= selectedFilters.rating;
    
    return matchesSearch && matchesAvailable && matchesRating;
  });

  return (
    <div className="container py-4 sm:py-8">
      {/* Hero Section */}
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-textPrimary mb-4">
          Your on-demand barber, booked and paid in a tap
        </h1>
        <p className="text-base sm:text-lg text-textSecondary max-w-2xl mx-auto mb-6">
          Find professional barbers near you. Book instantly or schedule recurring appointments. 
          House calls available.
        </p>
        
        {/* Search Bar */}
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-textSecondary" />
          <Input
            type="text"
            placeholder="Search barbers or services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <Card className="text-center">
          <div className="text-xl sm:text-2xl font-bold text-primary mb-1">50+</div>
          <div className="text-xs sm:text-sm text-textSecondary">Verified Barbers</div>
        </Card>
        <Card className="text-center">
          <div className="text-xl sm:text-2xl font-bold text-accent mb-1">4.9</div>
          <div className="text-xs sm:text-sm text-textSecondary">Avg Rating</div>
        </Card>
        <Card className="text-center">
          <div className="text-xl sm:text-2xl font-bold text-primary mb-1">15min</div>
          <div className="text-xs sm:text-sm text-textSecondary">Avg Response</div>
        </Card>
        <Card className="text-center">
          <div className="text-xl sm:text-2xl font-bold text-accent mb-1">24/7</div>
          <div className="text-xs sm:text-sm text-textSecondary">Available</div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4 text-textSecondary" />
          <span className="text-sm text-textSecondary">Near Downtown</span>
        </div>
        <Button
          variant={selectedFilters.available ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setSelectedFilters(prev => ({ ...prev, available: !prev.available }))}
        >
          Available Now
        </Button>
        <Button
          variant={selectedFilters.rating >= 4.5 ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setSelectedFilters(prev => ({ 
            ...prev, 
            rating: prev.rating >= 4.5 ? 0 : 4.5 
          }))}
        >
          <Star className="h-3 w-3 mr-1" />
          4.5+ Rating
        </Button>
        <Button variant="outline" size="sm">
          <Filter className="h-3 w-3 mr-1" />
          More Filters
        </Button>
      </div>

      {/* Barber Listings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-semibold text-textPrimary">
            {filteredBarbers.length} Barbers Found
          </h2>
          <select className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-1 focus:ring-primary">
            <option>Sort by Distance</option>
            <option>Sort by Rating</option>
            <option>Sort by Price</option>
            <option>Sort by Availability</option>
          </select>
        </div>

        {filteredBarbers.length > 0 ? (
          <div className="space-y-4">
            {filteredBarbers.map((barber) => (
              <BarberProfileCard key={barber.id} barber={barber} variant="compact" />
            ))}
          </div>
        ) : (
          <Card className="text-center py-8">
            <p className="text-textSecondary">No barbers found matching your criteria.</p>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => {
                setSearchQuery('');
                setSelectedFilters({ available: false, rating: 0, distance: 5 });
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </Card>
        )}
      </div>

      {/* How It Works */}
      <div className="mt-12 sm:mt-16">
        <h2 className="text-xl sm:text-2xl font-bold text-textPrimary text-center mb-8">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-white" />
            </div>
            <h3 className="font-semibold text-textPrimary mb-2">1. Find Your Barber</h3>
            <p className="text-sm text-textSecondary">
              Browse verified barbers in your area and check their availability.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="h-8 w-8 text-white" />
            </div>
            <h3 className="font-semibold text-textPrimary mb-2">2. Book Instantly</h3>
            <p className="text-sm text-textSecondary">
              Select your preferred time and service. House calls available.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-semibold text-textPrimary mb-2">3. Pay Securely</h3>
            <p className="text-sm text-textSecondary">
              Secure payment processing with wallet integration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerHome;