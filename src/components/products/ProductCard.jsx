'use client';
import { Card, CardContent, CardMedia, Typography, Chip, Box, Button, Rating, Tooltip } from '@mui/material';
import { Star as StarIcon, ShoppingCartOutlined as ShoppingCartOutlinedIcon } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { CATEGORY_COLORS, DEFAULT_CATEGORY_COLOR } from '@/constants/categoryColors';

export default function ProductCard({ product, index = 0 }) {
  const { title, price, image, category, rating } = product;
  const catStyle = CATEGORY_COLORS[category] ?? DEFAULT_CATEGORY_COLOR;
  const displayPrice = price % 1 === 0 ? price : price.toFixed(2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ width: '100%' }}
    >
      <Card sx={{ width: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            height: 220,
            background: 'linear-gradient(135deg, #F8F9FF 0%, #EEF2FF 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 2,
          }}
        >
          <motion.div
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <CardMedia
              component="img"
              image={image}
              alt={title}
              sx={{ maxHeight: { xs: 140, sm: 160, md: 180 }, maxWidth: '80%', objectFit: 'contain', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.12))' }}
            />
          </motion.div>

          {/* Rating Badge */}
          <Box
            sx={{
              position: 'absolute', top: 12, right: 12,
              background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)',
              borderRadius: '16px', px: 1, py: 0.4,
              display: 'flex', alignItems: 'center', gap: 0.4,
              boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
            }}
          >
            <StarIcon sx={{ fontSize: 14, color: '#F59E0B' }} />
            <Typography variant="caption" fontWeight={700} sx={{ lineHeight: 1 }}>
              {rating?.rate ?? 'N/A'}
            </Typography>
          </Box>
        </Box>

        {/* Content */}
        <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 2.5, overflow: 'hidden', minWidth: 0, '&:last-child': { pb: 2.5 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
            <Chip
              label={category}
              size="small"
              sx={{
                background: catStyle.bg, color: catStyle.color,
                fontWeight: 700, fontSize: '0.68rem', height: 22, maxWidth: 140,
                '& .MuiChip-label': { px: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
              }}
            />
            <Typography variant="caption" color="text.secondary" fontWeight={500}>
              {rating?.count} reviews
            </Typography>
          </Box>

          <Tooltip title={title} placement="top" arrow>
            <Typography
              variant="body1"
              fontWeight={700}
              sx={{
                display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                overflow: 'hidden', lineHeight: 1.4, mb: 1, fontSize: '0.92rem',
                color: 'text.primary', cursor: 'default',
                maxWidth: '100%', wordBreak: 'break-word',
              }}
            >
              {title}
            </Typography>
          </Tooltip>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
            <Rating
              value={rating?.rate ?? 0}
              precision={0.1}
              readOnly
              size="small"
              sx={{ '& .MuiRating-iconFilled': { color: '#F59E0B' }, '& .MuiRating-iconEmpty': { color: '#E5E7EB' } }}
            />
          </Box>

          {/* Price + Button */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
            <Typography
              variant="h6"
              fontWeight={800}
              sx={{
                background: 'linear-gradient(135deg, #6C63FF 0%, #8B5CF6 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1,
              }}
            >
              ${displayPrice}
            </Typography>

            <motion.div whileTap={{ scale: 0.94 }}>
              <Button
                variant="contained"
                size="small"
                startIcon={<ShoppingCartOutlinedIcon sx={{ fontSize: '16px !important' }} />}
                sx={{ px: 1.8, py: 0.8, fontSize: '0.78rem', borderRadius: '16px' }}
              >
                Add to Cart
              </Button>
            </motion.div>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
}
