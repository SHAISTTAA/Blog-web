import React from 'react';
import { AppBar, Toolbar, Typography, Container, Box, Button } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import CreateIcon from '@mui/icons-material/Create';
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import ArticleIcon from '@mui/icons-material/Article';

function Header() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: 'white',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        borderBottom: '1px solid #e5e7eb'
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            sx={{
              textDecoration: 'none',
              color: '#1f2937',
              fontWeight: 'bold',
              fontFamily: '"Inter", sans-serif',
              letterSpacing: '0.5px',
            }}
          >
            BlogSpace
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button
              component={Link}
              to="/"
              startIcon={<HomeIcon />}
              sx={{
                color: isActive('/') ? '#2563eb' : '#6b7280',
                textTransform: 'none',
                fontWeight: 500,
                px: 2,
                py: 1,
                borderRadius: 2,
                backgroundColor: isActive('/') ? '#eff6ff' : 'transparent',
                '&:hover': {
                  backgroundColor: isActive('/') ? '#dbeafe' : '#f9fafb',
                  color: '#2563eb'
                }
              }}
            >
              Home
            </Button>
            <Button
              component={Link}
              to="/blog"
              startIcon={<ArticleIcon />}
              sx={{
                color: isActive('/blog') ? '#2563eb' : '#6b7280',
                textTransform: 'none',
                fontWeight: 500,
                px: 2,
                py: 1,
                borderRadius: 2,
                backgroundColor: isActive('/blog') ? '#eff6ff' : 'transparent',
                '&:hover': {
                  backgroundColor: isActive('/blog') ? '#dbeafe' : '#f9fafb',
                  color: '#2563eb'
                }
              }}
            >
              Blog
            </Button>
            <Button
              component={Link}
              to="/about"
              startIcon={<InfoIcon />}
              sx={{
                color: isActive('/about') ? '#2563eb' : '#6b7280',
                textTransform: 'none',
                fontWeight: 500,
                px: 2,
                py: 1,
                borderRadius: 2,
                backgroundColor: isActive('/about') ? '#eff6ff' : 'transparent',
                '&:hover': {
                  backgroundColor: isActive('/about') ? '#dbeafe' : '#f9fafb',
                  color: '#2563eb'
                }
              }}
            >
              About
            </Button>
            <Button
              component={Link}
              to="/write"
              variant="contained"
              startIcon={<CreateIcon />}
              sx={{
                backgroundColor: '#2563eb',
                color: 'white',
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: 2,
                px: 3,
                py: 1,
                ml: 2,
                boxShadow: '0 1px 3px rgba(37, 99, 235, 0.3)',
                '&:hover': {
                  backgroundColor: '#1d4ed8',
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)'
                }
              }}
            >
              Write Article
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;