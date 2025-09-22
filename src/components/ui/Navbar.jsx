import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Scissors, Menu, X } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import Button from './Button';

const Navbar = () => {
  const { state, dispatch } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const toggleUserRole = () => {
    const newRole = state.userRole === 'customer' ? 'barber' : 'customer';
    dispatch({ type: 'SET_USER_ROLE', payload: newRole });
    dispatch({ type: 'SET_CURRENT_VIEW', payload: 'home' });
  };

  const navItems = state.userRole === 'customer' 
    ? [
        { label: 'Find Barbers', view: 'home' },
        { label: 'My Bookings', view: 'bookings' },
      ]
    : [
        { label: 'Dashboard', view: 'dashboard' },
        { label: 'Schedule', view: 'schedule' },
        { label: 'Clients', view: 'clients' },
      ];

  return (
    <nav className="bg-surface border-b border-gray-200 sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => dispatch({ type: 'SET_CURRENT_VIEW', payload: 'home' })}
          >
            <Scissors className="h-8 w-8 text-accent" />
            <span className="text-xl font-bold text-textPrimary">Cuts & Connect</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => dispatch({ type: 'SET_CURRENT_VIEW', payload: item.view })}
                className={`text-sm font-medium transition-colors ${
                  state.currentView === item.view
                    ? 'text-primary'
                    : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleUserRole}
            >
              Switch to {state.userRole === 'customer' ? 'Barber' : 'Customer'}
            </Button>
            <ConnectButton />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-textPrimary hover:text-primary transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 animate-fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => {
                    dispatch({ type: 'SET_CURRENT_VIEW', payload: item.view });
                    setMobileMenuOpen(false);
                  }}
                  className={`block px-3 py-2 text-base font-medium w-full text-left transition-colors ${
                    state.currentView === item.view
                      ? 'text-primary bg-blue-50'
                      : 'text-textSecondary hover:text-textPrimary hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    toggleUserRole();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full"
                >
                  Switch to {state.userRole === 'customer' ? 'Barber' : 'Customer'}
                </Button>
                <div className="flex justify-center">
                  <ConnectButton />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;