import React, { useState } from 'react';
import { Calendar, Users, DollarSign, Clock, Star, TrendingUp, Bell } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const BarberDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Mock data for the dashboard
  const stats = {
    totalBookings: 47,
    totalRevenue: 1840,
    avgRating: 4.9,
    todayBookings: 8
  };

  const recentBookings = [
    {
      id: 1,
      customerName: "John Smith",
      service: "Classic Cut",
      time: "2:30 PM",
      status: "confirmed",
      price: 35
    },
    {
      id: 2,
      customerName: "Mike Johnson",
      service: "Beard Trim",
      time: "3:00 PM",
      status: "in-progress",
      price: 25
    },
    {
      id: 3,
      customerName: "David Chen",
      service: "Modern Fade",
      time: "4:00 PM",
      status: "confirmed",
      price: 42
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'text-blue-600 bg-blue-100';
      case 'in-progress': return 'text-accent bg-green-100';
      case 'completed': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="container py-4 sm:py-8 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary mb-2">Dashboard</h1>
          <p className="text-textSecondary">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-2">
          <select 
            value={selectedPeriod} 
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
          <Button size="sm">
            <Bell className="h-4 w-4 mr-1" />
            Notifications
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-textSecondary mb-1">Today's Bookings</p>
              <p className="text-2xl font-bold text-textPrimary">{stats.todayBookings}</p>
            </div>
            <Calendar className="h-8 w-8 text-primary" />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-textSecondary mb-1">Total Bookings</p>
              <p className="text-2xl font-bold text-textPrimary">{stats.totalBookings}</p>
            </div>
            <Users className="h-8 w-8 text-accent" />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-textSecondary mb-1">Revenue</p>
              <p className="text-2xl font-bold text-textPrimary">${stats.totalRevenue}</p>
            </div>
            <DollarSign className="h-8 w-8 text-primary" />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-textSecondary mb-1">Avg Rating</p>
              <p className="text-2xl font-bold text-textPrimary">{stats.avgRating}</p>
            </div>
            <Star className="h-8 w-8 text-yellow-500" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-textPrimary">Today's Schedule</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="space-y-3">
            {recentBookings.map((booking) => (
              <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-textPrimary">{booking.customerName}</span>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>
                  <div className="text-sm text-textSecondary">{booking.service}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-textPrimary">{booking.time}</div>
                  <div className="text-sm text-textSecondary">${booking.price}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Revenue Chart */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-textPrimary">Revenue Trend</h3>
            <TrendingUp className="h-5 w-5 text-accent" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-textSecondary">This Week</span>
              <span className="font-semibold text-textPrimary">$1,840</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-textSecondary">Last Week</span>
              <span className="font-semibold text-textSecondary">$1,620</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-textSecondary">Growth</span>
              <span className="font-semibold text-accent">+13.6%</span>
            </div>
            {/* Simple revenue visualization */}
            <div className="mt-6">
              <div className="flex space-x-1 h-20 items-end">
                {[65, 80, 45, 90, 75, 85, 95].map((height, index) => (
                  <div
                    key={index}
                    className="bg-primary rounded-t flex-1"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-between text-xs text-textSecondary mt-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <span key={day}>{day}</span>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" size="sm" className="w-full">
              <Clock className="h-4 w-4 mr-1" />
              Set Hours
            </Button>
            <Button variant="outline" size="sm" className="w-full">
              <Users className="h-4 w-4 mr-1" />
              Add Client
            </Button>
            <Button variant="outline" size="sm" className="w-full">
              <DollarSign className="h-4 w-4 mr-1" />
              Create Promo
            </Button>
            <Button variant="outline" size="sm" className="w-full">
              <Calendar className="h-4 w-4 mr-1" />
              Block Time
            </Button>
          </div>
        </Card>

        {/* Recent Reviews */}
        <Card>
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Recent Reviews</h3>
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm font-medium text-textPrimary">Sarah M.</span>
              </div>
              <p className="text-sm text-textSecondary">
                "Excellent service! Marcus gave me exactly the cut I wanted."
              </p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm font-medium text-textPrimary">Tom R.</span>
              </div>
              <p className="text-sm text-textSecondary">
                "Great experience! Professional and convenient."
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BarberDashboard;