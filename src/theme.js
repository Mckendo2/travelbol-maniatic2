import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#00ff00', // Verde representativo de la empresa
      light: '#66ff66',
      dark: '#00cc00',
      contrastText: '#000000',
    },
    secondary: {
      main: '#000000', // Negro representativo de la empresa
      light: '#333333',
      dark: '#000000',
      contrastText: '#ffffff',
    },
    success: {
      main: '#22C55E', // Verde naturaleza (mantener para compatibilidad)
    },
    background: {
      default: '#ffffff', // Blanco para fondo
      paper: '#f9f9f9', // Gris muy claro
    },
    text: {
      primary: '#000000', // Negro para texto principal
      secondary: '#333333', // Gris oscuro para texto secundario
    },
    footer: {
      main: '#000000', // Negro para footer
    },
  },
  typography: {
    fontFamily: '"Inter", "Open Sans", sans-serif',
    h1: {
      fontFamily: '"Poppins", "Montserrat", sans-serif',
      fontSize: '48px',
      fontWeight: 600,
      '@media (max-width:600px)': {
        fontSize: '40px',
      },
    },
    h2: {
      fontFamily: '"Poppins", "Montserrat", sans-serif',
      fontSize: '32px',
      fontWeight: 600,
      '@media (max-width:600px)': {
        fontSize: '28px',
      },
    },
    h3: {
      fontFamily: '"Poppins", "Montserrat", sans-serif',
      fontSize: '28px',
      fontWeight: 500,
    },
    body1: {
      fontSize: '16px',
      '@media (max-width:600px)': {
        fontSize: '14px',
      },
    },
    body2: {
      fontSize: '14px',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'scale(1.05)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
          },
        },
      },
    },
  },
});

export default theme;