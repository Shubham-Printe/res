import React from 'react';
import ProfileProvider from './ProfileProvider';
import UserProfile from './UserProfile';

const ProfilePage: React.FC = () => {
  return (
    <ProfileProvider>
      <UserProfile />
    </ProfileProvider>
  );
};

export default ProfilePage;
