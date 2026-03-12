import { useState, useEffect } from 'react';
import { 
  AppBar, Toolbar, Typography, Button, IconButton, 
  Drawer, List, ListItem, ListItemText, Box, Container
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Detectar scroll para cambiar estilo de la barra
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { text: 'Inicio', path: '/' },
    { text: 'Paquetes', path: '/paquetes' },
    { text: 'Nosotros', path: '/#nosotros' },
    { text: 'Contacto', path: '/#contacto' }
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavigation = (path) => {
    if (path === '/') {
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate('/');
        window.scrollTo(0, 0);
      }
    } else if (path.startsWith('/#')) {
      const id = path.substring(2);
      if (location.pathname === '/') {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    } else {
      navigate(path);
      window.scrollTo(0, 0);
    }
    setMobileOpen(false);
  };

  // Menú para móvil (Drawer)
  const drawer = (
    <Box sx={{ textAlign: 'center', pt: 2 }}>
      {/* Logo en móvil */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
        <img src="/src/assets/logo.png" alt="MTB Logo" style={{ height: 70, marginRight: 8, objectFit: 'contain' }} />
      </Box>
      
      <List>
        {menuItems.map((item) => (
          <ListItem 
            button 
            key={item.text} 
            onClick={() => handleNavigation(item.path)}
            sx={{
              backgroundColor: location.pathname === item.path ? 'rgba(14, 165, 233, 0.1)' : 'transparent',
              borderLeft: location.pathname === item.path ? '4px solid #0EA5E9' : 'none',
              '&:hover': {
                backgroundColor: 'rgba(14, 165, 233, 0.05)',
              }
            }}
          >
            <ListItemText 
              primary={item.text} 
              primaryTypographyProps={{
                sx: { 
                  fontWeight: location.pathname === item.path ? 600 : 400,
                  color: location.pathname === item.path ? '#0EA5E9' : '#1E293B'
                }
              }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar 
        position="fixed" 
        elevation={scrolled ? 2 : 0}
        sx={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.92)' : 'rgba(0,0,0,0.3)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          color: scrolled ? '#1E293B' : 'white',
          transition: 'all 0.3s ease-in-out',
          boxShadow: scrolled ? '0 2px 8px rgba(0,0,0,0.1)' : 'none'
        }}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
            {/* Logo - clickeable para ir al inicio */}
            <Box 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                cursor: 'pointer' 
              }} 
              onClick={() => handleNavigation('/')}
            >
              <img 
                src="/src/assets/logo.png" 
                alt="MTB Logo" 
                style={{ 
                  height: 100, 
                  objectFit: 'contain',
                  filter: scrolled ? 'none' : 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                }} 
              />
            </Box>

            {/* Menú Desktop */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
              {menuItems.map((item) => (
                <Button
                  key={item.text}
                  color="inherit"
                  onClick={() => handleNavigation(item.path)}
                  sx={{
                    fontWeight: location.pathname === item.path ? 600 : 400,
                    borderBottom: location.pathname === item.path ? '2px solid' : 'none',
                    borderBottomColor: scrolled ? '#0EA5E9' : 'white',
                    borderRadius: 0,
                    px: 2,
                    py: 1,
                    '&:hover': {
                      backgroundColor: 'transparent',
                      borderBottom: '2px solid',
                      borderBottomColor: scrolled ? 'primary.main' : 'rgba(255,255,255,0.7)',
                    }
                  }}
                >
                  {item.text}
                </Button>
              ))}
            </Box>

            {/* Botón menú hamburguesa (móvil) */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ 
                display: { md: 'none' },
                color: scrolled ? '#1E293B' : 'white'
              }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer para móvil */}
      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: 280,
            backgroundColor: 'white'
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Espaciador para compensar la AppBar fija */}
      <Toolbar />
    </>
  );
};

export default Navbar;