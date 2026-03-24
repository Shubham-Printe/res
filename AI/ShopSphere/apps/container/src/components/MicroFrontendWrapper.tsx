import React, { Suspense, useState, useEffect } from 'react';
import { Box, CircularProgress, Typography, Button, Alert } from '@mui/material';
import { Refresh, ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import ErrorBoundary from './ErrorBoundary';

interface MicroFrontendWrapperProps {
  children: React.ReactNode;
  name: string;
}

const LoadingFallback: React.FC<{ name: string }> = ({ name }) => (
  <Box
    display="flex"
    flexDirection="column"
    justifyContent="center"
    alignItems="center"
    minHeight="300px"
    gap={2}
  >
    <CircularProgress />
    <Typography variant="body2" color="text.secondary">
      Loading {name}...
    </Typography>
  </Box>
);

const ErrorFallback: React.FC<{ name: string }> = ({ name }) => {
  const navigate = useNavigate();
  
  const handleGoHome = () => {
    navigate('/');
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      minHeight="300px"
      gap={3}
      p={3}
    >
      <Alert severity="warning" sx={{ maxWidth: 500 }}>
        <Typography variant="h6" gutterBottom>
          {name} Service Unavailable
        </Typography>
        <Typography variant="body2">
          The {name} service is currently unavailable. This might be due to maintenance or a temporary issue.
        </Typography>
      </Alert>
      
      <Box display="flex" gap={2}>
        <Button
          variant="contained"
          startIcon={<ArrowBack />}
          onClick={handleGoHome}
        >
          Continue Shopping
        </Button>
        <Button
          variant="outlined"
          startIcon={<Refresh />}
          onClick={handleRefresh}
        >
          Retry
        </Button>
      </Box>
      
      <Typography variant="caption" color="text.secondary" textAlign="center">
        Don't worry! Your cart items are saved and other features are still available.
      </Typography>
    </Box>
  );
};

const MicroFrontendWrapper: React.FC<MicroFrontendWrapperProps> = ({
  children,
  name,
}) => {
  return (
    <ErrorBoundary fallback={<ErrorFallback name={name} />}>
      <Suspense fallback={<LoadingFallback name={name} />}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
};

export default MicroFrontendWrapper;
