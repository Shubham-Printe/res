import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Container, Box, Tabs, Tab, Typography, Button } from '@mui/material';
import { theme } from '@shopsphere/shared';
import { AuthProvider } from './components/AuthProvider';
import { useAuth } from './hooks/useAuth';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import UserProfile from './components/UserProfile';
import ProtectedRoute from './components/ProtectedRoute';

const AuthApp: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Container maxWidth="sm">
          <Box sx={{ mt: 4 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
              <Tabs value={tabValue} onChange={handleTabChange} centered>
                <Tab label="Login" />
                <Tab label="Register" />
              </Tabs>
            </Box>

            {tabValue === 0 && (
              <LoginForm
                onSwitchToRegister={() => setTabValue(1)}
                onSuccess={() => {
                  // Redirect to profile or main app
                  window.location.href = '/profile';
                }}
              />
            )}

            {tabValue === 1 && (
              <RegisterForm
                onSwitchToLogin={() => setTabValue(0)}
                onSuccess={() => {
                  // Redirect to profile or main app
                  window.location.href = '/profile';
                }}
              />
            )}
          </Box>
        </Container>
      </Router>
    </ThemeProvider>
  );
};

const ProfileApp: React.FC = () => {
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = '/';
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4">User Profile</Typography>
          <Button variant="outlined" color="error" onClick={handleLogout}>
            Logout
          </Button>
        </Box>
        <UserProfile />
      </Container>
    </ThemeProvider>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<AuthApp />} />
          <Route path="/login" element={<AuthApp />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfileApp />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
