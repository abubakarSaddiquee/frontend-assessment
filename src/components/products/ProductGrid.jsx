'use client';
import { Grid } from '@mui/material';
import { AnimatePresence } from 'framer-motion';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, searchKey }) {
  return (
    <AnimatePresence mode="wait">
      <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} key={searchKey}>
        {products.map((product, i) => (
          <Grid key={product.id} item xs={12} sm={6} md={4} lg={3} xl={3}>
            <ProductCard product={product} index={i} />
          </Grid>
        ))}
      </Grid>
    </AnimatePresence>
  );
}
