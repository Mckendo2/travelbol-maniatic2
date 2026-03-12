import { Box } from '@mui/material';
import HeroCarousel from '../components/HeroCarousel';
import AboutMTB from '../components/AboutMTB';
import WhyChooseUs from '../components/WhyChooseUs';
import PaquetesGrid from '../components/PaquetesGrid';
import LocationMap from '../components/LocationMap';

const Inicio = () => {
  return (
    <Box>
      <HeroCarousel />
      <AboutMTB />
      <WhyChooseUs />
      <PaquetesGrid />
      <LocationMap />
    </Box>
  );
};

export default Inicio;