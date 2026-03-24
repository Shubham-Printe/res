// Shared webpack configuration for Module Federation
// This ensures consistent shared dependencies across all micro-frontends

const sharedDependencies = {
  react: {
    singleton: true,
    requiredVersion: '^18.2.0',
    eager: false, // Load asynchronously to prevent eager consumption errors
  },
  'react-dom': {
    singleton: true,
    requiredVersion: '^18.2.0',
    eager: false,
  },
  'react-router-dom': {
    singleton: true,
    requiredVersion: '^6.15.0',
    eager: false,
  },
  '@mui/material': {
    singleton: true,
    requiredVersion: '^5.14.0',
    eager: false,
  },
  '@emotion/react': {
    singleton: true,
    requiredVersion: '^11.11.0',
    eager: false,
  },
  '@emotion/styled': {
    singleton: true,
    requiredVersion: '^11.11.0',
    eager: false,
  },
  '@mui/icons-material': {
    singleton: true,
    requiredVersion: '^5.14.0',
    eager: false,
  },
  // Add shared package
  '@shopsphere/shared': {
    singleton: true,
    eager: false,
  },
};

module.exports = { sharedDependencies };
