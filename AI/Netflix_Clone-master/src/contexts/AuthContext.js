import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Demo users for authentication
const DEMO_USERS = [
  {
    id: 1,
    email: 'john.doe@netflix.com',
    password: 'password123',
    name: 'John Doe',
    profile: {
      preferences: {
        darkMode: false,
        notifications: true,
      },
      watchlist: [],
      history: [],
    }
  },
  {
    id: 2,
    email: 'jane.smith@netflix.com',
    password: 'demo123',
    name: 'Jane Smith',
    profile: {
      preferences: {
        darkMode: true,
        notifications: false,
      },
      watchlist: [],
      history: [],
    }
  },
  {
    id: 3,
    email: 'admin@netflix.com',
    password: 'admin',
    name: 'Admin User',
    profile: {
      preferences: {
        darkMode: false,
        notifications: true,
      },
      watchlist: [],
      history: [],
    }
  }
];

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('netflix_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('netflix_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Find user in demo users
    const foundUser = DEMO_USERS.find(
      user => user.email.toLowerCase() === email.toLowerCase() && user.password === password
    );
    
    if (foundUser) {
      // Remove password from user object for security
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      
      // Save to localStorage for persistence
      localStorage.setItem('netflix_user', JSON.stringify(userWithoutPassword));
      
      setLoading(false);
      return { success: true };
    } else {
      setLoading(false);
      return { 
        success: false, 
        error: 'Invalid email or password. Try: john.doe@netflix.com / password123' 
      };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('netflix_user');
  };

  const updateUserProfile = (updates) => {
    if (user) {
      const updatedUser = {
        ...user,
        ...updates,
        profile: {
          ...user.profile,
          ...(updates.profile || {})
        }
      };
      setUser(updatedUser);
      localStorage.setItem('netflix_user', JSON.stringify(updatedUser));
    }
  };

  const addToWatchlist = (movie) => {
    if (user) {
      const currentWatchlist = user.profile.watchlist || [];
      const isAlreadyInWatchlist = currentWatchlist.some(item => item.id === movie.id);
      
      if (!isAlreadyInWatchlist) {
        const updatedWatchlist = [...currentWatchlist, movie];
        updateUserProfile({ watchlist: updatedWatchlist });
        return true;
      }
      return false;
    }
  };

  const removeFromWatchlist = (movieId) => {
    if (user) {
      const currentWatchlist = user.profile.watchlist || [];
      const updatedWatchlist = currentWatchlist.filter(item => item.id !== movieId);
      updateUserProfile({ watchlist: updatedWatchlist });
    }
  };

  const addToHistory = (movie) => {
    if (user) {
      const currentHistory = user.profile.history || [];
      // Remove if already exists to move to front
      const filteredHistory = currentHistory.filter(item => item.id !== movie.id);
      // Add to beginning and limit to 50 items
      const updatedHistory = [{ ...movie, watchedAt: new Date().toISOString() }, ...filteredHistory].slice(0, 50);
      updateUserProfile({ history: updatedHistory });
    }
  };

  const value = {
    user,
    loading,
    login,
    logout,
    updateUserProfile,
    addToWatchlist,
    removeFromWatchlist,
    addToHistory,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
