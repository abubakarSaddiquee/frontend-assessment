import { Box, Typography } from '@mui/material';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        textAlign: 'center',
        py: 3,
        borderTop: '1px solid rgba(108,99,255,0.1)',
        mt: 4,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        &copy; {currentYear}{' '}
        <Box component="span" sx={{ color: 'primary.main', fontWeight: 700 }}>
          ShopVerse
        </Box>
        . All rights reserved.
      </Typography>
    </Box>
  );
}
