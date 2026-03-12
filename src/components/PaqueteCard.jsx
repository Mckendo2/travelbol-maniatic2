import { Box, Typography, Button, Chip } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import StarIcon from '@mui/icons-material/Star';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const BRAND_GREEN      = '#00FF00';
const BRAND_GREEN_DARK = '#00CC00';
const BRAND_BLACK      = '#0A0A0A';

/* Colores por categoría */
const categoryColor = {
  Naturaleza: '#22C55E',
  Aventura:   '#0EA5E9',
  Cultural:   '#F59E0B',
  Extremo:    '#EF4444',
};

const PaqueteCard = ({ paquete, index }) => {
  const navigate = useNavigate();

  const handleVerDetalles = () => navigate(`/paquete/${paquete.id}`);

  const handleWhatsApp = () => {
    const msg = `¡Hola MTB! 💚 Quiero añadir el paquete *"${paquete.nombre}"* a mi carrito de aventuras. ¿Podrían darme más información?`;
    window.open(`https://wa.me/59177777777?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const catColor = categoryColor[paquete.categoria] || BRAND_GREEN;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true, margin: '-40px' }}
      style={{ height: '100%' }}
    >
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '18px',
          overflow: 'hidden',
          background: '#111111',
          border: '1px solid rgba(255,255,255,0.08)',
          transition: 'all 0.35s ease',
          cursor: 'pointer',
          '&:hover': {
            border: `1px solid ${BRAND_GREEN}66`,
            boxShadow: `0 0 40px ${BRAND_GREEN}22, 0 20px 50px rgba(0,0,0,0.6)`,
            transform: 'translateY(-8px)',
          },
          '&:hover .card-img': {
            transform: 'scale(1.07)',
          },
        }}
      >
        {/* ── Imagen ── */}
        <Box sx={{ position: 'relative', overflow: 'hidden', height: '160px', flexShrink: 0 }}>
          <Box
            className="card-img"
            component="img"
            src={paquete.imagen}
            alt={paquete.nombre}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              transition: 'transform 0.5s ease',
              display: 'block',
            }}
          />
          {/* Overlay */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.65) 100%)',
            }}
          />

          {/* Badge de categoría */}
          <Chip
            label={paquete.categoria}
            size="small"
            sx={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              backgroundColor: catColor,
              color: '#fff',
              fontWeight: 700,
              fontSize: '0.68rem',
              letterSpacing: '0.5px',
              height: '22px',
            }}
          />

          {/* Badge especial */}
          {paquete.badge && (
            <Chip
              label={paquete.badge}
              size="small"
              sx={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                backgroundColor: BRAND_BLACK,
                color: BRAND_GREEN,
                border: `1px solid ${BRAND_GREEN}`,
                fontWeight: 700,
                fontSize: '0.62rem',
                letterSpacing: '0.5px',
                height: '22px',
              }}
            />
          )}

        </Box>

        {/* ── Contenido ── */}
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: '12px' }}>
          {/* Título */}
          <Typography
            sx={{
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '0.92rem',
              lineHeight: 1.25,
              mb: 0.8,
              minHeight: '2.4rem',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {paquete.nombre}
          </Typography>

          {/* Ubicación + duración */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '3px', mb: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <LocationOnIcon sx={{ fontSize: '0.85rem', color: catColor }} />
              <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.75rem' }}>
                {paquete.destino}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <AccessTimeIcon sx={{ fontSize: '0.85rem', color: BRAND_GREEN_DARK }} />
              <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.75rem' }}>
                {paquete.duracion}
              </Typography>
            </Box>
          </Box>

          {/* Descripción */}
          <Typography
            sx={{
              color: 'rgba(255,255,255,0.45)',
              fontSize: '0.72rem',
              lineHeight: 1.5,
              mb: 1.2,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              flexGrow: 1,
            }}
          >
            {paquete.descripcion}
          </Typography>

          {/* Rating */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px', mb: 1.5 }}>
            <StarIcon sx={{ fontSize: '0.8rem', color: '#FBBF24' }} />
            <Typography sx={{ color: '#FBBF24', fontWeight: 700, fontSize: '0.78rem' }}>
              {paquete.calificacion}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>
              ({paquete.resenas})
            </Typography>
          </Box>

          {/* Botones */}
          <Box sx={{ display: 'flex', gap: '8px' }}>
            <Button
              onClick={handleVerDetalles}
              sx={{
                flex: 1,
                color: '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                fontSize: '0.7rem',
                py: '6px',
                px: 1,
                minWidth: 0,
                textTransform: 'none',
                fontWeight: 600,
                transition: 'all 0.25s ease',
                '&:hover': {
                  border: `1px solid ${BRAND_GREEN}`,
                  color: BRAND_GREEN,
                  background: 'transparent',
                },
              }}
            >
              Detalles
            </Button>
            <Button
              onClick={handleWhatsApp}
              startIcon={<WhatsAppIcon sx={{ fontSize: '0.85rem !important' }} />}
              sx={{
                flex: 1.2,
                background: `linear-gradient(135deg, ${BRAND_GREEN}, ${BRAND_GREEN_DARK})`,
                color: BRAND_BLACK,
                borderRadius: '8px',
                fontSize: '0.7rem',
                py: '6px',
                px: 1,
                minWidth: 0,
                textTransform: 'none',
                fontWeight: 700,
                transition: 'all 0.25s ease',
                '&:hover': {
                  background: BRAND_GREEN,
                  boxShadow: `0 0 20px ${BRAND_GREEN}55`,
                },
              }}
            >
              Consultar
            </Button>
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
};

export default PaqueteCard;