import { createTheme, alpha } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#6C63FF',
      light: '#9D97FF',
      dark: '#3D35CC',
      contrastText: '#fff',
    },
    secondary: {
      main: '#FF6584',
      light: '#FF94A8',
      dark: '#CC3356',
      contrastText: '#fff',
    },
    success: {
      main: '#00C896',
    },
    background: {
      default: '#F0F2FF',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A1A2E',
      secondary: '#5A5A8A',
    },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, letterSpacing: '-0.01em' },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  shape: {
    borderRadius: 16,
  },
  shadows: [
    'none',
    '0 2px 8px rgba(108,99,255,0.08)',
    '0 4px 16px rgba(108,99,255,0.12)',
    '0 6px 24px rgba(108,99,255,0.16)',
    '0 8px 32px rgba(108,99,255,0.20)',
    '0 10px 40px rgba(108,99,255,0.24)',
    ...Array(19).fill('none'),
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          padding: '10px 24px',
          fontSize: '0.9rem',
          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 24px rgba(108,99,255,0.35)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #6C63FF 0%, #8B5CF6 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #5753CC 0%, #7348CC 100%)',
          },
        },
        outlinedPrimary: {
          borderColor: '#6C63FF',
          borderWidth: '2px',
          '&:hover': {
            borderWidth: '2px',
            background: alpha('#6C63FF', 0.06),
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          boxShadow: '0 4px 24px rgba(108,99,255,0.10)',
          border: '1px solid rgba(108,99,255,0.08)',
          transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0 12px 40px rgba(108,99,255,0.22)',
            transform: 'translateY(-6px)',
            border: '1px solid rgba(108,99,255,0.20)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '16px',
            background: '#fff',
            transition: 'box-shadow 0.2s',
            '&.Mui-focused': {
              boxShadow: '0 0 0 3px rgba(108,99,255,0.18)',
            },
            '& fieldset': {
              borderColor: 'rgba(108,99,255,0.25)',
            },
            '&:hover fieldset': {
              borderColor: '#6C63FF',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#6C63FF',
            },
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#6C63FF',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          fontWeight: 600,
          fontSize: '0.73rem',
        },
      },
    },
    MuiPagination: {
      styleOverrides: {
        root: {
          '& .MuiPaginationItem-root': {
            borderRadius: '16px',
            fontWeight: 600,
          },
          '& .Mui-selected': {
            background: 'linear-gradient(135deg, #6C63FF 0%, #8B5CF6 100%) !important',
            color: '#fff',
          },
        },
      },
    },
  },
});

export default theme;
