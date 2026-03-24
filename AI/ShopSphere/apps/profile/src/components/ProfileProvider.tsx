import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, ProfileUpdateData, ProfileContextType } from '../types/profile';
import { profileService } from '../services/profileService';

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

interface ProfileProviderProps {
  children: ReactNode;
}

const ProfileProvider: React.FC<ProfileProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      const userData = await profileService.getProfile();
      setUser(userData);
    } catch (err) {
      setError('Failed to load profile');
      console.error('Error loading profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (data: ProfileUpdateData) => {
    try {
      setLoading(true);
      setError(null);
      const updatedUser = await profileService.updateProfile(data);
      setUser(updatedUser);
    } catch (err) {
      setError('Failed to update profile');
      console.error('Error updating profile:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const uploadAvatar = async (file: File): Promise<string> => {
    try {
      setLoading(true);
      setError(null);
      const avatarUrl = await profileService.uploadAvatar(file);
      if (user) {
        setUser({ ...user, avatar: avatarUrl });
      }
      return avatarUrl;
    } catch (err) {
      setError('Failed to upload avatar');
      console.error('Error uploading avatar:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    try {
      setLoading(true);
      setError(null);
      await profileService.changePassword(currentPassword, newPassword);
    } catch (err) {
      setError('Failed to change password');
      console.error('Error changing password:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteAccount = async () => {
    try {
      setLoading(true);
      setError(null);
      await profileService.deleteAccount();
      setUser(null);
    } catch (err) {
      setError('Failed to delete account');
      console.error('Error deleting account:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const value: ProfileContextType = {
    user,
    loading,
    error,
    updateProfile,
    uploadAvatar,
    changePassword,
    deleteAccount,
  };

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
};

export const useProfile = (): ProfileContextType => {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};

export default ProfileProvider;
