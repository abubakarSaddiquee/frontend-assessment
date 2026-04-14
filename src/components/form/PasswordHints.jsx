import { Box, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';

const RULES = [
  { key: 'length',    check: (p) => p?.length >= 6,        text: 'At least 6 characters' },
  { key: 'uppercase', check: (p) => /[A-Z]/.test(p || ''), text: 'One uppercase letter' },
  { key: 'number',    check: (p) => /[0-9]/.test(p || ''), text: 'One number' },
];

export default function PasswordHints({ password }) {
  return (
    <Box
      sx={{
        p: 2, borderRadius: '16px',
        background: alpha('#6C63FF', 0.05),
        border: `1px solid ${alpha('#6C63FF', 0.12)}`,
      }}
    >
      <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ display: 'block', mb: 0.5 }}>
        Password must include:
      </Typography>

      {RULES.map((rule) => {
        const passed = rule.check(password);
        return (
          <Box key={rule.key} sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mt: 0.4 }}>
            <Box
              sx={{
                width: 14, height: 14, borderRadius: '50%',
                background: passed ? '#00C896' : '#E5E7EB',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.2s', flexShrink: 0,
              }}
            >
              {passed && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500 }}>
                  <Box component="span" sx={{ color: '#fff', fontSize: '0.55rem', fontWeight: 900, lineHeight: 1 }}>✓</Box>
                </motion.div>
              )}
            </Box>
            <Typography
              variant="caption"
              sx={{ color: passed ? '#00C896' : 'text.secondary', fontWeight: passed ? 600 : 400, transition: 'color 0.2s' }}
            >
              {rule.text}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}
