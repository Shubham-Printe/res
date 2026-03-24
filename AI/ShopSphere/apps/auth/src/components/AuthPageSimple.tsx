import React, { useState } from 'react';
import { Box, Tabs, Tab, Typography, Button, TextField, Paper } from '@mui/material';

interface AuthPageSimpleProps {
  onSuccess?: () => void;
}

const AuthPageSimple: React.FC<AuthPageSimpleProps> = ({ onSuccess }) => {
  const [tabValue, setTabValue] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleLogin = () => {
    console.log('Login attempt:', { email, password });
    if (onSuccess) onSuccess();
  };

  const handleRegister = () => {
    console.log('Register attempt:', { email, password });
    if (onSuccess) onSuccess();
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Authentication
        </Typography>
        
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
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
            />
            <Button
              fullWidth
              variant="contained"
              onClick={handleLogin}
              sx={{ mt: 2 }}
            >
              Login
            </Button>
            <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Demo Credentials:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1 }}>
                <Button size="small" variant="outlined" onClick={() => { setEmail('admin@shopsphere.com'); setPassword('admin123'); }}>Admin</Button>
                <Button size="small" variant="outlined" onClick={() => { setEmail('user@shopsphere.com'); setPassword('user123'); }}>User</Button>
                <Button size="small" variant="outlined" onClick={() => { setEmail('demo@shopsphere.com'); setPassword('demo123'); }}>Demo</Button>
                <Button size="small" variant="outlined" onClick={() => { setEmail('test@shopsphere.com'); setPassword('test123'); }}>Test</Button>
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
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
            />
            <Button
              fullWidth
              variant="contained"
              onClick={handleRegister}
              sx={{ mt: 2 }}
            >
              Register
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default AuthPageSimple;
