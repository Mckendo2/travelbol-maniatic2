import { useState } from 'react';
import { 
  Box, Paper, Typography, TextField, Button, 
  IconButton, ClickAwayListener, Zoom, Badge, Fab
} from '@mui/material';
import { WhatsApp, Close, Send } from '@mui/icons-material';

const FloatingWhatsApp = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [showNotification, setShowNotification] = useState(true);

  const phoneNumber = "521234567890"; // Tu número con código de país

  const handleSendMessage = () => {
    const defaultMessage = "¡Hola! 👋 Me interesa información sobre los paquetes de viaje.";
    const textToSend = message.trim() || defaultMessage;
    const encodedMessage = encodeURIComponent(textToSend);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    setOpen(false);
    setMessage('');
  };

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <Box sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}>
        {/* Ventana de chat */}
        <Zoom in={open}>
          <Paper
            elevation={8}
            sx={{
              position: 'absolute',
              bottom: 80,
              right: 0,
              width: { xs: 300, sm: 350 },
              borderRadius: 3,
              overflow: 'hidden',
              boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            }}
          >
            {/* Header */}
            <Box sx={{ 
              bgcolor: '#25D366', 
              color: 'white', 
              p: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <WhatsApp />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    ViajaYA
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.9 }}>
                    En línea
                  </Typography>
                </Box>
              </Box>
              <IconButton size="small" sx={{ color: 'white' }} onClick={() => setOpen(false)}>
                <Close />
              </IconButton>
            </Box>

            {/* Mensaje de bienvenida */}
            <Box sx={{ p: 2, bgcolor: '#f5f5f5' }}>
              <Box sx={{ 
                bgcolor: 'white', 
                p: 1.5, 
                borderRadius: 2,
                maxWidth: '80%',
                boxShadow: 1
              }}>
                <Typography variant="body2">
                  ¡Hola! 👋 Soy tu asesor de viajes. ¿En qué puedo ayudarte?
                </Typography>
              </Box>
            </Box>

            {/* Input area */}
            <Box sx={{ p: 2, bgcolor: 'white', borderTop: '1px solid #e0e0e0' }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Escribe tu mensaje..."
                size="small"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                multiline
                maxRows={3}
                sx={{ mb: 1 }}
              />
              <Button
                fullWidth
                variant="contained"
                endIcon={<Send />}
                onClick={handleSendMessage}
                sx={{ 
                  bgcolor: '#25D366',
                  '&:hover': { bgcolor: '#128C7E' }
                }}
              >
                Enviar mensaje
              </Button>
            </Box>
          </Paper>
        </Zoom>

        {/* Botón flotante */}
        <Badge
          color="error"
          variant="dot"
          invisible={!showNotification}
          sx={{
            '& .MuiBadge-badge': {
              backgroundColor: '#4caf50',
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%': { transform: 'scale(0.8)', opacity: 0.5 },
                '50%': { transform: 'scale(1.2)', opacity: 1 },
                '100%': { transform: 'scale(0.8)', opacity: 0.5 }
              }
            }
          }}
        >
          <Fab
            color="secondary"
            onClick={() => {
              setOpen(!open);
              setShowNotification(false);
            }}
            sx={{
              bgcolor: '#25D366',
              width: { xs: 56, md: 64 },
              height: { xs: 56, md: 64 },
              '&:hover': { 
                bgcolor: '#128C7E',
                transform: 'scale(1.1)'
              },
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(37, 211, 102, 0.3)',
            }}
          >
            <WhatsApp sx={{ fontSize: { xs: 28, md: 32 } }} />
          </Fab>
        </Badge>
      </Box>
    </ClickAwayListener>
  );
};

export default FloatingWhatsApp;