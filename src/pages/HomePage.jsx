import React from 'react';
import { Grid, Box, Typography } from '@mui/material';
import TransactionCard from '../containers/TransactionCard';
import UpgradeCard from '../containers/UpgradeCard';
import useResponsive from '../hooks/useResponsive';

const HomePage = () => {
  const { isMobile, isTablet } = useResponsive();

  return (
    <Box sx={{ width: '100%' }}>
      {/* Main Grid Layout */}
      <Grid container spacing={isMobile ? 1.5 : 3}>
        {/* Top Row - Transactions and Upgrade Plan */}
        <Grid item xs={12} sm={12} md={4}>
          <TransactionCard />
        </Grid>
        <Grid item xs={12} sm={12} md={4}>
          <UpgradeCard />
        </Grid>
        
      </Grid>
    </Box>
  );
};

export default HomePage;
