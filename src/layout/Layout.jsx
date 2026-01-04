import React, { useState } from 'react';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import Footer from '../components/common/Footer';
import useResponsive from '../hooks/useResponsive';

const Layout = () => {
  const { isMobile } = useResponsive();
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', width: '100%' }}>
      {/* Sidebar - Fixed Width, Full Height */}
      <Box sx={{ flexShrink: 0 }}>
        <Sidebar 
          open={sidebarOpen} 
          onClose={() => isMobile && setSidebarOpen(false)}
          onToggle={handleToggleSidebar}
        />
      </Box>

      {/* Right Side: Header + Content + Footer */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <Box sx={{ flexShrink: 0 }}>
          <Header onMenuClick={handleToggleSidebar} />
        </Box>

        {/* Page Content - Scrollable */}
        <Box
          sx={{
            flex: 1,
            backgroundColor: '#f9f9f9',
            overflowY: 'auto',
            p: '22px',
            display: 'flex',
            pt: 0,
            flexDirection: 'column',
          }}
        >
          <Outlet />
        </Box>

        {/* Footer - Aligned with Header */}
        <Box sx={{ flexShrink: 0 }}>
          <Footer />
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;
