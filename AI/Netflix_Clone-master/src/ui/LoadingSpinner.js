import React from 'react';
import { Box, CircularProgress, Typography, Stack } from '@mui/material';

function LoadingSpinner({ size = 'medium', text = 'Loading...' }) {
  const getSize = () => {
    switch (size) {
      case 'small': return 24;
      case 'large': return 48;
      default: return 32;
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
        minHeight: size === 'large' ? 200 : 100,
      }}
    >
      <Stack alignItems="center" spacing={2}>
        <CircularProgress 
          size={getSize()} 
          color="primary"
          thickness={4}
        />
        {text && (
          <Typography 
            variant="body2" 
            color="text.secondary"
            sx={{ textAlign: 'center' }}
          >
            {text}
          </Typography>
        )}
      </Stack>
    </Box>
  );
}

export default LoadingSpinner;
