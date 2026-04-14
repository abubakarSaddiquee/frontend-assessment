'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { usePasswordStrength } from '@/hooks/usePasswordStrength';
import { registrationSchema } from '@/lib/validationSchema';
import { useRouter } from 'next/navigation';

const DEFAULT_VALUES = { fullName: '', email: '', phone: '', password: '' };

export function useFormPage() {
  const [showPassword, setShowPassword]   = useState(false);
  const [submitted,    setSubmitted]      = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitting,  setIsSubmitting]  = useState(false);

   const router = useRouter();

  const { control, handleSubmit, watch, reset, formState: { errors } } = useForm({
    resolver: yupResolver(registrationSchema),
    mode: 'onChange',
    defaultValues: DEFAULT_VALUES,
  });

  const passwordValue = watch('password');
  const strength      = usePasswordStrength(passwordValue);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200)); // simulate API call
    setSubmittedData(data);
    setSubmitted(true);
    setIsSubmitting(false);
  };

  const handleReset    = () => { reset(); setSubmitted(false); setSubmittedData(null); };
  const togglePassword = () => setShowPassword((prev) => !prev);

  return {
    // form
    control, handleSubmit, errors,
    // password
    showPassword, togglePassword, passwordValue, strength,
    // submission
    submitted, submittedData, isSubmitting,
    // handlers
    onSubmit, handleReset,
    router,
  };
}
