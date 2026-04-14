import { useState, useMemo } from 'react';
import { useDebounce } from './useDebounce';
import { ITEMS_PER_PAGE } from '@/constants/config';

export function useProductFilter(products) {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 350);

  const filtered = useMemo(() => {
    let result = [...products];

    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'price-asc':   result.sort((a, b) => a.price - b.price); break;
      case 'price-desc':  result.sort((a, b) => b.price - a.price); break;
      case 'name-asc':    result.sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'name-desc':   result.sort((a, b) => b.title.localeCompare(a.title)); break;
      case 'rating-desc': result.sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0)); break;
    }

    return result;
  }, [products, debouncedSearch, sortBy]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleSearchChange = (val) => { setSearch(val); setPage(1); };
  const handleSortChange   = (val) => { setSortBy(val); setPage(1); };

  return {
    search, sortBy, page,
    filtered, paginated, totalPages,
    debouncedSearch,
    handleSearchChange, handleSortChange, setPage,
  };
}
