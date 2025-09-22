import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { format, addDays, startOfWeek, isSameDay, isToday } from 'date-fns';
import Card from '../ui/Card';
import Button from '../ui/Button';

const BookingCalendar = ({ onTimeSelect, selectedTime, variant = 'customer' }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date()));

  // Generate time slots
  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'
  ];

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeek, i));

  const nextWeek = () => setCurrentWeek(addDays(currentWeek, 7));
  const prevWeek = () => setCurrentWeek(addDays(currentWeek, -7));

  const isTimeAvailable = (time, date) => {
    // Mock availability logic
    const hour = parseInt(time.split(':')[0]);
    const isAM = time.includes('AM');
    const hour24 = isAM ? (hour === 12 ? 0 : hour) : (hour === 12 ? 12 : hour + 12);
    
    // Make some slots unavailable for demo
    if (isSameDay(date, new Date()) && hour24 <= new Date().getHours()) {
      return false;
    }
    
    return Math.random() > 0.3; // 70% availability
  };

  return (
    <Card className="animate-fade-in">
      <div className="space-y-6">
        {/* Week Navigation */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-textPrimary">Select Date & Time</h3>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={prevWeek}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium text-textPrimary px-2">
              {format(currentWeek, 'MMM d')} - {format(addDays(currentWeek, 6), 'MMM d, yyyy')}
            </span>
            <Button variant="ghost" size="sm" onClick={nextWeek}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Date Selection */}
        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((date) => (
            <button
              key={date.toISOString()}
              onClick={() => setSelectedDate(date)}
              className={`p-3 text-center rounded-md transition-colors ${
                isSameDay(date, selectedDate)
                  ? 'bg-primary text-white'
                  : isToday(date)
                  ? 'bg-blue-50 text-primary border border-primary'
                  : 'bg-gray-50 text-textPrimary hover:bg-gray-100'
              }`}
            >
              <div className="text-xs font-medium">{format(date, 'EEE')}</div>
              <div className="text-lg font-semibold">{format(date, 'd')}</div>
            </button>
          ))}
        </div>

        {/* Time Slots */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Clock className="h-4 w-4 text-textSecondary" />
            <span className="text-sm font-medium text-textPrimary">
              Available times for {format(selectedDate, 'EEEE, MMMM d')}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {timeSlots.map((time) => {
              const available = isTimeAvailable(time, selectedDate);
              const isSelected = selectedTime === time;
              
              return (
                <button
                  key={time}
                  onClick={() => available && onTimeSelect(time)}
                  disabled={!available}
                  className={`p-2 text-sm font-medium rounded-md border transition-colors ${
                    isSelected
                      ? 'bg-primary text-white border-primary'
                      : available
                      ? 'bg-surface text-textPrimary border-gray-300 hover:border-primary hover:text-primary'
                      : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                  }`}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </div>

        {/* Recurring Option */}
        <div className="border-t border-gray-200 pt-4">
          <label className="flex items-start space-x-3">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
            <div>
              <div className="text-sm font-medium text-textPrimary">Make this recurring</div>
              <div className="text-xs text-textSecondary">
                Automatically book the same time every week
              </div>
            </div>
          </label>
        </div>
      </div>
    </Card>
  );
};

export default BookingCalendar;