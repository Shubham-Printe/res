const express = require('express');
const path = require('path');

function createSPAServer(distPath, port) {
  const app = express();
  
  // Serve static files
  app.use(express.static(distPath));
  
  // Handle SPA routing - serve index.html for all routes
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
  
  app.listen(port, () => {
    console.log(`SPA server running on port ${port}`);
  });
}

// Get command line arguments
const distPath = process.argv[2];
const port = process.argv[3];

if (!distPath || !port) {
  console.error('Usage: node spa-server.js <dist-path> <port>');
  process.exit(1);
}

createSPAServer(path.resolve(distPath), parseInt(port));
