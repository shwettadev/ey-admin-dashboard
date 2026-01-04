import React from 'react';
import { Button, useTheme } from '@mui/material';

const CommonButton = ({
  children,
  variant = 'contained',
  fullWidth = false,
  isPrimary = true,
  onClick,
  disabled = false,
  sx = {},
  ...props
}) => {
  const theme = useTheme();
  const primary = theme.palette.primary;
  const action = theme.palette.action;
  const button = theme.palette.button;
  const text = theme.palette.text;
  
  const getButtonStyles = () => {
    if (isPrimary) {
      return {
        backgroundColor: primary.main,
        color: 'white',
        fontWeight: 'bold',
        py: 1.2,
        textTransform: 'uppercase',
        fontSize: '14px',
        letterSpacing: '0.5px',
        '&:hover': {
          backgroundColor: primary.dark,
        },
        '&:disabled': {
          backgroundColor: action.disabled,
          color: text.disabled,
        },
      };
    } else {
      return {
        backgroundColor: button.secondary,
        color: primary.main,
        fontWeight: 'bold',
        py: 1.2,
        textTransform: 'uppercase',
        fontSize: '14px',
        letterSpacing: '0.5px',
        border: `1px solid ${primary.main}`,
        '&:hover': {
          backgroundColor: action.hover,
          borderColor: primary.dark,
        },
        '&:disabled': {
          backgroundColor: action.hover,
          color: text.disabled,
          borderColor: action.disabled,
        },
      };
    }
  };

  return (
    <Button
      variant={variant}
      fullWidth={fullWidth}
      disabled={disabled}
      onClick={onClick}
      sx={{
        ...getButtonStyles(),
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default CommonButton;
