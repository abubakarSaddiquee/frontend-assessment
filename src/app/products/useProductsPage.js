'use client';
import { useMemo } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { useProductFilter } from '@/hooks/useProductFilter';

export function useProductsPage() {
  const { products, loading, error, refetch } = useProducts();

  const {
    search, sortBy, page,
    filtered, paginated, totalPages,
    debouncedSearch,
    handleSearchChange, handleSortChange, setPage,
  } = useProductFilter(products);

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    [products]
  );

  return {
    // data
    products, loading, error, refetch, categories,
    // filter state
    search, sortBy, page,
    filtered, paginated, totalPages,
    debouncedSearch,
    // handlers
    handleSearchChange, handleSortChange, setPage,
  };
}
