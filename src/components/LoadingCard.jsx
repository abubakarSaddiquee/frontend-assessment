'use client';
import { Card, CardContent, Skeleton, Box } from '@mui/material';
import { motion } from 'framer-motion';

export default function LoadingCard({ index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Card sx={{ height: '100%', overflow: 'hidden' }}>
        <Skeleton
          variant="rectangular"
          height={220}
          animation="wave"
          sx={{ transform: 'none' }}
        />
        <CardContent sx={{ p: 2.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
            <Skeleton variant="rounded" width={80} height={22} animation="wave" />
            <Skeleton variant="rounded" width={60} height={22} animation="wave" />
          </Box>
          <Skeleton variant="text" height={28} animation="wave" sx={{ mb: 0.5 }} />
          <Skeleton variant="text" height={20} width="70%" animation="wave" sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Skeleton variant="text" width={70} height={32} animation="wave" />
            <Skeleton variant="rounded" width={100} height={36} animation="wave" />
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
}
