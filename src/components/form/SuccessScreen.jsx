import { Box, Typography, Paper, Button, Divider } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { CheckCircle as CheckCircleIcon } from '@mui/icons-material';
import { motion } from 'framer-motion';

const SUMMARY_FIELDS = [
  { label: 'Full Name', key: 'fullName' },
  { label: 'Email',     key: 'email' },
  { label: 'Phone',     key: 'phone' },
];

export default function SuccessScreen({ data, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <Box sx={{ textAlign: 'center', py: 5, px: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>

        {/* Check Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <Box
            sx={{
              width: 90, height: 90, borderRadius: '50%',
              background: 'linear-gradient(135deg, #00C896 0%, #22C55E 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(0,200,150,0.4)', mb: 1,
            }}
          >
            <CheckCircleIcon sx={{ color: '#fff', fontSize: 48 }} />
          </Box>
        </motion.div>

        {/* Title */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Typography variant="h4" fontWeight={800} gutterBottom>
            Submitted Successfully! 🎉
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 360 }}>
            Your information has been received. Here&apos;s a summary:
          </Typography>
        </motion.div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          style={{ width: '100%', maxWidth: 400 }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 3, borderRadius: '16px', textAlign: 'left', mt: 1,
              background: alpha('#6C63FF', 0.05),
              border: `1px solid ${alpha('#6C63FF', 0.15)}`,
            }}
          >
            {SUMMARY_FIELDS.map((field, i) => (
              <Box key={field.key} sx={{ mb: i < SUMMARY_FIELDS.length - 1 ? 2 : 0 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: 0.8 }}>
                  {field.label}
                </Typography>
                <Typography variant="body1" fontWeight={600} color="text.primary">
                  {data[field.key]}
                </Typography>
                {i < SUMMARY_FIELDS.length - 1 && <Divider sx={{ mt: 1.5 }} />}
              </Box>
            ))}
          </Paper>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          <Button variant="contained" onClick={onReset} sx={{ mt: 1, px: 4 }}>
            Submit Another
          </Button>
        </motion.div>
      </Box>
    </motion.div>
  );
}
