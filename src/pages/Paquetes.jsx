import { useState } from 'react';
import { 
  Container, Typography, Grid, Box, TextField, 
  FormControl, InputLabel, Select, MenuItem,
  Slider, Chip, Button, Pagination, Paper,
  InputAdornment, Drawer, IconButton, useTheme,
  useMediaQuery
} from '@mui/material';
import { motion } from 'framer-motion';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
import SortIcon from '@mui/icons-material/Sort';
import PaqueteCard from '../components/PaqueteCard';
import { paquetes } from '../data/paquetes';

// Ampliamos la base de datos de paquetes para tener más opciones
const todosLosPaquetes = [
  ...paquetes,
  {
    id: 5,
    nombre: "Machu Picchu Mágico",
    destino: "Cusco, Perú",
    duracion: "4 días / 3 noches",
    precio: 799,
    imagen: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    descripcion: "Descubre la ciudadela inca más famosa del mundo.",
    categoria: "Cultural",
    rating: 4.8
  },
  {
    id: 6,
    nombre: "Desierto de Atacama",
    destino: "San Pedro de Atacama, Chile",
    duracion: "3 días / 2 noches",
    precio: 599,
    imagen: "https://images.unsplash.com/photo-1589307004173-3c952e795b4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    descripcion: "Vive la experiencia del desierto más árido del mundo.",
    categoria: "Aventura",
    rating: 4.6
  },
  {
    id: 7,
    nombre: "Glaciares Patagónicos",
    destino: "El Calafate, Argentina",
    duracion: "5 días / 4 noches",
    precio: 1099,
    imagen: "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    descripcion: "Navega entre glaciares milenarios en la Patagonia.",
    categoria: "Naturaleza",
    rating: 4.9
  },
  {
    id: 8,
    nombre: "Isla de Pascua Misteriosa",
    destino: "Isla de Pascua, Chile",
    duracion: "4 días / 3 noches",
    precio: 1299,
    imagen: "https://images.unsplash.com/photo-1655388016172-1e24b9e45ce2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    descripcion: "Conoce los enigmáticos moáis en una isla paradisíaca.",
    categoria: "Cultural",
    rating: 4.7
  },
  {
    id: 9,
    nombre: "Cataratas del Iguazú",
    destino: "Puerto Iguazú, Argentina",
    duracion: "3 días / 2 noches",
    precio: 699,
    imagen: "https://images.unsplash.com/photo-1625749609849-1080f7395edb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    descripcion: "Una de las 7 maravillas naturales del mundo.",
    categoria: "Naturaleza",
    rating: 4.8
  },
  {
    id: 10,
    nombre: "Cartagena de Indias",
    destino: "Cartagena, Colombia",
    duracion: "4 días / 3 noches",
    precio: 849,
    imagen: "https://images.unsplash.com/photo-1583321500900-82807e458f3c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    descripcion: "Ciudad amurallada, historia y playas caribeñas.",
    categoria: "Cultural",
    rating: 4.5
  }
];

