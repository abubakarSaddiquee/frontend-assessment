import { Box, Typography } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

export default function FormField({ label, icon, error, helperText, required, children }) {
  return (
    <Box>
      <Typography
        variant="body2"
        fontWeight={600}
        sx={{ mb: 0.8, color: 'text.primary', display: 'flex', alignItems: 'center', gap: 0.5 }}
      >
        {icon}
        {label}
        {required && (
          <Box component="span" sx={{ color: 'secondary.main', ml: 0.3 }}>*</Box>
        )}
      </Typography>

      {children}

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Typography
              variant="caption"
              sx={{ color: '#EF4444', mt: 0.5, display: 'flex', alignItems: 'center', gap: 0.4, fontWeight: 500 }}
            >
              ⚠ {helperText}
            </Typography>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}
