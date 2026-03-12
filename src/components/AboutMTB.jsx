import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import GroupsIcon from '@mui/icons-material/Groups';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import PublicIcon from '@mui/icons-material/Public';
import { motion } from 'framer-motion';
import mtbPhoto from '../assets/MTB2.jpg';

// Paleta de marca MTB: negro + verde lima del logo
const BRAND_GREEN = '#00FF00';
const BRAND_GREEN_DARK = '#00CC00';   // versión más oscura para texto legible
const BRAND_BLACK = '#0A0A0A';
const BRAND_GRAY  = '#1A1A1A';
const TEXT_MUTED  = '#555555';

const AboutContainer = styled(Box)({
  backgroundColor: '#F5F5F5',
  paddingTop: '100px',
  paddingBottom: '80px',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '4px',
    background: `linear-gradient(90deg, ${BRAND_GREEN} 0%, ${BRAND_BLACK} 50%, ${BRAND_GREEN} 100%)`,
  },
});

const ImageWrapper = styled(Box)({
  position: 'relative',
  borderRadius: '20px',
  overflow: 'hidden',
  height: '100%',
  minHeight: '320px',
  boxShadow: `0 20px 50px rgba(0, 255, 0, 0.15), 0 8px 24px rgba(0,0,0,0.18)`,
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(180deg, transparent 45%, rgba(0, 0, 0, 0.55) 100%)`,
    pointerEvents: 'none',
  },
  '& img': {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center top',
    display: 'block',
    transition: 'transform 0.5s ease',
  },
  '&:hover img': {
    transform: 'scale(1.05)',
  },
});

const BadgeBox = styled(Box)({
  position: 'absolute',
  bottom: '16px',
  left: '16px',
  backgroundColor: 'rgba(10, 10, 10, 0.88)',
  backdropFilter: 'blur(8px)',
  borderRadius: '12px',
  padding: '10px 14px',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  boxShadow: `0 4px 16px rgba(0,0,0,0.4), 0 0 0 1px ${BRAND_GREEN}33`,
  zIndex: 2,
});

const DecorativeLine = styled(Box)({
  width: '80px',
  height: '3px',
  background: `linear-gradient(90deg, ${BRAND_GREEN}, ${BRAND_BLACK})`,
  margin: '20px 0',
  borderRadius: '2px',
});

const ValueCard = styled(Paper)(() => ({
  padding: '1rem',
  textAlign: 'center',
  background: '#FFFFFF',
  border: `1px solid #E0E0E0`,
  borderRadius: '12px',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  height: '100%',
  '&:hover': {
    borderColor: BRAND_GREEN,
    boxShadow: `0 5px 20px rgba(0, 255, 0, 0.15)`,
    transform: 'translateY(-4px)',
  },
}));

const StatBox = styled(Box)({
  textAlign: 'center',
  padding: '1.2rem 0',
});

const StatNumber = styled(Typography)({
  color: BRAND_GREEN_DARK,
  fontSize: '1.8rem',
  fontWeight: 700,
  margin: 0,
});