const Paquetes = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  
  // Estados para filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [sortBy, setSortBy] = useState('recomendado');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Categorías únicas
  const categorias = ['todos', ...new Set(todosLosPaquetes.map(p => p.categoria))];

  // Filtrar paquetes
  const paquetesFiltrados = todosLosPaquetes.filter(paquete => {
    // Filtro por búsqueda
    const matchesSearch = paquete.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         paquete.destino.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         paquete.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Filtro por categoría
    const matchesCategory = selectedCategory === 'todos' || paquete.categoria === selectedCategory;
    
    // Filtro por precio
    const matchesPrice = paquete.precio >= priceRange[0] && paquete.precio <= priceRange[1];
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Ordenar paquetes
  const paquetesOrdenados = [...paquetesFiltrados].sort((a, b) => {
    switch(sortBy) {
      case 'precio-asc':
        return a.precio - b.precio;
      case 'precio-desc':
        return b.precio - a.precio;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  // Paginación
  const totalPages = Math.ceil(paquetesOrdenados.length / itemsPerPage);
  const paquetesPaginados = paquetesOrdenados.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // No definir sub-componentes funcionales dentro del componente principal para evitar pérdida de foco reconstruyendo el DOM
  // Filtros ahora se renderizan directamente o mediante una función de retorno de JSX.
  
  const renderFiltros = () => (
    <Box sx={{ p: isMobile ? 2 : 0 }}>
      {isMobile && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">Filtros</Typography>
          <IconButton onClick={() => setMobileFilterOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
      )}

      {/* Búsqueda */}
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Buscar destinos o tours..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      {/* Categorías */}
      <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
        Categorías
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
        {categorias.map((cat) => (
          <Chip
            key={cat}
            label={cat === 'todos' ? 'Todos' : cat}
            onClick={() => setSelectedCategory(cat)}
            color={selectedCategory === cat ? 'primary' : 'default'}
            variant={selectedCategory === cat ? 'filled' : 'outlined'}
            sx={{ 
              textTransform: 'capitalize',
              '&:hover': { transform: 'scale(1.05)' },
              transition: 'transform 0.2s'
            }}
          />
        ))}
      </Box>

      {/* Ordenar por */}
      <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
        Ordenar por
      </Typography>
      <FormControl fullWidth variant="outlined" size="small" sx={{ mb: 3 }}>
        <Select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          startAdornment={
            <InputAdornment position="start">
              <SortIcon />
            </InputAdornment>
          }
        >
          <MenuItem value="recomendado">Recomendados</MenuItem>
          <MenuItem value="rating">Mejor Calificados</MenuItem>
          <MenuItem value="precio-asc">Precio: Menor a Mayor</MenuItem>
          <MenuItem value="precio-desc">Precio: Mayor a Menor</MenuItem>
        </Select>
      </FormControl>

      {/* Botón limpiar filtros */}
      <Button 
        fullWidth 
        variant="outlined" 
        onClick={() => {
          setSearchTerm('');
          setSelectedCategory('todos');
          setPriceRange([0, 2000]);
          setSortBy('recomendado');
        }}
      >
        Limpiar Filtros
      </Button>
    </Box>
  );

  return (
    <Box sx={{ 
      py: { xs: 4, md: 6 }, 
      backgroundColor: '#F8FAFC',
      minHeight: '100vh'
    }}>
      <Container maxWidth="xl">
        {/* Título de la página */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="h2"
            align="center"
            sx={{
              color: '#1E293B',
              mb: 1,
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}
          >
            Nuestros Paquetes
          </Typography>
          <Typography
            variant="h5"
            align="center"
            sx={{
              color: '#64748B',
              mb: 4,
              fontWeight: 400,
              fontSize: { xs: '1rem', md: '1.2rem' }
            }}
          >
            {paquetesOrdenados.length} experiencias únicas te esperan
          </Typography>
        </motion.div>

        {/* Botón filtros móvil */}
        {isMobile && (
          <Box sx={{ mb: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={() => setMobileFilterOpen(true)}
              sx={{ py: 1.5 }}
            >
              Mostrar Filtros
            </Button>
          </Box>
        )}

        <Grid container spacing={3}>
          {/* Sidebar de filtros (solo desktop) */}
          {!isMobile && (
            <Grid item md={3}>
              <Paper sx={{ p: 3, position: 'sticky', top: 80 }}>
                {renderFiltros()}
              </Paper>
            </Grid>
          )}

          {/* Grid de paquetes */}
          <Grid item xs={12} md={9}>
            {/* Resultados encontrados */}
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Mostrando {paquetesPaginados.length} de {paquetesOrdenados.length} paquetes
              </Typography>
            </Box>

            {/* Grid de tarjetas */}
            <Grid container spacing={2}>
              {paquetesPaginados.map((paquete, index) => (
                <Grid item xs={6} sm={4} lg={4} key={paquete.id} sx={{ display: 'flex' }}>
                  <PaqueteCard paquete={paquete} index={index} />
                </Grid>
              ))}
            </Grid>

            {/* Mensaje si no hay resultados */}
            {paquetesPaginados.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h5" color="text.secondary" gutterBottom>
                  No encontramos paquetes con esos filtros
                </Typography>
                <Button 
                  variant="contained" 
                  color="primary"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('todos');
                    setPriceRange([0, 2000]);
                  }}
                  sx={{ mt: 2 }}
                >
                  Limpiar Filtros
                </Button>
              </Box>
            )}

            {/* Paginación */}
            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination 
                  count={totalPages} 
                  page={currentPage}
                  onChange={(e, page) => setCurrentPage(page)}
                  color="primary"
                  size={isMobile ? 'medium' : 'large'}
                  showFirstButton
                  showLastButton
                />
              </Box>
            )}
          </Grid>
        </Grid>

        {/* Drawer para filtros en móvil */}
        <Drawer
          anchor="left"
          open={mobileFilterOpen}
          onClose={() => setMobileFilterOpen(false)}
        >
          <Box sx={{ width: 280 }}>
            {renderFiltros()}
          </Box>
        </Drawer>
      </Container>
    </Box>
  );
};

export default Paquetes;