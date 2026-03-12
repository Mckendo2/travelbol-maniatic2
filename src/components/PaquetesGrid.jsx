import { useState } from 'react';
import { Container, Typography, Grid, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PaqueteCard from './PaqueteCard';
import { paquetes, categorias } from '../data/paquetes';
import { motion, AnimatePresence } from 'framer-motion';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';

const BRAND_GREEN      = '#00FF00';
const BRAND_GREEN_DARK = '#00CC00';
const BRAND_BLACK      = '#0A0A0A';

const PaquetesGrid = () => {
  const navigate = useNavigate();
  const [categoriaActiva, setCategoriaActiva] = useState('Todos');

  const paquetesFiltrados = categoriaActiva === 'Todos'
    ? paquetes.slice(0, 8)          // inicio: mostrar 8 destacados
    : paquetes.filter(p => p.categoria === categoriaActiva);

  return (
    <Box
      sx={{
        py: { xs: 7, md: 9 },
        backgroundColor: '#0F0F0F',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Grid decorativa de fondo */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0,255,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          pointerEvents: 'none',
        }}
      />

      {/* Línea superior */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '3px',
          background: `linear-gradient(90deg, transparent, ${BRAND_GREEN}, transparent)`,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>

        {/* ── Encabezado ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Typography
              variant="overline"
              sx={{
                color: BRAND_GREEN_DARK,
                fontWeight: 700,
                letterSpacing: 3,
                mb: 1,
                display: 'block',
                fontSize: '0.75rem',
              }}
            >
              BOLIVIA & MÁS
            </Typography>

            <Typography
              variant="h2"
              sx={{
                color: '#FFFFFF',
                mb: 1.5,
                fontSize: { xs: '1.9rem', md: '2.5rem' },
                fontWeight: 700,
              }}
            >
              Nuestros{' '}
              <span style={{ color: BRAND_GREEN_DARK, textShadow: `0 0 24px ${BRAND_GREEN}55` }}>
                Paquetes
              </span>
            </Typography>

            <Typography
              sx={{
                color: 'rgba(255,255,255,0.45)',
                maxWidth: '600px',
                mx: 'auto',
                fontSize: { xs: '0.9rem', md: '1rem' },
                lineHeight: 1.7,
              }}
            >
              Aventura, cultura y naturaleza en los destinos más increíbles de Bolivia y Sudamérica.
            </Typography>
          </Box>
        </motion.div>

        {/* ── Filtros de categoría ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          viewport={{ once: true }}
        >
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '10px',
              mb: 5,
            }}
          >
            {categorias.map((cat) => {
              const activo = cat === categoriaActiva;
              return (
                <Button
                  key={cat}
                  onClick={() => setCategoriaActiva(cat)}
                  sx={{
                    px: '20px',
                    py: '6px',
                    borderRadius: '30px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    transition: 'all 0.25s ease',
                    background: activo
                      ? `linear-gradient(135deg, ${BRAND_GREEN}, ${BRAND_GREEN_DARK})`
                      : 'rgba(255,255,255,0.06)',
                    color: activo ? BRAND_BLACK : 'rgba(255,255,255,0.6)',
                    border: activo
                      ? 'none'
                      : '1px solid rgba(255,255,255,0.12)',
                    boxShadow: activo ? `0 0 20px ${BRAND_GREEN}44` : 'none',
                    '&:hover': {
                      background: activo
                        ? `linear-gradient(135deg, ${BRAND_GREEN}, ${BRAND_GREEN_DARK})`
                        : 'rgba(255,255,255,0.11)',
                      color: activo ? BRAND_BLACK : '#fff',
                    },
                  }}
                >
                  {cat}
                </Button>
              );
            })}
          </Box>
        </motion.div>

        {/* ── Grid de paquetes ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={categoriaActiva}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <Grid container spacing={2}>
              {paquetesFiltrados.map((paquete, index) => (
                <Grid item xs={6} sm={4} md={3} key={paquete.id} sx={{ display: 'flex' }}>
                  <PaqueteCard paquete={paquete} index={index} />
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </AnimatePresence>

        {/* ── Botón ver todos ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Box sx={{ textAlign: 'center', mt: 7 }}>
            <Button
              variant="outlined"
              onClick={() => navigate('/paquetes')}
              endIcon={<FlightTakeoffIcon />}
              sx={{
                px: 5,
                py: 1.5,
                borderRadius: '50px',
                fontSize: '0.95rem',
                fontWeight: 700,
                textTransform: 'none',
                color: BRAND_GREEN,
                border: `2px solid ${BRAND_GREEN}`,
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: BRAND_GREEN,
                  color: BRAND_BLACK,
                  boxShadow: `0 0 30px ${BRAND_GREEN}55`,
                  transform: 'translateY(-3px)',
                },
              }}
            >
              Ver los {paquetes.length} paquetes
            </Button>
          </Box>
        </motion.div>

      </Container>
    </Box>
  );
};

export default PaquetesGrid;