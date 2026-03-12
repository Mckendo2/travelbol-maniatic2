import { Box, Container, Typography, Link } from '@mui/material';
import { motion } from 'framer-motion';

const BRAND_GREEN = '#00FF00';
const BRAND_BLACK = '#0A0A0A';

const LocationMap = () => {
  return (
    <Box sx={{ backgroundColor: BRAND_BLACK, py: { xs: 6, md: 10 }, position: 'relative', overflow: 'hidden' }}>
      {/* Decoración de fondo */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0,255,0,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,0,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="overline"
              sx={{ color: BRAND_GREEN, fontWeight: 700, letterSpacing: 3, mb: 1, display: 'block' }}
            >
              VISÍTANOS
            </Typography>
            <Typography
              variant="h3"
              sx={{ color: 'white', fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '2.5rem' } }}
            >
              Nuestra <span style={{ color: BRAND_GREEN }}>Ubicación</span>
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', maxWidth: '600px', mx: 'auto' }}>
              Encuéntranos en el corazón de La Paz. Estamos listos para planear tu próxima aventura con actitud.
            </Typography>
          </Box>
        </motion.div>

        {/* Mapa Full Width dentro de Container con bordes estilizados */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Box
            sx={{
              width: '100%',
              height: { xs: '350px', md: '450px' },
              borderRadius: '24px',
              overflow: 'hidden',
              border: `1px solid ${BRAND_GREEN}33`,
              position: 'relative',
              boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 30px ${BRAND_GREEN}11`,
              '&:hover': {
                borderColor: BRAND_GREEN,
                boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 40px ${BRAND_GREEN}22`,
              },
              transition: 'all 0.4s ease',
            }}
          >
            <iframe
              src="https://maps.google.com/maps?q=Maniatic%20Travel%20La%20Paz%20Bolivia&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(100deg) brightness(0.9) contrast(1.2)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MTB Google Maps"
            ></iframe>

            {/* Overlay interactivo o botón flotante */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 24,
                right: 24,
                zIndex: 2,
              }}
            >
              <Link
                href="https://maps.app.goo.gl/dURBcikAaL5ZqvND8"
                target="_blank"
                sx={{
                  backgroundColor: BRAND_GREEN,
                  color: BRAND_BLACK,
                  px: 3,
                  py: 1.5,
                  borderRadius: '12px',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                  '&:hover': {
                    backgroundColor: 'white',
                    transform: 'translateY(-3px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                📍 ABRIR EN GOOGLE MAPS
              </Link>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default LocationMap;
