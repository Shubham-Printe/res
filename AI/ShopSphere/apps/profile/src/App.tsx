import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProfileProvider from './components/ProfileProvider';
import UserProfile from './components/UserProfile';
import ProfileEdit from './components/ProfileEdit';
import ProfileSettings from './components/ProfileSettings';
import { Box, AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import { useProfile } from './components/ProfileProvider';

const Home = () => {
  const { user, loading } = useProfile();
  
  if (loading) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography>Loading profile...</Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Welcome to Profile Service
      </Typography>
      {user ? (
        <Box>
          <Typography variant="h6">Hello, {user.firstName}!</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            Manage your profile, settings, and preferences here.
          </Typography>
        </Box>
      ) : (
        <Typography>No profile data available</Typography>
      )}
    </Container>
  );
};

const StandaloneApp: React.FC = () => {
  return (
    <ProfileProvider>
      <Router>
        <Box sx={{ flexGrow: 1 }}>
          <AppBar position="static">
            <Toolbar>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                Profile Service
              </Typography>
              <Button color="inherit" onClick={() => window.location.href = '/'}>
                Home
              </Button>
              <Button color="inherit" onClick={() => window.location.href = '/profile'}>
                Profile
              </Button>
              <Button color="inherit" onClick={() => window.location.href = '/edit'}>
                Edit Profile
              </Button>
              <Button color="inherit" onClick={() => window.location.href = '/settings'}>
                Settings
              </Button>
            </Toolbar>
          </AppBar>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/edit" element={<ProfileEdit />} />
            <Route path="/settings" element={<ProfileSettings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Box>
      </Router>
    </ProfileProvider>
  );
};

export default StandaloneApp;
