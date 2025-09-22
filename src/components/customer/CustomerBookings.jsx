import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, Star, MessageCircle } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { useApp } from '../../contexts/AppContext';

const CustomerBookings = () => {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState('upcoming');

  // Mock upcoming and past bookings
  const mockBookings = [
    {
      id: 1,
      barberName: "Marcus Johnson",
      serviceType: "Classic Cut & Beard Trim",
      dateTime: "Today, 2:30 PM",
      status: "confirmed",
      price: 45,
      isHouseCall: false,
      address: "Downtown Salon",
      barberImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      barberName: "David Chen",
      serviceType: "Modern Fade",
      dateTime: "Tomorrow, 11:00 AM",
      status: "confirmed",
      price: 52,
      isHouseCall: true,
      address: "123 Main St, Apt 4B",
      barberImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const pastBookings = [
    {
      id: 3,
      barberName: "Tony Rodriguez",
      serviceType: "Classic Cut",
      dateTime: "Last Week",
      status: "completed",
      price: 38,
      isHouseCall: false,
      address: "Uptown Salon",
      rating: 5,
      barberImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const allBookings = [...state.bookings, ...mockBookings];
  const upcomingBookings = allBookings.filter(b => b.status !== 'completed');
  const completedBookings = [...pastBookings, ...allBookings.filter(b => b.status === 'completed')];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'text-accent bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'completed': return 'text-gray-600 bg-gray-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const BookingCard = ({ booking, showRating = false }) => (
    <Card key={booking.id} className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
        <img
          src={booking.barberImage}
          alt={booking.barberName}
          className="w-16 h-16 rounded-full object-cover mx-auto sm:mx-0"
        />
        
        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
            <h3 className="text-lg font-semibold text-textPrimary">{booking.barberName}</h3>
            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(booking.status)}`}>
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </span>
          </div>
          
          <p className="text-textSecondary mb-3">{booking.serviceType}</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-textSecondary">
            <div className="flex items-center justify-center sm:justify-start space-x-1">
              <Clock className="h-4 w-4" />
              <span>{booking.dateTime}</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start space-x-1">
              <MapPin className="h-4 w-4" />
              <span>{booking.isHouseCall ? 'House Call' : 'Salon'}</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start space-x-1">
              <span className="font-semibold text-textPrimary">${booking.price}</span>
            </div>
          </div>

          {showRating && booking.rating && (
            <div className="flex items-center justify-center sm:justify-start space-x-1 mt-2">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{booking.rating}/5</span>
            </div>
          )}
        </div>

        <div className="flex flex-col space-y-2 sm:w-auto w-full">
          {booking.status === 'confirmed' && (
            <>
              <Button size="sm" variant="outline" className="w-full sm:w-auto">
                <MessageCircle className="h-4 w-4 mr-1" />
                Message
              </Button>
              <Button size="sm" variant="outline" className="w-full sm:w-auto">
                Reschedule
              </Button>
            </>
          )}
          {booking.status === 'completed' && !booking.rating && (
            <Button size="sm" className="w-full sm:w-auto">
              <Star className="h-4 w-4 mr-1" />
              Rate
            </Button>
          )}
        </div>
      </div>
    </Card>
  );

  return (
    <div className="container py-4 sm:py-8 max-w-4xl">
      <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary mb-6">My Bookings</h1>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'upcoming'
              ? 'bg-surface text-primary shadow-sm'
              : 'text-textSecondary hover:text-textPrimary'
          }`}
        >
          Upcoming ({upcomingBookings.length})
        </button>
        <button
          onClick={() => setActiveTab('past')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'past'
              ? 'bg-surface text-primary shadow-sm'
              : 'text-textSecondary hover:text-textPrimary'
          }`}
        >
          Past ({completedBookings.length})
        </button>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {activeTab === 'upcoming' ? (
          upcomingBookings.length > 0 ? (
            upcomingBookings.map(booking => (
              <BookingCard key={booking.id} booking={booking} />
            ))
          ) : (
            <Card className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-textPrimary mb-2">No upcoming bookings</h3>
              <p className="text-textSecondary mb-4">
                Ready for a fresh cut? Find a barber near you.
              </p>
              <Button onClick={() => dispatch({ type: 'SET_CURRENT_VIEW', payload: 'home' })}>
                Book Now
              </Button>
            </Card>
          )
        ) : (
          completedBookings.length > 0 ? (
            completedBookings.map(booking => (
              <BookingCard key={booking.id} booking={booking} showRating />
            ))
          ) : (
            <Card className="text-center py-8">
              <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-textPrimary mb-2">No booking history</h3>
              <p className="text-textSecondary">
                Your completed bookings will appear here.
              </p>
            </Card>
          )
        )}
      </div>

      {/* Quick Actions */}
      {upcomingBookings.length > 0 && (
        <Card className="mt-8">
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button variant="outline" className="w-full">
              <Calendar className="h-4 w-4 mr-2" />
              Set Recurring Appointment
            </Button>
            <Button variant="outline" className="w-full">
              <User className="h-4 w-4 mr-2" />
              Book with Same Barber
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default CustomerBookings;