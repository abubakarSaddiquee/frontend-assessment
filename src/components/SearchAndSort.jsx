'use client';
'use client';
import {
  Box, TextField, InputAdornment, Select, MenuItem,
  FormControl, InputLabel, Typography, Chip, Paper,
} from '@mui/material';
import { Search as SearchIcon, Sort as SortIcon, FilterList as FilterListIcon } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { SORT_OPTIONS } from '@/constants/sortOptions';

export default function SearchAndSort({ search, onSearchChange, sortBy, onSortChange, totalItems, filteredCount }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3 }, borderRadius: '16px', mb: 3,
          background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(108,99,255,0.1)',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, alignItems: { sm: 'center' } }}>

          {/* Search */}
          <TextField
            placeholder="Search products..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            size="small"
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{ flex: 1, maxWidth: { sm: 400 }, '& .MuiOutlinedInput-root': { background: '#fff', fontSize: '0.9rem' } }}
          />

          {/* Sort */}

          <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 210 } }}>
            <InputLabel id="sort-label" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.9rem' }}>
              <SortIcon sx={{ fontSize: 16 }} /> Sort By
            </InputLabel>
            <Select
              labelId="sort-label"
              label="00 Sort By"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              sx={{ background: '#fff', borderRadius: '16px', fontSize: '0.9rem', '& fieldset': { borderColor: 'rgba(108,99,255,0.25)' } }}
            >
              {SORT_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value} sx={{ fontSize: '0.88rem' }}>
                  {opt.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Results Count */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
            <FilterListIcon sx={{ color: 'text.secondary', fontSize: 18 }} />
            <Typography variant="body2" color="text.secondary" fontWeight={500}>
              Showing{' '}
              <Box component="span" sx={{ color: 'primary.main', fontWeight: 700 }}>{filteredCount}</Box>
              {' '}of{' '}
              <Box component="span" fontWeight={700}>{totalItems}</Box>
            </Typography>
          </Box>
        </Box>

        {/* Active Search Chip */}
        {search && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip
                label={`Search: "${search}"`}
                onDelete={() => onSearchChange('')}
                size="small"
                color="primary"
                variant="outlined"
                sx={{ fontWeight: 600 }}
              />
            </Box>
          </motion.div>
        )}
      </Paper>
    </motion.div>
  );
}
