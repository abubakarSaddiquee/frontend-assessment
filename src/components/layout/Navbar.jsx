'use client';
import {
  AppBar, Toolbar, Typography, Button, Box, Container,
  useScrollTrigger, Slide, IconButton, Drawer, List,
  ListItem, ListItemButton, ListItemText, useMediaQuery, useTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Menu as MenuIcon, AddCircleOutlined as AddCircleOutlineIcon, Storefront as StorefrontIcon } from '@mui/icons-material';
import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [{ label: 'Products', path: '/products' }];

function HideOnScroll({ children }) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

export default function Navbar() {
  const router   = useRouter();
  const pathname = usePathname();
  const theme    = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <HideOnScroll>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(108,99,255,0.12)',
          color: 'text.primary',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: { xs: '64px', sm: '72px' }, justifyContent: 'space-between' }}>

            {/* Logo */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <Box
                onClick={() => router.push('/products')}
                sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
              >
                <Box
                  sx={{
                    width: 38, height: 38, borderRadius: '16px',
                    background: 'linear-gradient(135deg, #6C63FF 0%, #8B5CF6 100%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(108,99,255,0.4)',
                  }}
                >
                  <StorefrontIcon sx={{ color: '#fff', fontSize: 22 }} />
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #6C63FF 0%, #8B5CF6 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontSize: { xs: '1.1rem', sm: '1.25rem' },
                  }}
                >
                  ShopVerse
                </Typography>
              </Box>
            </motion.div>

            {/* Desktop Nav Links */}
            {!isMobile && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {NAV_ITEMS.map((item) => (
                    <Button
                      key={item.path}
                      onClick={() => router.push(item.path)}
                      sx={{
                        color: pathname === item.path ? 'primary.main' : 'text.secondary',
                        fontWeight: pathname === item.path ? 700 : 500,
                        px: 2, py: 1, borderRadius: '16px',
                        background: pathname === item.path ? alpha('#6C63FF', 0.08) : 'transparent',
                        '&:hover': { background: alpha('#6C63FF', 0.08), transform: 'none', boxShadow: 'none' },
                      }}
                    >
                      {item.label}
                    </Button>
                  ))}
                </Box>
              </motion.div>
            )}

            {/* Right: Add Form Button */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.15 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {!isMobile ? (
                  <Button
                    variant="contained"
                    startIcon={<AddCircleOutlineIcon />}
                    onClick={() => router.push('/form')}
                    sx={{ px: 2.5, py: 1, fontSize: '0.88rem' }}
                  >
                    Add Form
                  </Button>
                ) : (
                  <>
                    <IconButton
                      onClick={() => router.push('/form')}
                      sx={{
                        background: 'linear-gradient(135deg, #6C63FF 0%, #8B5CF6 100%)',
                        color: '#fff', width: 36, height: 36,
                        '&:hover': { background: 'linear-gradient(135deg, #5753CC 0%, #7348CC 100%)' },
                      }}
                    >
                      <AddCircleOutlineIcon fontSize="small" />
                    </IconButton>
                    <IconButton onClick={() => setDrawerOpen(true)}>
                      <MenuIcon />
                    </IconButton>
                  </>
                )}
              </Box>
            </motion.div>
          </Toolbar>
        </Container>

        {/* Mobile Drawer */}
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={closeDrawer}
          PaperProps={{ sx: { width: 240, borderRadius: '16px', p: 2 } }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              background: 'linear-gradient(135deg, #6C63FF 0%, #8B5CF6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2, px: 1,
            }}
          >
            ShopVerse
          </Typography>
          <List>
            {NAV_ITEMS.map((item) => (
              <ListItem key={item.path} disablePadding>
                <ListItemButton
                  onClick={() => { router.push(item.path); closeDrawer(); }}
                  sx={{ borderRadius: '16px', mb: 0.5 }}
                >
                  <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600 }} />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => { router.push('/form'); closeDrawer(); }}
                sx={{
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #6C63FF 0%, #8B5CF6 100%)',
                  color: '#fff', mt: 1,
                  '&:hover': { opacity: 0.9 },
                }}
              >
                <AddCircleOutlineIcon sx={{ mr: 1, fontSize: 20 }} />
                <ListItemText primary="Add Form" primaryTypographyProps={{ fontWeight: 600, color: '#fff' }} />
              </ListItemButton>
            </ListItem>
          </List>
        </Drawer>
      </AppBar>
    </HideOnScroll>
  );
}
