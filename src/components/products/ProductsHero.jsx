import { Container, Grid, Typography, Box } from '@mui/material';
import { Inventory as InventoryIcon, Category as CategoryIcon, TrendingUp as TrendingUpIcon } from '@mui/icons-material';
import { motion } from 'framer-motion';
import StatCard from './StatCard';

export default function ProductsHero({ loading, totalProducts, totalCategories }) {
  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #0f172a 0%, #111827 40%, #4338ca 100%)',
        pt: { xs: 6, md: 8 }, pb: { xs: 10, md: 12 },
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Decorative blobs */}
      <Box sx={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', top: -100, right: -100, pointerEvents: 'none' }} />
      <Box sx={{ position: 'absolute', width: 250, height: 250, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', bottom: -60, left: '20%', pointerEvents: 'none' }} />

      <Container maxWidth="xl" sx={{ position: 'relative' }}>
        {/* Title */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}>
          <Typography variant="h2" sx={{ color: '#f8fafc', fontWeight: 900, fontSize: { xs: '2rem', sm: '2.8rem', md: '3.5rem' }, lineHeight: 1.05, mb: 2 }}>
            Discover Amazing
            <br />
            <Box component="span" sx={{ background: 'linear-gradient(135deg, #7c3aed, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Products
            </Box>
          </Typography>
          <Typography variant="h6" sx={{ color: 'rgba(226,232,240,0.85)', fontWeight: 400, fontSize: { xs: '0.95rem', sm: '1.05rem' }, maxWidth: 540, lineHeight: 1.7 }}>
            Browse our curated collection — search, filter, and find exactly what you&apos;re looking for.
          </Typography>
        </motion.div>

        {/* Stats */}
        <Grid container spacing={2} sx={{ mt: 4, maxWidth: 760 }}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard icon={<InventoryIcon sx={{ color: '#6366f1' }} />} label="Total Products" value={loading ? '...' : totalProducts} color="#6366f1" delay={0.3} />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard icon={<CategoryIcon sx={{ color: '#38bdf8' }} />} label="Categories" value={loading ? '...' : totalCategories} color="#38bdf8" delay={0.4} />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard icon={<TrendingUpIcon sx={{ color: '#34d399' }} />} label="In Stock" value={loading ? '...' : totalProducts} color="#34d399" delay={0.5} />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
