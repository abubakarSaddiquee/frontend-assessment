import { Paper, Box, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';

export default function StatCard({ icon, label, value, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: '18px',
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.14)',
          boxShadow: '0 18px 50px rgba(15, 23, 42, 0.08)',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          backdropFilter: 'blur(16px)',
        }}
      >
        <Box
          sx={{
            width: 46, height: 46, borderRadius: '16px',
            background: alpha(color, 0.22),
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
        <Box>
          <Typography variant="h5" fontWeight={800} sx={{ color: '#f8fafc', lineHeight: 1.05 }}>
            {value}
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(226,232,240,0.75)', fontWeight: 500 }}>
            {label}
          </Typography>
        </Box>
      </Paper>
    </motion.div>
  );
}
