import { useState, useEffect } from 'react';
import { Box, Typography, Button, Container, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Imágenes de Unsplash (paisajes de viajes)
const slides = [
  {
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "Descubre el Mundo",
    subtitle: "Experiencias únicas que cambiarán tu vida",
    buttonText: "Ver Paquetes",
    buttonAction: "/paquetes",
    color: "#0EA5E9"
  },
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "Playas Paradisíacas",
    subtitle: "Los destinos playeros más exclusivos",
    buttonText: "Explorar Playas",
    buttonAction: "/destinos",
    color: "#00ff00"
  },
  {
    image: "https://images.unsplash.com/photo-1445964047600-cdbdb873673d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "Aventura en la Montaña",
    subtitle: "Trekking, naturaleza y paisajes increíbles",
    buttonText: "Ver Aventuras",
    buttonAction: "/paquetes",
    color: "#22C55E"
  },
  {
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "Culturas Vivas",
    subtitle: "Sumérgete en tradiciones milenarias",
    buttonText: "Descubrir",
    buttonAction: "/destinos",
    color: "#0EA5E9"
  }
];

const CarouselContainer = styled(Box)({
  position: 'relative',
  height: '90vh',
  minHeight: '600px',
  overflow: 'hidden',
  marginTop: '-64px', // Para compensar el navbar fijo
});

const SlideOverlay = styled(Box)({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.4) 100%)',
  zIndex: 1,
});

const SlideContent = styled(Container)({
  position: 'relative',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  color: 'white',
  textAlign: 'center',
  zIndex: 2,
});

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const navigate = useNavigate();

  // Auto-play cada 5 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleSlideClick = (index) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  // Variantes de animación
  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
      },
    },
    exit: (direction) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
      },
    }),
  };

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.2,
        duration: 0.8,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <CarouselContainer>
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backgroundImage: `url(${slides[currentSlide].image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </AnimatePresence>

      <SlideOverlay />
      
      <SlideContent maxWidth="lg">
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={textVariants}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 800,
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
              mb: 2,
            }}
          >
            {slides[currentSlide].title}
          </Typography>
        </motion.div>

        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={textVariants}
        >
          <Typography
            variant="h4"
            sx={{
              fontSize: { xs: '1.2rem', md: '1.8rem' },
              fontWeight: 400,
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
              mb: 4,
              maxWidth: '800px',
            }}
          >
            {slides[currentSlide].subtitle}
          </Typography>
        </motion.div>

        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={textVariants}
        >
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate(slides[currentSlide].buttonAction)}
            sx={{
              backgroundColor: slides[currentSlide].color,
              color: 'white',
              fontSize: '1.2rem',
              py: 1.5,
              px: 4,
              borderRadius: '50px',
              '&:hover': {
                backgroundColor: slides[currentSlide].color,
                filter: 'brightness(0.9)',
                transform: 'scale(1.05)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            {slides[currentSlide].buttonText}
          </Button>
        </motion.div>
      </SlideContent>

      {/* Indicadores del carrusel */}
      <Box
        sx={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 2,
          zIndex: 10,
        }}
      >
        {slides.map((_, index) => (
          <Box
            key={index}
            onClick={() => handleSlideClick(index)}
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: index === currentSlide ? slides[index].color : 'white',
              border: '2px solid white',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'scale(1.2)',
                backgroundColor: slides[index].color,
              },
            }}
          />
        ))}
      </Box>

      {/* Flechas de navegación */}
      <IconButton
        onClick={handlePrev}
        sx={{
          position: 'absolute',
          left: { xs: 10, md: 30 },
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255,255,255,0.3)',
          color: 'white',
          '&:hover': {
            backgroundColor: 'rgba(255,255,255,0.5)',
            transform: 'translateY(-50%) scale(1.1)',
          },
          transition: 'all 0.3s ease',
          zIndex: 10,
          width: { xs: 40, md: 50 },
          height: { xs: 40, md: 50 },
        }}
      >
        <NavigateBeforeIcon sx={{ fontSize: { xs: 24, md: 30 } }} />
      </IconButton>
      
      <IconButton
        onClick={handleNext}
        sx={{
          position: 'absolute',
          right: { xs: 10, md: 30 },
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255,255,255,0.3)',
          color: 'white',
          '&:hover': {
            backgroundColor: 'rgba(255,255,255,0.5)',
            transform: 'translateY(-50%) scale(1.1)',
          },
          transition: 'all 0.3s ease',
          zIndex: 10,
          width: { xs: 40, md: 50 },
          height: { xs: 40, md: 50 },
        }}
      >
        <NavigateNextIcon sx={{ fontSize: { xs: 24, md: 30 } }} />
      </IconButton>
    </CarouselContainer>
  );
};

export default HeroCarousel;