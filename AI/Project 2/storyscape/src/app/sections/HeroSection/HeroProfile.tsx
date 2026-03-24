'use client';

import { motion } from 'framer-motion';
import { Box, Avatar, Typography } from '@mui/material';
import { useTheme as useCustomTheme } from '@/contexts/ThemeContext';
import { useBranding } from '@/hooks/usePortfolioData';

export default function HeroProfile() {
  const { mode } = useCustomTheme();
  const branding = useBranding();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6 }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          p: 4,
          background: mode === 'dark' 
            ? 'rgba(255, 255, 255, 0.05)'
            : 'rgba(0, 0, 0, 0.05)',
          borderRadius: 4,
          border: `1px solid ${mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
          backdropFilter: 'blur(10px)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Profile Picture */}
        <Avatar
          src="/profile-photo.jpeg"
          alt="Profile Photo"
          sx={{
            width: { xs: 180, sm: 210, md: 240 },
            height: { xs: 180, sm: 210, md: 240 },
            mb: 3,
            border: `3px solid ${mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
            boxShadow: `0 8px 32px ${mode === 'dark' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.1)'}`,
            background: 'transparent',
            '&::before': { display: 'none' },
            '& .MuiAvatar-img': { objectPosition: 'center 0px' },
          }}
        />

        {/* Professional Title */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 1,
            color: '#8B5CF6',
          }}
        >
          Senior Software Engineer
        </Typography>
        
        <Typography
          variant="body2"
          sx={{
            color: mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : '#6B7280',
            maxWidth: 180,
            lineHeight: 1.5,
            fontSize: '0.875rem',
          }}
        >
          Crafting digital experiences with modern technologies
        </Typography>
      </Box>
    </motion.div>
  );
}
