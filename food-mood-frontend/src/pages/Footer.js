// src/components/Footer.js
import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: 'primary.main', color: 'white', py: 3, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Typography variant="body2" align="center">
          © {new Date().getFullYear()} AG MART - Your Trusted Shopping Destination
        </Typography>
        <Typography variant="caption" display="block" align="center" sx={{ mt: 1, opacity: 0.8 }}>
          Fast Delivery • Secure Payments • 24/7 Support
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;