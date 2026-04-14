'use client';
import {
  Container, Box, Typography, TextField, Button,
  InputAdornment, IconButton, LinearProgress, Paper,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  PersonOutlined as PersonOutlineIcon,
  EmailOutlined as EmailOutlinedIcon,
  PhoneOutlined as PhoneOutlinedIcon,
  LockOutlined as LockOutlinedIcon,
  Visibility as VisibilityOutlinedIcon,
  VisibilityOff as VisibilityOffOutlinedIcon,
  ArrowBack as ArrowBackIcon,
  AssignmentInd as AssignmentIndIcon,
} from '@mui/icons-material';
import { Controller } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';

import FormField from '@/components/form/FormField';
import SuccessScreen from '@/components/form/SuccessScreen';
import PasswordStrengthMeter from '@/components/form/PasswordStrengthMeter';
import PasswordHints from '@/components/form/PasswordHints';
import { useFormPage } from './useFormPage';

export default function FormPage() {
 
  const {
    control, handleSubmit, errors,
    showPassword, togglePassword, passwordValue, strength,
    submitted, submittedData, isSubmitting,
    onSubmit, handleReset, router,
  } = useFormPage();

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #F0F2FF 0%, #FDF4FF 100%)', display: 'flex', alignItems: 'flex-start', py: { xs: 4, md: 6 } }}>
      <Container maxWidth="sm">

        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => router.push('/products')}
            sx={{ mb: 3, color: 'text.secondary', fontWeight: 600, '&:hover': { background: alpha('#6C63FF', 0.06), color: 'primary.main', transform: 'none', boxShadow: 'none' } }}
          >
            Back to Products
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}>
          <Paper elevation={0} sx={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(108,99,255,0.15)', border: '1px solid rgba(108,99,255,0.1)' }}>

            {/* ── Header ── */}
            <Box sx={{ background: 'linear-gradient(135deg, #6C63FF 0%, #8B5CF6 50%, #A78BFA 100%)', p: { xs: 3, sm: 4 }, position: 'relative', overflow: 'hidden' }}>
              <Box sx={{ position: 'absolute', width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', top: -60, right: -40 }} />
              <Box sx={{ position: 'absolute', width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', bottom: -30, left: '30%' }} />

              <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ width: 52, height: 52, borderRadius: '16px', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)' }}>
                  <AssignmentIndIcon sx={{ color: '#fff', fontSize: 28 }} />
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.75)', fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', fontSize: '0.7rem' }}>
                    Task 2 · User Registration
                  </Typography>
                  <Typography variant="h5" fontWeight={800} sx={{ color: '#fff', lineHeight: 1.2 }}>
                    Create Your Account
                  </Typography>
                </Box>
              </Box>

              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', mt: 1.5, position: 'relative' }}>
                Fill in your details below. All fields are required.
              </Typography>

              {isSubmitting && (
                <LinearProgress sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, background: 'rgba(255,255,255,0.2)', '& .MuiLinearProgress-bar': { background: '#FDE68A' } }} />
              )}
            </Box>

            {/* ── Body ── */}
            <Box sx={{ p: { xs: 3, sm: 4 } }}>
              <AnimatePresence mode="wait">
                {submitted ? (
                  <SuccessScreen key="success" data={submittedData} onReset={handleReset} />
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>

                      {/* Full Name */}
                      <FormField label="Full Name" required icon={<PersonOutlineIcon sx={{ fontSize: 16, color: 'primary.main' }} />} error={!!errors.fullName} helperText={errors.fullName?.message}>
                        <Controller name="fullName" control={control} render={({ field }) => (
                          <TextField {...field} placeholder="e.g. John Doe" fullWidth size="small" error={!!errors.fullName}
                            slotProps={{ input: { startAdornment: <InputAdornment position="start"><PersonOutlineIcon sx={{ fontSize: 18, color: errors.fullName ? '#EF4444' : 'text.secondary' }} /></InputAdornment> } }}
                          />
                        )} />
                      </FormField>

                      {/* Email */}
                      <FormField label="Email Address" required icon={<EmailOutlinedIcon sx={{ fontSize: 16, color: 'primary.main' }} />} error={!!errors.email} helperText={errors.email?.message}>
                        <Controller name="email" control={control} render={({ field }) => (
                          <TextField {...field} placeholder="e.g. john@example.com" type="email" fullWidth size="small" error={!!errors.email}
                            slotProps={{ input: { startAdornment: <InputAdornment position="start"><EmailOutlinedIcon sx={{ fontSize: 18, color: errors.email ? '#EF4444' : 'text.secondary' }} /></InputAdornment> } }}
                          />
                        )} />
                      </FormField>

                      {/* Phone */}
                      <FormField label="Phone Number" required icon={<PhoneOutlinedIcon sx={{ fontSize: 16, color: 'primary.main' }} />} error={!!errors.phone} helperText={errors.phone?.message}>
                        <Controller name="phone" control={control} render={({ field }) => (
                          <TextField {...field} placeholder="e.g. +12025551234" type="tel" fullWidth size="small" error={!!errors.phone}
                            slotProps={{ input: { startAdornment: <InputAdornment position="start"><PhoneOutlinedIcon sx={{ fontSize: 18, color: errors.phone ? '#EF4444' : 'text.secondary' }} /></InputAdornment> } }}
                          />
                        )} />
                      </FormField>

                      {/* Password */}
                      <FormField label="Password" required icon={<LockOutlinedIcon sx={{ fontSize: 16, color: 'primary.main' }} />} error={!!errors.password} helperText={errors.password?.message}>
                        <Controller name="password" control={control} render={({ field }) => (
                          <TextField
                            {...field} placeholder="Min. 6 characters"
                            type={showPassword ? 'text' : 'password'}
                            fullWidth size="small" error={!!errors.password}
                            slotProps={{
                              input: {
                                startAdornment: <InputAdornment position="start"><LockOutlinedIcon sx={{ fontSize: 18, color: errors.password ? '#EF4444' : 'text.secondary' }} /></InputAdornment>,
                                endAdornment: (
                                  <InputAdornment position="end">
                                    <IconButton onClick={togglePassword} edge="end" size="small" tabIndex={-1}>
                                      {showPassword ? <VisibilityOffOutlinedIcon sx={{ fontSize: 18 }} /> : <VisibilityOutlinedIcon sx={{ fontSize: 18 }} />}
                                    </IconButton>
                                  </InputAdornment>
                                ),
                              },
                            }}
                          />
                        )} />
                        {passwordValue && <PasswordStrengthMeter {...strength} />}
                      </FormField>

                      <PasswordHints password={passwordValue} />

                      {/* Submit */}
                      <motion.div whileTap={{ scale: 0.97 }}>
                        <Button
                          type="submit" variant="contained" fullWidth size="large" disabled={isSubmitting}
                          sx={{ py: 1.6, fontSize: '1rem', borderRadius: '16px', background: isSubmitting ? undefined : 'linear-gradient(135deg, #6C63FF 0%, #8B5CF6 100%)', boxShadow: '0 8px 24px rgba(108,99,255,0.35)', '&:hover': { boxShadow: '0 12px 32px rgba(108,99,255,0.45)' } }}
                        >
                          {isSubmitting ? 'Submitting...' : 'Create Account'}
                        </Button>
                      </motion.div>

                      <Typography variant="caption" color="text.secondary" textAlign="center">
                        All fields marked with{' '}
                        <Box component="span" sx={{ color: 'secondary.main', fontWeight: 700 }}>*</Box>
                        {' '}are required
                      </Typography>
                    </Box>
                  </motion.div>
                )}
              </AnimatePresence>
            </Box>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}
