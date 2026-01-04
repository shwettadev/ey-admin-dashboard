import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#7C3AED',
      light: '#9D5BD2',
      dark: '#6D28D9',
    },
    secondary: {
      main: '#E0CFFE',
      light: '#F3F4F6',
    },
    background: {
      default: '#f9f9f9',
      paper: '#ffffff',
    },
    text: {
      primary: '#1F2937',
      secondary: '#3A3541',
      disabled: '#8A8D93',
      light: '#6B7280',
    },
    border: {
      light: '#D1D5DB',
      lighter: '#E5E7EB',
    },
    input: {
      text: '#EEEEEE',
      bg: '#F3F4F6',
    },
    action: {
      hover: '#f5f5f5',
      disabled: '#cccccc',
      disabledText: '#999999',
    },
    button: {
      secondary: '#ffffff',
    },
    disabled: {
      background: '#e8dff5',
    },
  },
  typography: {
    fontFamily: "'Inter', system-ui, Avenir, Helvetica, Arial, sans-serif",
    h6: {
      fontSize: '16px',
      fontWeight: 600,
    },
    planTitle: {
      fontSize: '14px',
      fontWeight: 600,
    },
    planSubtitle: {
      fontSize: '12px',
      fontWeight: 400,
    },
    priceSymbol: {
      fontSize: '14px',
      fontWeight: 400,
    },
    priceAmount: {
      fontSize: '24px',
      fontWeight: 600,
    },
    pricePeriod: {
      fontSize: '14px',
      fontWeight: 400,
    },
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '& fieldset': {
            borderColor: '#D1D5DB',
          },
          '&:hover fieldset': {
            borderColor: '#D1D5DB',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#7C3AED',
          },
        },
      },
    },
  },
});

export default theme;