const AboutMTB = () => {
  const values = [
    {
      icon: <TravelExploreIcon sx={{ fontSize: '1.8rem' }} />,
      title: 'EXPERIENCIA',
      text: '+10 años creando viajes inolvidables',
    },
    {
      icon: <EmojiEventsIcon sx={{ fontSize: '1.8rem' }} />,
      title: 'CALIDAD',
      text: 'Viajes 100% diseñados para ti',
    },
    {
      icon: <GroupsIcon sx={{ fontSize: '1.8rem' }} />,
      title: 'EXPERTOS',
      text: 'Guías profesionales certificados',
    },
    {
      icon: <PublicIcon sx={{ fontSize: '1.8rem' }} />,
      title: 'PASIÓN',
      text: 'Amamos lo que hacemos',
    },
  ];

  const stats = [
    { number: '10+', label: 'Años' },
    { number: '5000+', label: 'Viajeros' },
    { number: '27+', label: 'Destinos' },
  ];

  return (
    <AboutContainer id="nosotros">
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: { xs: '32px', md: '48px' },
            alignItems: 'stretch',
          }}
        >
          {/* Columna Izquierda - Contenido */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{ flex: 1, minWidth: 0 }}
          >
            <Typography
              variant="h2"
              sx={{
                color: BRAND_BLACK,
                fontSize: '2.4rem',
                fontWeight: 700,
                letterSpacing: '1px',
                mb: 1,
              }}
            >
              Sobre{' '}
              <span
                style={{
                  color: BRAND_GREEN_DARK,
                  textShadow: `0 0 20px ${BRAND_GREEN}44`,
                }}
              >
                MTB
              </span>
            </Typography>

            <DecorativeLine />

            <Typography
              variant="body1"
              sx={{ fontSize: '1.05rem', mb: '1.2rem', color: BRAND_GRAY, lineHeight: 1.8 }}
            >
              Somos una agencia de viajes{' '}
              <span style={{ color: BRAND_GREEN_DARK, fontWeight: 700 }}>con actitud</span>,
              apasionada por crear experiencias únicas y memorables para viajeros que buscan
              algo más que lo convencional.
            </Typography>

            <Typography
              variant="body1"
              sx={{ fontSize: '0.95rem', mb: '1.8rem', color: TEXT_MUTED, lineHeight: 1.8 }}
            >
              Con más de una década de experiencia, nos especializamos en diseñar viajes a medida
              que combinan aventura, cultura y relax en los destinos más impresionantes de
              Bolivia y el mundo.
            </Typography>

            {/* Cards de Valores */}
            <Grid container spacing={1.5} sx={{ mb: 3 }}>
              {values.map((item, index) => (
                <Grid item xs={6} key={index}>
                  <ValueCard elevation={0}>
                    <Box sx={{ color: BRAND_GREEN_DARK, mb: 0.5 }}>{item.icon}</Box>
                    <Typography
                      variant="h6"
                      sx={{
                        color: BRAND_BLACK,
                        margin: 0,
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        letterSpacing: '1px',
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: TEXT_MUTED, fontSize: '0.76rem', display: 'block', marginTop: '0.4rem' }}
                    >
                      {item.text}
                    </Typography>
                  </ValueCard>
                </Grid>
              ))}
            </Grid>

            {/* Estadísticas */}
            <Grid container spacing={2} sx={{ pt: 2, borderTop: `2px solid ${BRAND_GREEN}55` }}>
              {stats.map((stat, index) => (
                <Grid item xs={4} key={index}>
                  <StatBox>
                    <StatNumber>{stat.number}</StatNumber>
                    <Typography sx={{ color: TEXT_MUTED, fontSize: '0.85rem' }}>
                      {stat.label}
                    </Typography>
                  </StatBox>
                </Grid>
              ))}
            </Grid>
          </motion.div>

          {/* Columna Derecha - Imagen compacta */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{ flexShrink: 0 }}
          >
            <Box
              sx={{
                width: { xs: '100%', md: '320px' },
                height: { xs: '280px', md: '100%' },
                minHeight: { md: '320px' },
              }}
            >
              <ImageWrapper>
                <img src={mtbPhoto} alt="MTB Aventura" />
                <BadgeBox>
                  <Box
                    sx={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${BRAND_GREEN}, ${BRAND_GREEN_DARK})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <TravelExploreIcon sx={{ color: BRAND_BLACK, fontSize: '0.95rem' }} />
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.78rem', color: '#FFFFFF', lineHeight: 1.2 }}>
                      Maniatic TravelBol
                    </Typography>
                    <Typography sx={{ fontSize: '0.68rem', color: BRAND_GREEN }}>
                      Agencia de viajes con actitud
                    </Typography>
                  </Box>
                </BadgeBox>
              </ImageWrapper>
            </Box>
          </motion.div>

        </Box>
      </Container>
    </AboutContainer>
  );
};

export default AboutMTB;
