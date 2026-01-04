import React from 'react';
import {
  Typography,
  Box,
  ListItem,
  useTheme,
} from '@mui/material';

const ListItemRow = ({ icon, title, subtitle, rightContent }) => {
  const theme = useTheme();
  const text = theme.palette.text;

  return (
    <ListItem
      sx={{
        py: 0,
        px: 0,
        height: '42px',
        mb: '28px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          flex: 1
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {typeof icon === 'string' ? (
            <img src={icon} alt={title} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
          ) : (
            icon
          )}
        </Box>
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600, color: text.secondary, lineHeight: '20px', letterSpacing: '0.15px' }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="caption" sx={{ color: text.disabled, fontSize: '12px', lineHeight: '20px', letterSpacing: '0.4px' }}>
              {subtitle}
            </Typography>
          )}
        </Box>
      </Box>
      {rightContent && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          {rightContent}
        </Box>
      )}
    </ListItem>
  );
};

export default ListItemRow;
