import React, { useState } from 'react';
import { ArrowLeft, MapPin, Clock, CreditCard } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import BookingCalendar from './BookingCalendar';
import { useApp } from '../../contexts/AppContext';
import { usePaymentContext } from '../../hooks/usePaymentContext';

const BookingForm = () => {
  const { state, dispatch } = useApp();
  const { createSession, isConnected } = usePaymentContext();
  const [selectedTime, setSelectedTime] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [isHouseCall, setIsHouseCall] = useState(false);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paid, setPaid] = useState(false);

  const barber = state.selectedBarber;

  if (!barber) {
    return (
      <div className="container py-8 text-center">
        <p className="text-textSecondary">Please select a barber first.</p>
        <Button onClick={() => dispatch({ type: 'SET_CURRENT_VIEW', payload: 'home' })}>
          Find Barbers
        </Button>
      </div>
    );
  }

  const handlePayment = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsProcessing(true);
    try {
      const amount = `$${barber.price + (isHouseCall ? 10 : 0)}`;
      await createSession(amount);
      setPaid(true);
      
      // Create booking
      const booking = {
        id: Date.now(),
        customerId: 'customer1',
        barberId: barber.id,
        barberName: barber.name,
        serviceType,
        dateTime: selectedTime,
        status: 'confirmed',
        price: barber.price + (isHouseCall ? 10 : 0),
        paymentStatus: 'completed',
        isHouseCall,
        address: isHouseCall ? address : barber.location,
        notes
      };
      
      dispatch({ type: 'ADD_BOOKING', payload: booking });
      dispatch({ type: 'ADD_NOTIFICATION', payload: {
        id: Date.now(),
        type: 'success',
        message: `Booking confirmed with ${barber.name}!`
      }});
      
      // Redirect to bookings
      setTimeout(() => {
        dispatch({ type: 'SET_CURRENT_VIEW', payload: 'bookings' });
      }, 2000);
      
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const totalPrice = barber.price + (isHouseCall ? 10 : 0);
  const convenienceFee = Math.round(totalPrice * 0.05 * 100) / 100;
  const finalTotal = totalPrice + convenienceFee;

  if (paid) {
    return (
      <div className="container py-8 max-w-2xl">
        <Card className="text-center animate-slide-up">
          <div className="py-8">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-textPrimary mb-2">Booking Confirmed!</h2>
            <p className="text-textSecondary mb-6">
              Your appointment with {barber.name} has been successfully booked.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 text-left max-w-sm mx-auto">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-textSecondary">Date & Time:</span>
                  <span className="font-medium">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textSecondary">Service:</span>
                  <span className="font-medium">{serviceType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textSecondary">Location:</span>
                  <span className="font-medium">{isHouseCall ? 'House Call' : 'Salon'}</span>
                </div>
                <div className="flex justify-between font-semibold pt-2 border-t">
                  <span>Total Paid:</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-4 sm:py-8 max-w-4xl">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => dispatch({ type: 'SET_CURRENT_VIEW', payload: 'home' })}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-xl sm:text-2xl font-bold text-textPrimary">Book with {barber.name}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Booking Form */}
        <div className="space-y-6">
          {/* Service Selection */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Select Service</h3>
            <div className="space-y-3">
              {barber.specialties.map((specialty, index) => (
                <label key={index} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="service"
                    value={specialty}
                    checked={serviceType === specialty}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300"
                  />
                  <span className="text-textPrimary">{specialty}</span>
                </label>
              ))}
            </div>
          </Card>

          {/* Location Options */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Location</h3>
            <div className="space-y-4">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="location"
                  checked={!isHouseCall}
                  onChange={() => setIsHouseCall(false)}
                  className="mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300"
                />
                <div>
                  <div className="font-medium text-textPrimary">Visit Salon</div>
                  <div className="text-sm text-textSecondary flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{barber.location}</span>
                  </div>
                </div>
              </label>
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="location"
                  checked={isHouseCall}
                  onChange={() => setIsHouseCall(true)}
                  className="mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300"
                />
                <div className="flex-1">
                  <div className="font-medium text-textPrimary">House Call (+$10)</div>
                  <div className="text-sm text-textSecondary mb-2">We'll come to you</div>
                  {isHouseCall && (
                    <Input
                      placeholder="Enter your address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  )}
                </div>
              </label>
            </div>
          </Card>

          {/* Special Requests */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Special Requests</h3>
            <textarea
              placeholder="Any specific requests or preferences..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors resize-none"
            />
          </Card>
        </div>

        {/* Calendar & Summary */}
        <div className="space-y-6">
          <BookingCalendar onTimeSelect={setSelectedTime} selectedTime={selectedTime} />
          
          {/* Booking Summary */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Booking Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-textSecondary">Service</span>
                <span className="font-medium">{serviceType || 'Not selected'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-textSecondary">Date & Time</span>
                <span className="font-medium">{selectedTime || 'Not selected'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-textSecondary">Location</span>
                <span className="font-medium">{isHouseCall ? 'House Call' : 'Salon'}</span>
              </div>
              <div className="border-t pt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-textSecondary">Service Fee</span>
                  <span>${barber.price}</span>
                </div>
                {isHouseCall && (
                  <div className="flex justify-between text-sm">
                    <span className="text-textSecondary">House Call Fee</span>
                    <span>$10</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-textSecondary">Convenience Fee (5%)</span>
                  <span>${convenienceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold border-t pt-2">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <Button
              className="w-full mt-6"
              onClick={handlePayment}
              disabled={!serviceType || !selectedTime || isProcessing || (!address && isHouseCall)}
            >
              <CreditCard className="h-4 w-4 mr-2" />
              {isProcessing ? 'Processing...' : `Pay & Book $${finalTotal.toFixed(2)}`}
            </Button>
            
            {!isConnected && (
              <p className="text-xs text-textSecondary text-center mt-2">
                Connect your wallet to complete payment
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;