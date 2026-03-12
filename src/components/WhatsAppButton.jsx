import { Fab, Tooltip, Badge } from '@mui/material';
import { WhatsApp } from '@mui/icons-material';
import { useState } from 'react';

const WhatsAppButton = ({ phoneNumber = "521234567890", message = "¡Hola! 👋 Quiero información sobre viajes" }) => {
  const [hover, setHover] = useState(false);

  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <Tooltip title="Chatea con nosotros" placement="left">
      <Fab
        color="secondary"
        aria-label="whatsapp"
        onClick={handleClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          backgroundColor: '#25D366',
          color: 'white',
          width: { xs: 56, md: 64 },
          height: { xs: 56, md: 64 },
          '&:hover': {
            backgroundColor: '#128C7E',
            transform: 'scale(1.1)',
          },
          transition: 'all 0.3s ease',
          zIndex: 1000,
          boxShadow: hover ? '0 8px 16px rgba(37, 211, 102, 0.4)' : '0 4px 8px rgba(0,0,0,0.2)',
        }}
      >
        <Badge
          badgeContent="1"
          color="error"
          variant="dot"
          sx={{
            '& .MuiBadge-badge': {
              backgroundColor: '#4caf50',
              '&::after': {
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                animation: 'ripple 1.2s infinite ease-in-out',
                border: '1px solid currentColor',
                content: '""',
              },
            },
            '@keyframes ripple': {
              '0%': {
                transform: 'scale(0.8)',
                opacity: 1,
              },
              '100%': {
                transform: 'scale(2.4)',
                opacity: 0,
              },
            },
          }}
        >
          <WhatsApp sx={{ fontSize: { xs: 28, md: 32 } }} />
        </Badge>
      </Fab>
    </Tooltip>
  );
};

export default WhatsAppButton;