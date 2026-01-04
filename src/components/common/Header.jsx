import React from 'react';
import {
  AppBar,
  Toolbar,
  Badge,
  Box,
  IconButton,
  Menu,
  MenuItem,
  useTheme,
} from '@mui/material';
import {
  Menu as MenuIcon,
} from '@mui/icons-material';
import useResponsive from '../../hooks/useResponsive';
import images from '../../assets';
import SearchBar from './SearchBar';

const Header = ({ onMenuClick }) => {
  const { isMobile, isTablet } = useResponsive();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const theme = useTheme();
  const primary = theme.palette.primary;
  const text = theme.palette.text;

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', px: isMobile ? 1.5 : 3, py: isMobile ? 1 : 2 }}>
        {/* Left Side - Menu Button & Search */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: isMobile ? 1 : 0 }}>
          {/* Mobile Menu Button */}
          {isMobile && (
            <IconButton
              onClick={onMenuClick}
              sx={{
                color: text.primary,
                '&:hover': {
                  backgroundColor: theme.palette.action.hover,
                },
              }}
            >
              <MenuIcon />
            </IconButton>
          )}
          {/* Search Bar Component */}
          <SearchBar />
        </Box>

        {/* Right Side - Notifications & User */}
        <Box
          className="flex items-center"
          sx={{
            gap: isMobile ? 0.5 : 2,
          }}
        >
          {/* Language Selector - Hide on mobile */}
          {!isMobile && (
            <IconButton size="small" sx={{ color: text.disabled }}>
              <Box
                sx={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={images?.unitedStatesPng}
                  alt="United States"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </Box>
            </IconButton>
          )}

          {/* Theme Toggle - Hide on mobile */}
          {!isMobile && (
            <IconButton size="small" sx={{ color: text.disabled }}>
              <img
                src={images?.Vector}
                alt="Theme Toggle"
                style={{
                  width: '20px',
                  height: '20px',
                  objectFit: 'contain',
                }}
              />
            </IconButton>
          )}

          {/* Notifications */}
          <IconButton size="small" sx={{ color: text.disabled }}>
            <Badge badgeContent={0} color="error">
              <img
                src={images?.Notification}
                alt="Notifications"
                style={{
                  width: '24px',
                  height: '24px',
                  objectFit: 'contain',
                }}
              />
            </Badge>
          </IconButton>
          {/* User Avatar */}
          <IconButton
            size="small"
            onClick={handleMenuOpen}
            sx={{ ml: isMobile ? 0 : 1 }}
          >
            <img
              src={images?.Avatar}
              alt="User Avatar"
              style={{
                width: isMobile ? 32 : 36,
                height: isMobile ? 32 : 36,
                borderRadius: '50%',
                objectFit: 'cover',
              }}
            />
          </IconButton>

          {/* Menu */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
            <MenuItem onClick={handleMenuClose}>Settings</MenuItem>
            <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </>
  );
};

export default Header;
