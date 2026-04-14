import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

export default function PasswordStrengthMeter({ score, label, color }) {
  return (
    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
      <Box sx={{ mt: 1.5 }}>
        <Box sx={{ display: 'flex', gap: 0.5, mb: 0.5 }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Box
              key={i}
              sx={{
                flex: 1, height: 4, borderRadius: 4,
                background: score >= i ? color : '#E5E7EB',
                transition: 'background 0.3s',
              }}
            />
          ))}
        </Box>
        {label && (
          <Typography variant="caption" sx={{ color, fontWeight: 600 }}>
            {label}
          </Typography>
        )}
      </Box>
    </motion.div>
  );
}
