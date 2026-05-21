import { create } from 'zustand'

export const useBookingStore = create((set, get) => {
  // Load initial data from localStorage
  const getStoredWishlist = () => {
    try {
      const stored = localStorage.getItem('wander_wishlist');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const getStoredBookings = () => {
    try {
      const stored = localStorage.getItem('wander_bookings');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  return {
    wishlist: getStoredWishlist(),
    bookings: getStoredBookings(),
    currentBooking: null, // Temporary storage for active booking checkout flow

    // Search state
    searchParams: {
      query: '',
      date: '',
      type: 'All Types',
      minPrice: 0,
      maxPrice: 1000,
      minRating: 0
    },

    setSearchParams: (params) => {
      set((state) => ({
        searchParams: { ...state.searchParams, ...params }
      }));
    },

    resetSearchParams: () => {
      set({
        searchParams: {
          query: '',
          date: '',
          type: 'All Types',
          minPrice: 0,
          maxPrice: 1000,
          minRating: 0
        }
      });
    },

    // Wishlist actions
    toggleWishlist: (tourId) => {
      const currentWish = get().wishlist;
      const isExist = currentWish.includes(tourId);
      let updated;
      if (isExist) {
        updated = currentWish.filter(id => id !== tourId);
      } else {
        updated = [...currentWish, tourId];
      }
      localStorage.setItem('wander_wishlist', JSON.stringify(updated));
      set({ wishlist: updated });
    },

    isInWishlist: (tourId) => {
      return get().wishlist.includes(tourId);
    },

    // Booking cart configuration
    setCurrentBooking: (booking) => {
      set({ currentBooking: booking });
    },

    // Create a new finalized booking
    addBooking: (bookingData) => {
      const currentBookings = get().bookings;
      const newBooking = {
        id: 'BK-' + Math.floor(100000 + Math.random() * 900000),
        dateBooked: new Date().toISOString(),
        status: 'upcoming',
        ...bookingData
      };
      
      const updated = [newBooking, ...currentBookings];
      localStorage.setItem('wander_bookings', JSON.stringify(updated));
      set({ bookings: updated, currentBooking: null });
      return newBooking;
    },

    cancelBooking: (bookingId) => {
      const currentBookings = get().bookings;
      const updated = currentBookings.map(b => 
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      );
      localStorage.setItem('wander_bookings', JSON.stringify(updated));
      set({ bookings: updated });
    }
  };
})
