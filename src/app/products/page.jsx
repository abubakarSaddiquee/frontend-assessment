'use client';
import { Container, Typography, Box, Pagination, Button } from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';
import { motion } from 'framer-motion';

import ProductsHero from '@/components/products/ProductsHero';
import ProductGrid from '@/components/products/ProductGrid';
import LoadingCard from '@/components/LoadingCard';
import SearchAndSort from '@/components/SearchAndSort';
import Footer from '@/components/layout/Footer';
import { useProductsPage } from './useProductsPage';

export default function ProductsPage() {
  const s = useProductsPage();

  return (
    <Box sx={{ background: 'linear-gradient(180deg, #F0F2FF 0%, #F8F9FF 100%)', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <ProductsHero
        loading={s.loading}
        totalProducts={s.products.length}
        totalCategories={s.categories.length}
      />

      {/* ── Main Content ── */}
      <Container maxWidth="xl" sx={{ py: 5, mt: -4 }}>

        {!s.loading && !s.error && (
          <SearchAndSort
            search={s.search} onSearchChange={s.handleSearchChange}
            sortBy={s.sortBy} onSortChange={s.handleSortChange}
            totalItems={s.products.length} filteredCount={s.filtered.length}
          />
        )}

        {/* Error */}
        {s.error && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
            <Box sx={{ textAlign: 'center', py: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <Box sx={{ fontSize: '4rem' }}>😞</Box>
              <Typography variant="h5" fontWeight={700}>Oops! Something went wrong</Typography>
              <Typography variant="body1" color="text.secondary">{s.error}</Typography>
              <Button variant="contained" startIcon={<RefreshIcon />} onClick={s.refetch} sx={{ mt: 1 }}>Try Again</Button>
            </Box>
          </motion.div>
        )}

        {/* Loading Skeletons */}
        {s.loading && (
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(4, 1fr)' },
            gap: { xs: 2, sm: 3 },
          }}>
            {Array.from({ length: 16 }).map((_, i) => (
              <LoadingCard key={i} index={i} />
            ))}
          </Box>
        )}

        {/* Empty State */}
        {!s.loading && !s.error && s.filtered.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Box sx={{ textAlign: 'center', py: 10 }}>
              <Box sx={{ fontSize: '4rem', mb: 2 }}>🔍</Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>No products found</Typography>
              <Typography variant="body1" color="text.secondary">Try a different search term or clear your filters.</Typography>
              <Button variant="outlined" sx={{ mt: 2 }} onClick={() => { s.handleSearchChange(''); s.handleSortChange('default'); }}>
                Clear Filters
              </Button>
            </Box>
          </motion.div>
        )}

        {/* Products Grid */}
        {!s.loading && !s.error && s.paginated.length > 0 && (
          <>
            <ProductGrid products={s.paginated} searchKey={`${s.debouncedSearch}-${s.sortBy}-${s.page}`} />

            {s.totalPages > 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6, mb: 2 }}>
                  <Pagination
                    count={s.totalPages} page={s.page}
                    onChange={(_, val) => { s.setPage(val); window.scrollTo({ top: 300, behavior: 'smooth' }); }}
                    color="primary" size="large" showFirstButton showLastButton
                  />
                </Box>
              </motion.div>
            )}
          </>
        )}
      </Container>

      <Footer />
    </Box>
  );
}
