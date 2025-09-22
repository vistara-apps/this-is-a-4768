import React from 'react';
import { Star, MapPin, Clock } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { useApp } from '../../contexts/AppContext';

const BarberProfileCard = ({ barber, variant = 'compact' }) => {
  const { dispatch } = useApp();

  const handleBookNow = () => {
    dispatch({ type: 'SELECT_BARBER', payload: barber });
    dispatch({ type: 'SET_CURRENT_VIEW', payload: 'booking' });
  };

  if (variant === 'compact') {
    return (
      <Card className="hover:shadow-hover transition-shadow cursor-pointer animate-fade-in">
        <div className="flex items-center space-x-4">
          <img
            src={barber.image}
            alt={barber.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-textPrimary truncate">{barber.name}</h3>
            <div className="flex items-center space-x-1 mb-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium text-textPrimary">{barber.rating}</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-textSecondary">
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{barber.distance}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span className={barber.available ? 'text-accent' : 'text-red-500'}>
                  {barber.available ? 'Available' : 'Busy'}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold text-textPrimary">${barber.price}</div>
            <Button
              size="sm"
              onClick={handleBookNow}
              disabled={!barber.available}
              className="mt-1"
            >
              Book Now
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card variant="elevated" className="animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
        <img
          src={barber.image}
          alt={barber.name}
          className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover mx-auto sm:mx-0"
        />
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-xl font-bold text-textPrimary mb-2">{barber.name}</h2>
          <div className="flex items-center justify-center sm:justify-start space-x-1 mb-3">
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-textPrimary">{barber.rating}</span>
            <span className="text-textSecondary">(124 reviews)</span>
          </div>
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start mb-4">
            {barber.specialties.map((specialty, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-primary text-sm rounded-full"
              >
                {specialty}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-center sm:justify-start space-x-4 text-sm text-textSecondary mb-4">
            <div className="flex items-center space-x-1">
              <MapPin className="h-4 w-4" />
              <span>{barber.location} • {barber.distance}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span className={barber.available ? 'text-accent' : 'text-red-500'}>
                {barber.available ? 'Available Now' : 'Next Available: 2:30 PM'}
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="text-2xl font-bold text-textPrimary">${barber.price}</div>
            <Button
              onClick={handleBookNow}
              disabled={!barber.available}
              className="w-full sm:w-auto"
            >
              {barber.available ? 'Book Now' : 'Schedule Later'}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default BarberProfileCard;