import React from 'react';
import {
  Typography,
  Box,
  useTheme,
} from '@mui/material';
import CommonInput from './common/CommonInput';

const PaymentCardsSection = ({ creditCards }) => {
  const theme = useTheme();
  const text = theme.palette.text;

  return (
    <Box sx={{ mb: '14px' }}>
      {creditCards.map((card, index) => (
        <Box key={card.id} sx={{ display: 'flex', alignItems: 'center', gap: 2, pb: index === creditCards.length - 1 ? 0 : '14px' }}>
          <Box sx={{ width: 40, height: 32, backgroundColor: card.bgColor, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', flexShrink: 0, overflow: 'hidden' }}>
            {card.isImage ? (
              <img src={card.icon} alt="Card" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            ) : (
              card.icon
            )}
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ display: 'block', color: text.secondary, opacity: 0.87, fontSize: '14px', fontWeight:600, letterSpacing:'0.15px'}}>
              Credit card
            </Typography>
            <Typography variant="body2" sx={{ color: text.disabled ,fontSize: '12px' }}>
              {card.number}
            </Typography>
          </Box>
          <CommonInput placeholder="CVV" />
        </Box>
      ))}
    </Box>
  );
};

export default PaymentCardsSection;