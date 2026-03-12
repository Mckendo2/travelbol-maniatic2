import { Box, Container, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';

const BRAND_GREEN      = '#00FF00';
const BRAND_GREEN_DARK = '#00CC00';
const BRAND_BLACK      = '#0A0A0A';

/* ─── Fondo de sección ─────────────────────────────────── */
const SectionWrapper = styled(Box)({
  backgroundColor: BRAND_BLACK,
  paddingTop: '80px',
  paddingBottom: '90px',
  position: 'relative',
  overflow: 'hidden',
  /* Faint grid decoration */
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(0,255,0,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,255,0,0.04) 1px, transparent 1px)
    `,
    backgroundSize: '48px 48px',
    pointerEvents: 'none',
  },
  /* Top border line */
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '3px',
    background: `linear-gradient(90deg, transparent, ${BRAND_GREEN}, transparent)`,
  },
});

/* ─── Tarjeta ───────────────────────────────────────────── */
const Card = styled(motion.div)({
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(0,255,0,0.15)',
  borderRadius: '18px',
  padding: '36px 28px',
  textAlign: 'center',
  cursor: 'default',
  position: 'relative',
  overflow: 'hidden',
  transformStyle: 'preserve-3d',
  transition: 'border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease, background 0.35s ease',
  /* Glow blob behind card on hover  (via ::before)  */
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%) scale(0)',
    width: '80%',
    height: '80%',
    borderRadius: '50%',
    background: `radial-gradient(circle, ${BRAND_GREEN}22 0%, transparent 70%)`,
    transition: 'transform 0.5s ease, opacity 0.5s ease',
    opacity: 0,
    pointerEvents: 'none',
  },
  '&:hover': {
    background: 'rgba(0,255,0,0.06)',
    borderColor: BRAND_GREEN,
    boxShadow: `0 0 40px ${BRAND_GREEN}30, 0 12px 40px rgba(0,0,0,0.5)`,
    transform: 'translateY(-10px) scale(1.02)',
  },
  '&:hover::before': {
    transform: 'translate(-50%, -50%) scale(1)',
    opacity: 1,
  },
});

/* ─── Emoji wrapper ─────────────────────────────────────── */
const EmojiBox = styled(Box)({
  fontSize: '3rem',
  marginBottom: '16px',
  display: 'inline-block',
  transition: 'transform 0.4s ease',
  '.card-root:hover &': {
    transform: 'scale(1.2) rotate(-6deg)',
  },
});

/* ─── Datos ─────────────────────────────────────────────── */
const reasons = [
  {
    emoji: '🌍',
    title: 'Destinos Exclusivos',
    desc: 'Acceso a los mejores destinos con experiencias únicas',
  },
  {
    emoji: '💰',
    title: 'Mejor Precio Garantizado',
    desc: 'Los precios más competitivos del mercado',
  },
  {
    emoji: '🛡️',
    title: 'Seguridad Total',
    desc: 'Viaja con confianza y respaldo profesional',
  },
  {
    emoji: '🤝',
    title: 'Acompañamiento 24/7',
    desc: 'Soporte durante todo tu viaje',
  },
];

/* ─── Variantes de animación ────────────────────────────── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

/* ─── Componente ────────────────────────────────────────── */
const WhyChooseUs = () => {
  return (
    <SectionWrapper>
      <Container maxWidth="lg">
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h2"
            sx={{
              textAlign: 'center',
              color: '#FFFFFF',
              fontSize: { xs: '1.8rem', md: '2.4rem' },
              fontWeight: 700,
              letterSpacing: '1px',
              mb: 1,
            }}
          >
            ¿Por qué{' '}
            <span
              style={{
                color: BRAND_GREEN_DARK,
                textShadow: `0 0 24px ${BRAND_GREEN}66`,
              }}
            >
              elegirnos?
            </span>
          </Typography>

          {/* Línea decorativa centrada */}
          <Box
            sx={{
              width: '70px',
              height: '3px',
              background: `linear-gradient(90deg, ${BRAND_GREEN}, transparent)`,
              borderRadius: '2px',
              mx: 'auto',
              mt: 1.5,
              mb: 6,
            }}
          />
        </motion.div>

        {/* Grid de tarjetas */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
          }}
        >
          {reasons.map((item, i) => (
            <Card key={i} variants={cardVariants} className="card-root">
              {/* Número de orden sutil en esquina */}
              <Typography
                sx={{
                  position: 'absolute',
                  top: '14px',
                  right: '18px',
                  fontSize: '0.7rem',
                  color: `${BRAND_GREEN}55`,
                  fontWeight: 700,
                  letterSpacing: '2px',
                }}
              >
                0{i + 1}
              </Typography>

              <EmojiBox>{item.emoji}</EmojiBox>

              <Typography
                variant="h6"
                sx={{
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '1rem',
                  mb: 1.2,
                  letterSpacing: '0.5px',
                }}
              >
                {item.title}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: 'rgba(255,255,255,0.55)',
                  fontSize: '0.88rem',
                  lineHeight: 1.7,
                }}
              >
                {item.desc}
              </Typography>

              {/* Línea inferior de acento */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '0%',
                  height: '2px',
                  background: BRAND_GREEN,
                  borderRadius: '2px',
                  transition: 'width 0.4s ease',
                  '.card-root:hover &': { width: '60%' },
                }}
              />
            </Card>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  );
};

export default WhyChooseUs;
