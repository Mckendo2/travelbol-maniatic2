import { Box, Container, Grid, Typography, IconButton } from '@mui/material';
import { Facebook, Instagram } from '@mui/icons-material';

const BRAND_GREEN = '#00FF00';
const BRAND_BLACK = '#0A0A0A';

// Icono personalizado de TikTok
const TikTokIcon = ({ fontSize }) => (
  <svg 
    width={fontSize === 'small' ? '20' : '24'} 
    height={fontSize === 'small' ? '20' : '24'} 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
  </svg>
);

const Footer = () => {
  const socialLinks = [
    { 
      name: 'Facebook', 
      icon: Facebook, 
      url: 'https://www.facebook.com/share/1E1Gdz81d1/' 
    },
    { 
      name: 'Instagram', 
      icon: Instagram, 
      url: 'https://www.instagram.com/travelbol_maniatic?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==' 
    },
    { 
      name: 'TikTok', 
      icon: TikTokIcon, 
      url: 'https://www.tiktok.com/@travelbolmaniatic' 
    }
  ];

  return (
    <Box
      id="contacto"
      component="footer"
      sx={{
        backgroundColor: BRAND_BLACK,
        color: 'white',
        borderTop: `1px solid ${BRAND_GREEN}33`,
        pt: 8,
        pb: 4,
        mt: 'auto',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '2px',
          background: `linear-gradient(90deg, transparent, ${BRAND_GREEN}, transparent)`,
        }
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Columna 1: Información de la empresa */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="h5"
              sx={{
                mb: 3,
                fontWeight: 900,
                color: BRAND_GREEN,
                letterSpacing: '1px'
              }}
            >
              MTB <span style={{ color: 'white', fontWeight: 400, fontSize: '0.9rem' }}>| Maniatic TravelBol</span>
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 4, lineHeight: 1.8 }}>
              Agencia de viajes con actitud. Especialistas en aventuras extremas
              y experiencias auténticas en el corazón de Bolivia.
            </Typography>

            {/* Redes sociales */}
            <Box>
              <Typography variant="subtitle2" sx={{ color: BRAND_GREEN, mb: 2, fontWeight: 700, textTransform: 'uppercase', fontSize: '0.75rem' }}>
                Conecta con nosotros
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                {socialLinks.map((social, i) => (
                  <IconButton
                    key={i}
                    component="a"
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="inherit"
                    sx={{
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: BRAND_GREEN,
                        color: BRAND_BLACK,
                        transform: 'translateY(-3px)'
                      }
                    }}
                  >
                    <social.icon fontSize="small" />
                  </IconButton>
                ))}
              </Box>
            </Box>
          </Grid>



          {/* Columna 3: Contacto */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, fontSize: '1rem', color: BRAND_GREEN, textTransform: 'uppercase' }}>
              Contacto
            </Typography>
            <Box sx={{ color: 'rgba(255,255,255,0.6)', display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ color: BRAND_GREEN }}>📍</Box>
                Linares 972, La Paz, Bolivia
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ color: BRAND_GREEN }}>📞</Box>
                +591 72095243 / +591 68181644
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ color: BRAND_GREEN }}>✉️</Box>
                maniatic.travelbol@gmail.com
              </Typography>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ color: BRAND_GREEN }}>🕒</Box>
                Lun-Sáb: 09:00 - 19:30
              </Typography>
            </Box>
          </Grid>


        </Grid>

        {/* Línea divisoria y copyright */}
        <Box sx={{
          borderTop: `1px solid rgba(255,255,255,0.05)`,
          mt: 8,
          pt: 4,
          textAlign: 'center'
        }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)', fontWeight: 600, letterSpacing: '1px' }}>
            © {new Date().getFullYear()} MANIATIC TRAVELBOL. Todos los derechos reservados.
          </Typography>
          <Typography variant="caption" sx={{ color: BRAND_GREEN, mt: 1, display: 'block', opacity: 0.6 }}>
            Viajes con ACTITUD 🏔️ Bolivia
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;