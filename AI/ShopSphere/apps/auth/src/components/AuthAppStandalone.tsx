import React from 'react';
import { AuthProvider } from './AuthProvider';
import AuthPageSimple from './AuthPageSimple';
import UserProfile from './UserProfile';
import ProtectedRoute from './ProtectedRoute';

interface AuthAppStandaloneProps {
  onSuccess?: () => void;
}

const AuthAppStandalone: React.FC<AuthAppStandaloneProps> = ({ onSuccess }) => {
  return (
    <AuthProvider>
      <AuthPageSimple onSuccess={onSuccess} />
    </AuthProvider>
  );
};

export default AuthAppStandalone;
