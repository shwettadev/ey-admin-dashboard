import React, { useState } from 'react';
import {
  InputBase,
  Box,
  IconButton,
  useTheme,
} from '@mui/material';
import {
  Search as SearchIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import useResponsive from '../../hooks/useResponsive';

const SearchBar = () => {
  const { isMobile, isTablet } = useResponsive();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const theme = useTheme();
  const text = theme.palette.text;
  const action = theme.palette.action;

  const handleSearchClick = () => {
    setSearchOpen(true);
  };

  const handleSearchClose = () => {
    setSearchOpen(false);
    setSearchValue('');
  };

  return (
    <Box
      className="flex items-center gap-1 flex-1"
    >
      {!searchOpen ? (
        <IconButton
          size="small"
          onClick={handleSearchClick}
          sx={{
            color: text.disabled,
            transition: 'all 0.3s ease',
            padding: 0
          }}
        >
          <SearchIcon />
        </IconButton>
      ) : (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: action.hover,
            borderRadius: '8px',
            px: 2,
            py: 1,
            width: isMobile ? '160px' : isTablet ? '250px' : '300px',
            gap: 1,
            animation: 'slideIn 0.3s ease',
            '@keyframes slideIn': {
              from: {
                width: '0px',
                opacity: 0,
              },
              to: {
                width: isMobile ? '160px' : isTablet ? '250px' : '300px',
                opacity: 1,
              },
            },
          }}
        >
          <SearchIcon sx={{ color: text.disabled, fontSize: '20px' }} />
          <InputBase
            autoFocus
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            sx={{
              flex: 1,
              fontSize: '14px',
              color: text.primary,
              '& .MuiInputBase-input::placeholder': {
                opacity: 0.7,
                color: text.disabled,
              },
              '& .MuiInputBase-input': {
                padding: '0px',
              },
            }}
          />
          <IconButton
            size="small"
            onClick={handleSearchClose}
            sx={{
              color: text.disabled,
              padding: '4px',
            }}
          >
            <CloseIcon sx={{ fontSize: '18px' }} />
          </IconButton>
        </Box>
      )}
    </Box>
  );
};

export default SearchBar;
