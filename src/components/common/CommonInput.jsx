import React from 'react';
import { TextField, useTheme } from '@mui/material';

const CommonInput = ({ value, onChange, placeholder = 'Text', width = 80 }) => {
  const theme = useTheme();
  const border = theme.palette.border;
  const primary = theme.palette.primary;
  const text = theme.palette.text;

  return (
    <TextField
      placeholder={placeholder}
      variant="outlined"
      size="small"
      value={value}
      onChange={onChange}
      className="flex-shrink-0"
      sx={{
        width,
        '& .MuiOutlinedInput-root': {
          fontSize: '16px',
          '& fieldset': {
            borderColor: border.light,
          },
          '&:hover fieldset': {
            borderColor: border.light,
          },
          '&.Mui-focused fieldset': {
            borderColor: primary.main,
          },
        },
        '& .MuiOutlinedInput-input': {
          color: text.disabled,
        },
      }}
    />
  );
};

export default CommonInput;
