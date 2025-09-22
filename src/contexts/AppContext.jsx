import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  userRole: 'customer', // 'customer' or 'barber'
  currentView: 'home', // 'home', 'booking', 'dashboard', 'profile'
  selectedBarber: null,
  bookings: [],
  barbers: [
    {
      id: 1,
      name: "Marcus Johnson",
      specialties: ["Classic Cuts", "Beard Trim", "Hot Towel Shave"],
      rating: 4.9,
      price: 35,
      location: "Downtown",
      distance: "0.5 mi",
      available: true,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "David Chen",
      specialties: ["Modern Fades", "Styling", "Hair Wash"],
      rating: 4.8,
      price: 42,
      location: "Midtown",
      distance: "1.2 mi",
      available: true,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Tony Rodriguez",
      specialties: ["Classic Cuts", "Mustache Trim", "Consultation"],
      rating: 4.7,
      price: 38,
      location: "Uptown",
      distance: "2.1 mi",
      available: false,
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face"
    }
  ],
  notifications: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_USER_ROLE':
      return { ...state, userRole: action.payload };
    case 'SET_CURRENT_VIEW':
      return { ...state, currentView: action.payload };
    case 'SELECT_BARBER':
      return { ...state, selectedBarber: action.payload };
    case 'ADD_BOOKING':
      return { ...state, bookings: [...state.bookings, action.payload] };
    case 'UPDATE_BOOKING':
      return {
        ...state,
        bookings: state.bookings.map(booking =>
          booking.id === action.payload.id ? { ...booking, ...action.payload } : booking
        )
      };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [...state.notifications, action.payload] };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(notif => notif.id !== action.payload)
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}