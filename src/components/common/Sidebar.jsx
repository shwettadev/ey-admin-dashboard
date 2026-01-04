import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  Divider,
  Collapse,
  Typography,
  useTheme,
} from '@mui/material';
import {
  Home as HomeIcon,
  CreditCard as CreditCardIcon,
  Assessment as AssessmentIcon,
  Email as EmailIcon,
  Chat as ChatIcon,
  Event as EventIcon,
  Description as DescriptionIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  ExpandLess,
  ExpandMore,
  Menu as MenuIcon,
} from '@mui/icons-material';
import useResponsive from '../../hooks/useResponsive';
import { images } from '../../assets/index';
import { MENU_ITEMS, SUBMENU_ITEMS, SETTINGS_ITEMS } from '../../constants/sidebarItems';

const Sidebar = ({ open, onClose }) => {
  const { isMobile } = useResponsive();
  const [expandedMenu, setExpandedMenu] = useState('dashboards');
  const [selectedSubitem, setSelectedSubitem] = useState('dashboard-analytics');
  const theme = useTheme();
  const primary = theme.palette.primary;
  const text = theme.palette.text;
  const border = theme.palette.border;

  const toggleMenu = (menuName) => {
    setExpandedMenu(expandedMenu === menuName ? null : menuName);
  };

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'permanent'}
      open={isMobile ? open : true}
      onClose={onClose}
      sx={{
        width: 260,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 260,
          boxSizing: 'border-box',
          backgroundColor: theme.palette.background.paper,
          borderRight: `1px solid ${theme.palette.divider}`,
          pt: 2,
          overflowY: 'auto',
          zIndex: isMobile ? 1200 : 'auto',
        },
      }}
    >
      {/* Logo Section */}
      <Box sx={{ px: 3, mb: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 30,
            height: 30,
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <img src={images?.Materio} alt="MATERIO" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: text.primary, fontSize: '20px' }}>
          MATERIO
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Main Menu */}
      <List sx={{ px: 0, width: '242px' }}>
        {MENU_ITEMS.map((item) => {
          const IconComponent = item.icon;
          const isExpanded = expandedMenu === item.id;

          return (
            <React.Fragment key={item.id}>
              <ListItem
                button
                onClick={() => item.hasSubmenu && toggleMenu(item.id)}
                sx={{
                  borderRadius: isExpanded && item.id === 'dashboards' ? '0px 25px 25px 0px' : '8px',
                  mx: isExpanded && item.id === 'dashboards' ? 0 : 1,
                  mb: 1,
                  px: 2,
                  pr: isExpanded && item.id === 'dashboards' ? 3 : 2,
                  backgroundColor: isExpanded && item.id === 'dashboards' ? theme.palette.disabled.background : 'transparent', 
                  color: text.disabled,
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: text.disabled }}>
                  <IconComponent fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: {
                      fontSize: '16px',
                      fontWeight: 500,
                    }
                  }}
                />
                {item.badge && (
                  <Box
                    sx={{
                      backgroundColor: theme.palette.error.main,
                      color: theme.palette.common.white,
                      borderRadius: '12px',
                      px: 1,
                      py: 0.5,
                      fontSize: '10px',
                      fontWeight: 'bold',
                      ml: 1,
                    }}
                  >
                    {item.badge}
                  </Box>
                )}
                {item.hasSubmenu && (isExpanded ? <ExpandMore /> : <ExpandLess />)}
              </ListItem>

              {/* Submenu */}
              {item.hasSubmenu && (
                <Collapse in={isExpanded} timeout="auto">
                  <List component="div" disablePadding>
                    {SUBMENU_ITEMS.map((subitem) => {
                      const isSelected = selectedSubitem === subitem.id;
                      return (
                      <ListItem
                        button
                        key={subitem.id}
                        onClick={() => setSelectedSubitem(subitem.id)}
                        sx={{
                          pl: 5,
                          py: 0.5,
                          color: isSelected ? theme.palette.common.white : text.disabled,
                          fontSize: '14px',
                          background: isSelected ? `linear-gradient(135deg, ${primary.main} 0%, ${primary.light} 100%)` : 'transparent',
                          '&:hover': {
                            background: isSelected ? `linear-gradient(135deg, ${primary.main} 0%, ${primary.light} 100%)` : theme.palette.action.hover,
                          },
                          borderRadius: isSelected ? '0px 25px 25px 0px' : '8px',
                          mx: isSelected ? 0 : 1,
                        }}
                      >
                        <Box
                          sx={{
                            width: 14,
                            height: 14,
                            borderRadius: '50%',
                            border: `1.5px solid ${isSelected ? theme.palette.common.white : theme.palette.divider}`,
                            backgroundColor: isSelected ? theme.palette.common.white : 'transparent',
                            mr: 2,
                            flexShrink: 0,
                          }}
                        />
                        <ListItemText
                          primary={subitem.label}
                        />
                      </ListItem>
                      );
                    })}
                  </List>
                </Collapse>
              )}
            </React.Fragment>
          );
        })}
      </List>

      {/* Settings Menu Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, my: 2 }}>
        <Divider sx={{ flex: 1 }} />
        <Typography
          variant="caption"
          sx={{
            color: text.disabled,
            fontWeight: 'bold',
            textTransform: 'uppercase',
            fontSize: '12px',
            letterSpacing: '0.5px',
            whiteSpace: 'nowrap',
          }}
        >
          SETTINGS & MORE
        </Typography>
        <Divider sx={{ flex: 1 }} />
      </Box>

      <List sx={{ px: 0, width: '242px' }}>
        {SETTINGS_ITEMS.map((item) => {
          const IconComponent = item.icon;
          const isExpanded = expandedMenu === item.id;

          return (
            <React.Fragment key={item.id}>
              <ListItem
                button
                onClick={() => item.hasSubmenu && toggleMenu(item.id)}
                sx={{
                  borderRadius: '8px',
                  mx: 1,
                  mb: 1,
                  px: 2,
                  '&:hover': {
                    backgroundColor: theme.palette.action.hover,
                  },
                  color: text.disabled,
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: text.disabled }}>
                  <IconComponent fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: {
                      fontSize: '14px',
                      fontWeight: 500,
                    }
                  }}
                />
                {item.hasSubmenu && (isExpanded ? <ExpandLess /> : <ExpandMore />)}
              </ListItem>

              {/* Submenu for Pages */}
              {item.hasSubmenu && (
                <Collapse in={isExpanded} timeout="auto">
                  <List component="div" disablePadding>
                    {SUBMENU_ITEMS.map((subitem) => (
                      <ListItem
                        button
                        key={subitem.id}
                        sx={{
                          pl: 5,
                          py: 0.5,
                          color: text.disabled,
                          fontSize: '14px',
                          '&:hover': {
                            backgroundColor: theme.palette.action.hover,
                          },
                        }}
                      >
                        <Box
                          sx={{
                            width: 14,
                            height: 14,
                            borderRadius: '50%',
                            border: `1.5px solid ${theme.palette.divider}`,
                            mr: 2,
                            flexShrink: 0,
                          }}
                        />
                        <ListItemText
                          primary={subitem.label}
                          slotProps={{
                            primary: {
                              fontSize: '13px',
                            }
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Collapse>
              )}
            </React.Fragment>
          );
        })}

        {/* Logout */}
        <ListItem
          button
          sx={{
            borderRadius: '8px',
            mx: 1,
            px: 2,
            color: theme.palette.error.main,
            '&:hover': {
              backgroundColor: theme.palette.error.light,
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: theme.palette.error.main }}>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            slotProps={{
              primary: {
                fontSize: '14px',
                fontWeight: 500,
              }
            }}
          />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
