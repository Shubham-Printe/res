import React, { useState } from 'react';
import { Box, Tabs, Tab, Typography, Button, TextField, Paper, Alert } from '@mui/material';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, useLocation } from 'react-router-dom';

interface AuthAppMinimalProps {
  onSuccess?: () => void;
}

const AuthAppMinimal: React.FC<AuthAppMinimalProps> = ({ onSuccess }) => {
  const [tabValue, setTabValue] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const { login, register, isLoading, error, clearError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get the redirect path from location state (set by ProtectedRoute)
  const from = (location.state as any)?.from?.pathname || '/';

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    clearError();
  };

  const handleLogin = async () => {
    try {
      await login({ email, password });
      if (onSuccess) onSuccess();
      // Redirect to the original page or home if no redirect path
      navigate(from, { replace: true });
    } catch (err) {
      // Error is handled by the auth context
    }
  };

  const handleRegister = async () => {
    try {
      await register({ email, password, firstName, lastName, confirmPassword });
      if (onSuccess) onSuccess();
      // Redirect to the original page or home if no redirect path
      navigate(from, { replace: true });
    } catch (err) {
      // Error is handled by the auth context
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Authentication
        </Typography>
        
        {from !== '/' && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Please log in to continue to {from}
          </Alert>
        )}
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={clearError}>
            {error}
          </Alert>
        )}
        
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={tabValue} onChange={handleTabChange} centered>
            <Tab label="Login" />
            <Tab label="Register" />
          </Tabs>
        </Box>

        {tabValue === 0 && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Login
            </Typography>
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              disabled={isLoading}
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              disabled={isLoading}
            />
            <Button
              fullWidth
              variant="contained"
              onClick={handleLogin}
              disabled={isLoading}
              sx={{ mt: 2 }}
            >
              {isLoading ? 'Signing In...' : 'Login'}
            </Button>
            
            <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Demo Credentials:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1 }}>
                <Button size="small" variant="outlined" disabled={isLoading} onClick={() => { setEmail('admin@shopsphere.com'); setPassword('admin123'); }}>Admin</Button>
                <Button size="small" variant="outlined" disabled={isLoading} onClick={() => { setEmail('user@shopsphere.com'); setPassword('user123'); }}>User</Button>
                <Button size="small" variant="outlined" disabled={isLoading} onClick={() => { setEmail('demo@shopsphere.com'); setPassword('demo123'); }}>Demo</Button>
                <Button size="small" variant="outlined" disabled={isLoading} onClick={() => { setEmail('test@shopsphere.com'); setPassword('test123'); }}>Test</Button>
              </Box>
              <Typography variant="body2" component="div">
                <strong>Admin:</strong> admin@shopsphere.com / admin123
              </Typography>
              <Typography variant="body2" component="div">
                <strong>User:</strong> user@shopsphere.com / user123
              </Typography>
              <Typography variant="body2" component="div">
                <strong>Demo:</strong> demo@shopsphere.com / demo123
              </Typography>
              <Typography variant="body2" component="div">
                <strong>Test:</strong> test@shopsphere.com / test123
              </Typography>
            </Box>
          </Box>
        )}

        {tabValue === 1 && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Register
            </Typography>
            <TextField
              fullWidth
              label="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              margin="normal"
              disabled={isLoading}
            />
            <TextField
              fullWidth
              label="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              margin="normal"
              disabled={isLoading}
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              disabled={isLoading}
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              disabled={isLoading}
            />
            <TextField
              fullWidth
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              margin="normal"
              disabled={isLoading}
            />
            <Button
              fullWidth
              variant="contained"
              onClick={handleRegister}
              disabled={isLoading}
              sx={{ mt: 2 }}
            >
              {isLoading ? 'Creating Account...' : 'Register'}
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default AuthAppMinimal;
