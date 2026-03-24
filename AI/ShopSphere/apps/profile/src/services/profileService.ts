import axios from 'axios';
import { User, ProfileUpdateData, Address, UserPreferences } from '../types/profile';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:7005/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const profileService = {
  // Get current user profile
  getProfile: async (): Promise<User> => {
    // For demo purposes, skip API call and use localStorage or mock data
    const userData = localStorage.getItem('user_data');
    if (userData) {
      const user = JSON.parse(userData);
      return {
        ...user,
          avatar: user.avatar || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9Ijc1IiBjeT0iNjAiIHI9IjIwIiBmaWxsPSIjQ0NDQ0NDIi8+CjxwYXRoIGQ9Ik0zMCAxMTBMMzAgMTAwQzMwIDkwIDM4IDgyIDQ4IDgySDEwMkMxMTIgODIgMTIwIDkwIDEyMCAxMDBMMTIwIDExMEgzMFoiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
        phone: user.phone || '+1-555-0123',
        address: user.address || {
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA',
        },
        preferences: user.preferences || {
          theme: 'light',
          language: 'en',
          notifications: {
            email: true,
            push: true,
            sms: false,
          },
          privacy: {
            profileVisibility: 'public',
            showEmail: false,
            showPhone: false,
          },
        },
      };
    }
    
    // Fallback mock data for development
    return {
      id: '1',
      email: 'user@shopsphere.com',
      firstName: 'John',
      lastName: 'Doe',
      role: 'user',
      avatar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9Ijc1IiBjeT0iNjAiIHI9IjIwIiBmaWxsPSIjQ0NDQ0NDIi8+CjxwYXRoIGQ9Ik0zMCAxMTBMMzAgMTAwQzMwIDkwIDM4IDgyIDQ4IDgySDEwMkMxMTIgODIgMTIwIDkwIDEyMCAxMDBMMTIwIDExMEgzMFoiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
      phone: '+1-555-0123',
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
      },
      preferences: {
        theme: 'light',
        language: 'en',
        notifications: {
          email: true,
          push: true,
          sms: false,
        },
        privacy: {
          profileVisibility: 'public',
          showEmail: false,
          showPhone: false,
        },
      },
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    };
  },

  // Update user profile
  updateProfile: async (data: ProfileUpdateData): Promise<User> => {
    // For demo purposes, skip API call and update localStorage directly
    const userData = localStorage.getItem('user_data');
    let currentUser = {
      id: '1',
      email: 'user@shopsphere.com',
      firstName: 'John',
      lastName: 'Doe',
      role: 'user',
      avatar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9Ijc1IiBjeT0iNjAiIHI9IjIwIiBmaWxsPSIjQ0NDQ0NDIi8+CjxwYXRoIGQ9Ik0zMCAxMTBMMzAgMTAwQzMwIDkwIDM4IDgyIDQ4IDgySDEwMkMxMTIgODIgMTIwIDkwIDEyMCAxMDBMMTIwIDExMEgzMFoiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+',
      phone: '+1-555-0123',
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
      },
      preferences: {
        theme: 'light',
        language: 'en',
        notifications: {
          email: true,
          push: true,
          sms: false,
        },
        privacy: {
          profileVisibility: 'public',
          showEmail: false,
          showPhone: false,
        },
      },
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: new Date().toISOString(),
    };
    
    if (userData) {
      currentUser = { ...JSON.parse(userData), ...data, updatedAt: new Date().toISOString() };
    } else {
      currentUser = { ...currentUser, ...data, updatedAt: new Date().toISOString() };
    }
    
    // Update localStorage
    localStorage.setItem('user_data', JSON.stringify(currentUser));
    
    console.log('Profile updated:', data);
    return currentUser;
  },

  // Upload avatar
  uploadAvatar: async (file: File): Promise<string> => {
    // For demo purposes, skip API call and return mock URL
    console.log('Avatar uploaded:', file.name);
    return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9Ijc1IiBjeT0iNjAiIHI9IjIwIiBmaWxsPSIjQ0NDQ0NDIi8+CjxwYXRoIGQ9Ik0zMCAxMTBMMzAgMTAwQzMwIDkwIDM4IDgyIDQ4IDgySDEwMkMxMTIgODIgMTIwIDkwIDEyMCAxMDBMMTIwIDExMEgzMFoiIGZpbGw9IiNDQ0NDQ0MiLz4KPC9zdmc+';
  },

  // Change password
  changePassword: async (currentPassword: string, newPassword: string): Promise<void> => {
    // For demo purposes, skip API call and log success
    console.log('Password changed successfully');
  },

  // Delete account
  deleteAccount: async (): Promise<void> => {
    // For demo purposes, skip API call and log success
    console.log('Account deleted successfully');
  },
};
