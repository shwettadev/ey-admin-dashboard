import React from 'react';
import { Box, Typography, Link, useTheme } from '@mui/material';
import useResponsive from '../../hooks/useResponsive';

const Footer = () => {
  const { isMobile } = useResponsive();
  const theme = useTheme();
  const primary = theme.palette.primary;
  const text = theme.palette.text;
  const currentYear = new Date().getFullYear();

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: isMobile ? 'center' : 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: isMobile ? 1.5 : 2,
          maxWidth: '1400px',
          mx: 'auto',
          px: '24px',
          py: '24px',
          flexDirection: isMobile ? 'column' : 'row',
        }}
      >
          {/* Left Side - Copyright */}
          <Typography variant="body2" sx={{ color: text.disabled, fontSize: isMobile ? '12px' : '13px', textAlign: 'center' }}>
            © {currentYear}{' '}
            <Link
              href="#"
              sx={{
                color: primary.main,
                textDecoration: 'none',
                fontWeight: 500,
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
            >
              MATERIO
            </Link>
            . All rights reserved.
          </Typography>

          {/* Right Side - Links */}
          <Box
            sx={{
              display: 'flex',
              gap: isMobile ? 1.5 : 3,
              alignItems: 'center',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <Link
              href="#"
              sx={{
                color: text.disabled,
                textDecoration: 'none',
                fontSize: isMobile ? '12px' : '13px',
                '&:hover': {
                  color: primary.main,
                  textDecoration: 'underline',
                },
              }}
            >
              License
            </Link>
            <Link
              href="#"
              sx={{
                color: text.disabled,
                textDecoration: 'none',
                fontSize: isMobile ? '12px' : '13px',
                '&:hover': {
                  color: primary.main,
                  textDecoration: 'underline',
                },
              }}
            >
              More Templates
            </Link>
            <Link
              href="#"
              sx={{
                color: text.disabled,
                textDecoration: 'none',
                fontSize: isMobile ? '12px' : '13px',
                '&:hover': {
                  color: primary.main,
                  textDecoration: 'underline',
                },
              }}
            >
              Help & Support
            </Link>
          </Box>
        </Box>
    </Box>
  );
};

export default Footer;
