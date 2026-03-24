import React, { useState } from 'react';
import { Box, Tabs, Tab } from '@mui/material';
import { AuthProvider } from './AuthProvider';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

interface AuthPageProps {
  onSuccess?: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onSuccess }) => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <AuthProvider>
      <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={tabValue} onChange={handleTabChange} centered>
            <Tab label="Login" />
            <Tab label="Register" />
          </Tabs>
        </Box>

        {tabValue === 0 && (
          <LoginForm
            onSwitchToRegister={() => setTabValue(1)}
            onSuccess={onSuccess}
          />
        )}

        {tabValue === 1 && (
          <RegisterForm
            onSwitchToLogin={() => setTabValue(0)}
            onSuccess={onSuccess}
          />
        )}
      </Box>
    </AuthProvider>
  );
};

export default AuthPage;
