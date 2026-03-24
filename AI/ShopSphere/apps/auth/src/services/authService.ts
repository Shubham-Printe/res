import axios from 'axios';
import { LoginCredentials, RegisterData, AuthResponse, User } from '../types/auth';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:7004/api';

const authApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
authApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle token refresh
authApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          });
          
          const { token } = response.data;
          localStorage.setItem('auth_token', token);
          
          // Retry original request
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return authApi(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        localStorage.removeItem('auth_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Use mock login for development
    return this.mockLogin(credentials);
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    // Mock registration for development
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: 'user' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return {
      user: newUser,
      token: `mock-jwt-token-${Date.now()}`,
      refreshToken: `mock-refresh-token-${Date.now()}`,
    };
  },

  async refreshToken(refreshToken: string): Promise<{ token: string }> {
    // Mock refresh token for development
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Simulate token refresh
    const newToken = `mock-jwt-token-refreshed-${Date.now()}`;
    return { token: newToken };
  },

  async getProfile(): Promise<User> {
    // Mock profile for development
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Get user from localStorage or return default
    const token = localStorage.getItem('auth_token');
    if (token && token.includes('admin')) {
      return {
        id: '1',
        email: 'admin@shopsphere.com',
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin' as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    } else if (token && token.includes('user')) {
      return {
        id: '2',
        email: 'user@shopsphere.com',
        firstName: 'John',
        lastName: 'Doe',
        role: 'user' as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    } else {
      // Default user
      return {
        id: '1',
        email: 'user@shopsphere.com',
        firstName: 'User',
        lastName: 'Name',
        role: 'user' as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    // Mock profile update for development
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Get current user and merge with updates
    const currentUser = await this.getProfile();
    const updatedUser = { ...currentUser, ...data, updatedAt: new Date().toISOString() };
    
    return updatedUser;
  },

  async logout(): Promise<void> {
    // Mock logout for development
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Clear tokens from localStorage
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
  },

  // Mock authentication for development
  async mockLogin(credentials: LoginCredentials): Promise<AuthResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock validation with multiple test users
    const testUsers = [
      {
        email: 'admin@shopsphere.com',
        password: 'admin123',
        user: {
          id: '1',
          email: 'admin@shopsphere.com',
          firstName: 'Admin',
          lastName: 'User',
          role: 'admin' as const,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        token: 'mock-jwt-token-admin',
        refreshToken: 'mock-refresh-token-admin',
      },
      {
        email: 'user@shopsphere.com',
        password: 'user123',
        user: {
          id: '2',
          email: 'user@shopsphere.com',
          firstName: 'John',
          lastName: 'Doe',
          role: 'user' as const,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        token: 'mock-jwt-token-user',
        refreshToken: 'mock-refresh-token-user',
      },
      {
        email: 'demo@shopsphere.com',
        password: 'demo123',
        user: {
          id: '3',
          email: 'demo@shopsphere.com',
          firstName: 'Demo',
          lastName: 'User',
          role: 'user' as const,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        token: 'mock-jwt-token-demo',
        refreshToken: 'mock-refresh-token-demo',
      },
      {
        email: 'test@shopsphere.com',
        password: 'test123',
        user: {
          id: '4',
          email: 'test@shopsphere.com',
          firstName: 'Test',
          lastName: 'User',
          role: 'user' as const,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        token: 'mock-jwt-token-test',
        refreshToken: 'mock-refresh-token-test',
      },
    ];
    
    const matchedUser = testUsers.find(
      u => u.email === credentials.email && u.password === credentials.password
    );
    
    if (matchedUser) {
      return {
        user: matchedUser.user,
        token: matchedUser.token,
        refreshToken: matchedUser.refreshToken,
      };
    }
    
    throw new Error('Invalid credentials');
  },

  async mockRegister(data: RegisterData): Promise<AuthResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock validation
    if (data.password !== data.confirmPassword) {
      throw new Error('Passwords do not match');
    }
    
    if (data.password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    
    return {
      user: {
        id: Date.now().toString(),
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        role: 'user',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      token: 'mock-jwt-token-new',
      refreshToken: 'mock-refresh-token-new',
    };
  },
};
