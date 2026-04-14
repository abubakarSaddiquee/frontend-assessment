'use client';
import { Grid } from '@mui/material';
import { AnimatePresence } from 'framer-motion';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, searchKey }) {
  return (
    <AnimatePresence mode="wait">
      <Grid container spacing={3} key={searchKey}>
        {products.map((product, i) => (
          <Grid key={product.id} size={{ xs: 12, sm: 4, md: 3 }}>
            <ProductCard product={product} index={i} />
          </Grid>
        ))}
      </Grid>
    </AnimatePresence>
  );
}
