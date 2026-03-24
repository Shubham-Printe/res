import React from 'react';
import ProfileProvider from './ProfileProvider';
import UserProfile from './UserProfile';

const ProfileAppStandalone: React.FC = () => {
  return (
    <ProfileProvider>
      <UserProfile />
    </ProfileProvider>
  );
};

export default ProfileAppStandalone;
