import { useMediaQuery, useTheme } from '@mui/material';

/**
 * Custom hook for responsive design
 * Returns boolean flags for different screen sizes
 */
export const useResponsive = () => {
  const theme = useTheme();

  // Mobile: xs (0px - 599px)
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Tablet: sm (600px - 959px)
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  // Desktop: md and above (960px+)
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  // Large screens: lg and above (1280px+)
  const isLarge = useMediaQuery(theme.breakpoints.up('lg'));

  // Small screens: up to sm
  const isSmallUp = useMediaQuery(theme.breakpoints.up('xs'));

  // Tablet and up: sm and above
  const isTabletUp = useMediaQuery(theme.breakpoints.up('sm'));

  return {
    isMobile,      // True on mobile only
    isTablet,      // True on tablet only
    isDesktop,     // True on desktop and above
    isLarge,       // True on large screens and above
    isSmallUp,     // True on all screens
    isTabletUp,    // True on tablet and above
    // Convenience flags
    isMobileOrTablet: isMobile || isTablet,
    isTabletOrLarger: isTablet || isDesktop || isLarge,
  };
};

export default useResponsive;
