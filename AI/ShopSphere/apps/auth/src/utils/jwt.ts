import jwtDecode from 'jwt-decode';
import { JwtPayload } from '../types/auth';

export const jwtUtils = {
  decode(token: string): JwtPayload | null {
    try {
      // Handle mock tokens for development
      if (token.startsWith('mock-jwt-token')) {
        return {
          sub: 'mock-user-id',
          email: token.includes('admin') ? 'admin@shopsphere.com' : 'user@shopsphere.com',
          role: token.includes('admin') ? 'admin' : 'user',
          iat: Math.floor(Date.now() / 1000),
          exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60), // 24 hours from now
        };
      }
      
      return jwtDecode<JwtPayload>(token);
    } catch (error) {
      console.error('JWT decode error:', error);
      return null;
    }
  },

  isExpired(token: string): boolean {
    if (!token) return true;
    
    // Mock tokens never expire in development
    if (token.startsWith('mock-jwt-token')) {
      return false;
    }
    
    const payload = jwtUtils.decode(token);
    if (!payload) return true;
    
    const currentTime = Date.now() / 1000;
    return payload.exp < currentTime;
  },

  isTokenValid(token: string): boolean {
    if (!token) return false;
    
    // Mock tokens are always valid in development
    if (token.startsWith('mock-jwt-token')) {
      return true;
    }
    
    return !jwtUtils.isExpired(token);
  },

  getTokenExpiration(token: string): Date | null {
    // Mock tokens never expire in development
    if (token.startsWith('mock-jwt-token')) {
      return new Date(Date.now() + (24 * 60 * 60 * 1000)); // 24 hours from now
    }
    
    const payload = jwtUtils.decode(token);
    if (!payload) return null;
    
    return new Date(payload.exp * 1000);
  },

  getTimeUntilExpiration(token: string): number {
    // Mock tokens have long expiration in development
    if (token.startsWith('mock-jwt-token')) {
      return 24 * 60 * 60 * 1000; // 24 hours
    }
    
    const expiration = jwtUtils.getTokenExpiration(token);
    if (!expiration) return 0;
    
    return Math.max(0, expiration.getTime() - Date.now());
  },

  shouldRefreshToken(token: string): boolean {
    // Mock tokens don't need refresh in development
    if (token.startsWith('mock-jwt-token')) {
      return false;
    }
    
    const timeUntilExpiration = jwtUtils.getTimeUntilExpiration(token);
    // Refresh if token expires in less than 5 minutes
    return timeUntilExpiration < 5 * 60 * 1000;
  },
};
