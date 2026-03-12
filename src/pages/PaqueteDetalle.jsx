import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container, Grid, Typography, Box, Chip, Button,
  Divider, List, ListItem, ListItemIcon, ListItemText,
  Paper, Rating, Avatar, Card, CardMedia, IconButton,
  Breadcrumbs, Link, Tab, Tabs, Alert
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { 
  FlightTakeoff, Hotel, Restaurant, DirectionsBus,
  Wifi, Pool, AcUnit, LocalBar, CheckCircle,
  AccessTime, LocationOn, AttachMoney, People,
  CalendarToday, Star, ArrowBack, Share, Favorite,
  FavoriteBorder, WhatsApp
} from '@mui/icons-material';
import { paquetes } from '../data/paquetes';

const StyledTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '1rem',
  '&.Mui-selected': {
    color: '#0EA5E9',
  },
}));

const PaqueteDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  // Buscar el paquete por ID
  const paquete = paquetes.find(p => p.id === parseInt(id)) || paquetes[0];

  // Imágenes del paquete (usan las del dato o fallback a la principal + placeholders)
  const imagenes = paquete.imagenes || [
    paquete.imagen,
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  ];

  const handleWhatsApp = () => {
    const mensaje = `¡Hola MTB! 💚 Quiero añadir el paquete *"${paquete.nombre}"* a mi carrito de aventuras. ¿Podrían darme más detalles?`;
    window.open(`https://wa.me/521234567890?text=${encodeURIComponent(mensaje)}`, '_blank');
  };

  return (
    <Box sx={{ backgroundColor: '#F8FAFC', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Breadcrumbs */}
        <Breadcrumbs sx={{ mb: 3 }}>
          <Link 
            color="inherit" 
            href="/" 
            onClick={(e) => { e.preventDefault(); navigate('/'); }}
            sx={{ cursor: 'pointer' }}
          >
            Inicio
          </Link>
          <Link 
            color="inherit" 
            href="/paquetes" 
            onClick={(e) => { e.preventDefault(); navigate('/paquetes'); }}
            sx={{ cursor: 'pointer' }}
          >
            Paquetes
          </Link>
          <Typography color="text.primary">{paquete.nombre}</Typography>
        </Breadcrumbs>

        {/* Botón volver */}
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate(-1)}
          sx={{ mb: 2 }}
        >
          Volver
        </Button>

        <Grid container spacing={4}>
          {/* Columna izquierda - Imágenes */}
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Imagen principal */}
              <Card sx={{ mb: 2, borderRadius: '16px', overflow: 'hidden' }}>
                <CardMedia
                  component="img"
                  height="400"
                  image={imagenes[selectedImage]}
                  alt={paquete.nombre}
                  sx={{ objectFit: 'cover' }}
                />
              </Card>

              {/* Miniaturas */}
              <Grid container spacing={1}>
                {imagenes.map((img, index) => (
                  <Grid item xs={3} key={index}>
                    <Card 
                      sx={{ 
                        borderRadius: '8px', 
                        cursor: 'pointer',
                        border: selectedImage === index ? '3px solid #0EA5E9' : 'none',
                        transition: 'all 0.2s',
                        '&:hover': {
                          transform: 'scale(1.05)',
                          boxShadow: 3
                        }
                      }}
                      onClick={() => setSelectedImage(index)}
                    >
                      <CardMedia
                        component="img"
                        height="80"
                        image={img}
                        alt={`${paquete.nombre} ${index + 1}`}
                        sx={{ objectFit: 'cover' }}
                      />
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          </Grid>

          {/* Columna derecha - Información */}
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Paper sx={{ p: 3, borderRadius: '16px', position: 'sticky', top: 80 }}>
                {/* Header con título y acciones */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#1E293B' }}>
                    {paquete.nombre}
                  </Typography>
                  <Box>
                    <IconButton onClick={() => setIsFavorite(!isFavorite)}>
                      {isFavorite ? <Favorite color="error" /> : <FavoriteBorder />}
                    </IconButton>
                    <IconButton>
                      <Share />
                    </IconButton>
                  </Box>
                </Box>

                {/* Ubicación */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <LocationOn sx={{ color: 'primary.main', mr: 0.5 }} />
                  <Typography variant="body1" color="text.secondary">
                    {paquete.destino}
                  </Typography>
                </Box>

                {/* Rating */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Rating value={4.5} precision={0.5} readOnly />
                  <Typography variant="body2" sx={{ ml: 1, color: 'text.secondary' }}>
                    (128 reseñas)
                  </Typography>
                </Box>


                {/* Información rápida en chips */}
                <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                  <Chip 
                    icon={<AccessTime />} 
                    label={paquete.duracion}
                    variant="outlined"
                  />
                  <Chip 
                    icon={<People />} 
                    label="Mínimo 2 personas"
                    variant="outlined"
                  />
                  <Chip 
                    icon={<CalendarToday />} 
                    label="Salidas diarias"
                    variant="outlined"
                  />
                </Box>

                {/* Botones de acción */}
                <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="secondary"
                    size="large"
                    startIcon={<WhatsApp />}
                    onClick={handleWhatsApp}
                    sx={{ py: 1.5 }}
                  >
                    Consultar por WhatsApp
                  </Button>

                </Box>

                {/* Tags de beneficios */}
                <Alert severity="success" sx={{ mb: 3 }}>
                  ¡Paga en cuotas sin interés con todas las tarjetas!
                </Alert>

                {/* Descripción */}
                <Typography variant="body1" paragraph>
                  {paquete.descripcion}
                </Typography>

                <Divider sx={{ my: 3 }} />

                {/* Tabs de información */}
                <Tabs 
                  value={tabValue} 
                  onChange={(e, v) => setTabValue(v)}
                  variant="fullWidth"
                  sx={{ mb: 2 }}
                >
                  <StyledTab label="Incluye" />
                  <StyledTab label="Itinerario" />
                  <StyledTab label="Info" />
                </Tabs>

                {/* Panel de "Incluye" */}
                {tabValue === 0 && (
                  <List>
                    {(paquete.incluye || []).map((item, index) => (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <CheckCircle sx={{ color: '#22C55E', fontSize: 20 }} />
                        </ListItemIcon>
                        <ListItemText primary={item} />
                      </ListItem>
                    ))}
                  </List>
                )}

                {/* Panel de "Itinerario" */}
                {tabValue === 1 && (
                  <Box>
                    {(paquete.itinerario || []).map((item, index) => (
                      <Box key={index} sx={{ mb: 2, display: 'flex', gap: 1.5 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0EA5E9' }}>
                          •
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                          {item}
                        </Typography>
                      </Box>
                    ))}
                    {!paquete.itinerario && (
                      <Typography variant="body2" color="text.secondary">
                        Información de itinerario no disponible actualmente.
                      </Typography>
                    )}
                  </Box>
                )}

                {/* Panel de "Info" */}
                {tabValue === 2 && (
                  <Box>
                    {paquete.queLlevar && (
                      <>
                        <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 700 }}>
                          🎒 ¿Qué llevar?
                        </Typography>
                        <Box sx={{ mb: 2 }}>
                          {paquete.queLlevar.map((item, i) => (
                            <Typography key={i} variant="body2" sx={{ ml: 1 }}>• {item}</Typography>
                          ))}
                        </Box>
                      </>
                    )}
                    
                    {paquete.tips && (
                      <>
                        <Typography variant="subtitle2" gutterBottom sx={{ mt: 2, fontWeight: 700, color: '#22C55E' }}>
                          MTB TIPS 💚
                        </Typography>
                        <Typography variant="body2" paragraph sx={{ ml: 1 }}>
                          {paquete.tips}
                        </Typography>
                      </>
                    )}

                    {paquete.noIncluye && (
                      <>
                        <Typography variant="subtitle2" gutterBottom sx={{ mt: 2, fontWeight: 700, color: '#EF4444' }}>
                          ❌ NO INCLUYE
                        </Typography>
                        <Box sx={{ ml: 1 }}>
                          {paquete.noIncluye.map((item, i) => (
                            <Typography key={i} variant="body2">• {item}</Typography>
                          ))}
                        </Box>
                      </>
                    )}
                  </Box>
                )}
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default PaqueteDetalle;