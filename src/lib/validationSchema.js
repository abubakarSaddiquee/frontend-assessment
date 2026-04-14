import * as yup from 'yup';

export const registrationSchema = yup.object({
  fullName: yup
    .string()
    .required('Full name is required')
    .trim()
    .min(3, 'Full name must be at least 3 characters')
    .max(50, 'Full name must not exceed 50 characters'),

  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required'),

  phone: yup
    .string()
    .required('Phone number is required')
    .matches(/^\+?[1-9]\d{7,14}$/, 'Enter a valid phone number (e.g. +12345678901)'),

  password: yup
    .string().required('Password is required')
    .min(6, 'Password must be at least 6 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[0-9]/, 'Password must contain at least one number'),
    
});
