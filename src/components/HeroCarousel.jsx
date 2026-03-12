import { useState, useEffect } from 'react';
import { Box, Typography, Button, Container, IconButton, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ExploreIcon from '@mui/icons-material/Explore';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import { useNavigate } from 'react-router-dom';

// Importación de imágenes locales
import deathRoadImage from '../assets/death-road-Bolivia-3.jpg';
import pampasImage from '../assets/pampas.jpg';
import salarUyuniImage from '../assets/salar_uyuni.jpg';

const BRAND_GREEN = '#00FF00';
const BRAND_GREEN_DARK = '#00CC00';
const BRAND_BLACK = '#0A0A0A';

const slides = [
  {
    image: salarUyuniImage,
    title: "Aventuras Extremas en BOLIVIA",
    subtitle: "Salar de Uyuni, Yungas, Amazonía y más",
  },
  {
    image: deathRoadImage,
    title: "Viajes con ACTITUD",
    subtitle: "Vive experiencias auténticas fuera de lo común",
  },
  {
    image: pampasImage,
    title: "Descubre el Mundo con MTB",
    subtitle: "Experiencias únicas, destinos increíbles y los mejores precios",
  }
];

const CarouselContainer = styled(Box)({
  position: 'relative',
  height: '100vh',
  minHeight: '600px',
  overflow: 'hidden',
  backgroundColor: BRAND_BLACK,
});

const Slide = styled(Box)(({ bgimage }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.7)), url(${bgimage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  opacity: 0,
  visibility: 'hidden',
  transition: 'opacity 1.2s ease-in-out, visibility 1.2s',
  display: 'flex',
  alignItems: 'center',
  '&.active': {
    opacity: 1,
    visibility: 'visible',
  },
}));

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <CarouselContainer>
      {slides.map((slide, index) => (
        <Slide
          key={index}
          bgimage={slide.image}
          className={index === currentSlide ? 'active' : ''}
        >
          <Container maxWidth="lg">
            <Box sx={{ maxWidth: '800px', color: 'white', textAlign: { xs: 'center', md: 'left' } }}>
              <Typography
                variant="h1"
                sx={{
                  mb: 2,
                  fontWeight: 900,
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                  lineHeight: 1.1,
                  textTransform: 'uppercase',
                  letterSpacing: '-1px',
                  animation: index === currentSlide ? 'fadeInLeft 1s ease' : 'none',
                  '@keyframes fadeInLeft': {
                    from: { opacity: 0, transform: 'translateX(-50px)' },
                    to: { opacity: 1, transform: 'translateX(0)' },
                  },
                }}
              >
                {slide.title.split(' ').map((word, i) => (
                  <span key={i} style={word === 'BOLIVIA' || word === 'ACTITUD' || word === 'MTB' ? { color: BRAND_GREEN } : {}}>
                    {word}{' '}
                  </span>
                ))}
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  mb: 5,
                  fontWeight: 400,
                  fontSize: { xs: '1.1rem', md: '1.5rem' },
                  color: 'rgba(255,255,255,0.85)',
                  letterSpacing: '0.5px',
                  animation: index === currentSlide ? 'fadeInLeft 1s ease 0.3s' : 'none',
                  animationFillMode: 'both',
                }}
              >
                {slide.subtitle}
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{
                  animation: index === currentSlide ? 'fadeInLeft 1s ease 0.6s' : 'none',
                  animationFillMode: 'both',
                  justifyContent: { xs: 'center', md: 'flex-start' }
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<ExploreIcon />}

                  sx={{
                    background: BRAND_GREEN,
                    color: BRAND_BLACK,
                    fontWeight: 700,
                    px: 4,
                    py: 1.8,
                    borderRadius: '12px',
                    fontSize: '0.95rem',
                    boxShadow: `0 8px 25px ${BRAND_GREEN}44`,
                    '&:hover': {
                      background: BRAND_GREEN_DARK,
                      transform: 'translateY(-3px)',
                      boxShadow: `0 12px 30px ${BRAND_GREEN}66`,
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Nuestras Experiencias
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<LocalMallIcon />}
                  onClick={() => navigate('/paquetes')}
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    fontWeight: 700,
                    px: 4,
                    py: 1.8,
                    borderRadius: '12px',
                    fontSize: '0.95rem',
                    borderWidth: '2px',
                    backdropFilter: 'blur(5px)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    '&:hover': {
                      borderColor: BRAND_GREEN,
                      color: BRAND_GREEN,
                      borderWidth: '2px',
                      backgroundColor: 'rgba(0, 255, 0, 0.05)',
                      transform: 'translateY(-3px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Ver Paquetes
                </Button>
              </Stack>
            </Box>
          </Container>
        </Slide>
      ))}

      {/* Indicadores */}
      <Box
        sx={{
          position: 'absolute',
          bottom: '40px',
          right: { xs: '50%', md: '80px' },
          transform: { xs: 'translateX(50%)', md: 'none' },
          display: 'flex',
          gap: 1.5,
          zIndex: 2,
        }}
      >
        {slides.map((_, index) => (
          <Box
            key={index}
            onClick={() => setCurrentSlide(index)}
            sx={{
              width: index === currentSlide ? 40 : 12,
              height: 12,
              borderRadius: '6px',
              backgroundColor: index === currentSlide ? BRAND_GREEN : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              '&:hover': {
                backgroundColor: BRAND_GREEN,
              },
            }}
          />
        ))}
      </Box>

      {/* Navegación lateral sutil */}
      <IconButton
        onClick={handlePrev}
        sx={{
          position: 'absolute',
          left: 30,
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'white',
          opacity: { xs: 0, md: 0.5 },
          transition: 'all 0.3s',
          '&:hover': { opacity: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
          zIndex: 2,
        }}
      >
        <NavigateBeforeIcon sx={{ fontSize: '3rem' }} />
      </IconButton>

      <IconButton
        onClick={handleNext}
        sx={{
          position: 'absolute',
          right: 30,
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'white',
          opacity: { xs: 0, md: 0.5 },
          transition: 'all 0.3s',
          '&:hover': { opacity: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
          zIndex: 2,
        }}
      >
        <NavigateNextIcon sx={{ fontSize: '3rem' }} />
      </IconButton>

      {/* Gradiente inferior decorativo */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '150px',
          background: 'linear-gradient(to top, #0A0A0A 0%, transparent 100%)',
          zIndex: 1
        }}
      />
    </CarouselContainer>
  );
};

export default HeroCarousel;