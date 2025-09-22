import React from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import Navbar from './components/ui/Navbar';
import CustomerHome from './components/customer/CustomerHome';
import CustomerBookings from './components/customer/CustomerBookings';
import BookingForm from './components/booking/BookingForm';
import BarberDashboard from './components/barber/BarberDashboard';

function AppContent() {
  const { state } = useApp();

  const renderContent = () => {
    if (state.userRole === 'customer') {
      switch (state.currentView) {
        case 'bookings':
          return <CustomerBookings />;
        case 'booking':
          return <BookingForm />;
        default:
          return <CustomerHome />;
      }
    } else {
      switch (state.currentView) {
        case 'dashboard':
          return <BarberDashboard />;
        case 'schedule':
          return (
            <div className="container py-8 text-center">
              <h2 className="text-2xl font-bold text-textPrimary mb-4">Schedule Management</h2>
              <p className="text-textSecondary">Feature coming soon...</p>
            </div>
          );
        case 'clients':
          return (
            <div className="container py-8 text-center">
              <h2 className="text-2xl font-bold text-textPrimary mb-4">Client Management</h2>
              <p className="text-textSecondary">Feature coming soon...</p>
            </div>
          );
        default:
          return <BarberDashboard />;
      }
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main>
        {renderContent()}
      </main>
      
      {/* Notifications */}
      {state.notifications.length > 0 && (
        <div className="fixed top-20 right-4 z-50 space-y-2">
          {state.notifications.map((notification) => (
            <div
              key={notification.id}
              className="bg-surface border border-gray-200 rounded-lg shadow-card p-4 max-w-sm animate-slide-up"
            >
              <p className="text-sm text-textPrimary">{notification.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;