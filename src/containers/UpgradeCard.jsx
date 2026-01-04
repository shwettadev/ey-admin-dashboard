import React, { useState } from 'react';
import {
  CardContent,
  Typography,
  Box,
  useTheme,
} from '@mui/material';

import { images } from '../assets/index';
import CommonCard from '../components/common/CommonCard';
import PaymentCardsSection from '../components/PaymentCardsSection';
import CommonButton from '../components/common/CommonButton';
import CommonInput from '../components/common/CommonInput';
import { CREDIT_CARDS } from '../constants/creditCards';
import useResponsive from '../hooks/useResponsive';

const UpgradeCard = () => {
  const [email, setEmail] = useState('');
  const theme = useTheme();
  const text = theme.palette.text;
  const secondary = theme.palette.secondary;
  const primary = theme.palette.primary;
  const { isMobile } = useResponsive();
  const creditCards = CREDIT_CARDS;

  return (
    <CommonCard title="Upgrade Your Plan">
      <CardContent sx={{ p: 2, pb: 2 }}>
        <Typography variant="body2" sx={{ mb: '14px', lineHeight: 1.6, color: text.disabled, fontSize: '12px' }}>
          Please make the payment to start enjoying all the features of our premium paln as sooon as possible.
        </Typography>

        {/* Plan Card */}
        <Box sx={{ mb: '14px' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: secondary.main, padding: isMobile ? '5px' : '10px', borderRadius: '6px' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ width: 48, height: 48, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <img src={images?.Platinum} alt="Platinum" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ color: text.primary }}>
                  Platinum
                </Typography>
                <Typography variant="caption" sx={{ color: primary.main }}>
                  Upgrade Plan
                </Typography> 
              </Box>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
              <Typography variant="priceSymbol" sx={{ color: text.primary, alignSelf: 'flex-start' }}>
                $
              </Typography>
              <Typography variant="priceAmount" sx={{ color: text.primary }}>
                5,250
              </Typography>
              <Typography variant="pricePeriod" sx={{ color: text.primary }}>
                /Year
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Payment Details Title */}
        <Typography variant="subtitle2" sx={{ display: 'block', mb: '14px', fontWeight: 600, color: text.secondary, fontSize: '14px', letterSpacing: '0.15px' }}>
          Payment details
        </Typography>

        {/* Payment Cards Section */}
        <PaymentCardsSection creditCards={creditCards} />

        {/* Add Payment Method Link */}
        <Typography
          sx={{
            color: primary.main,
            cursor: 'pointer',
            fontSize: '0.875rem',
            mb: '14px',
            '&:hover': {
              textDecoration: 'underline',
            },
          }}
        >
          Add Payment Method
        </Typography>

        {/* Email Input */}
        <Box sx={{ mb: '14px' }}>
          <CommonInput 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            width="100%"
          />
        </Box>

        {/* Connect Now Button */}
        <CommonButton
          fullWidth
          isPrimary
        >
          CONNECT NOW
        </CommonButton>
      </CardContent>
    </CommonCard>
  );
};

export default UpgradeCard;