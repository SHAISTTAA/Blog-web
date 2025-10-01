import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
  Box,
  TextField,
  InputAdornment,
  Button,
  Stack,
  Avatar,
  Paper,
  Divider,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { Link } from 'react-router-dom';
import axios from 'axios';

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, [searchTerm, selectedCategory]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      let url = '/api/posts?';
      if (searchTerm) url += `keyword=${searchTerm}&`;
      if (selectedCategory) url += `category=${selectedCategory}&`;
      
      const response = await axios.get(url);
      setPosts(response.data.posts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(selectedCategory === category ? '' : category);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const truncateText = (text, maxLength = 150) => {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Technology': '#6366f1',
      'Travel': '#ec4899',
      'Health': '#10b981',
      'Photography': '#f59e0b',
      'Lifestyle': '#8b5cf6',
      'Design': '#06b6d4',
      'Business': '#ef4444',
      'Food': '#f97316',
      'Wellness': '#84cc16',
      'Fashion': '#d946ef',
      'Productivity': '#3b82f6',
      'Gardening': '#22c55e'
    };
    return colors[category] || '#6b7280';
  };

  const featuredPost = posts[0];
  const regularPosts = posts.slice(1);

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 8,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant="h2"
                component="h1"
                gutterBottom
                sx={{
                  fontWeight: 'bold',
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  fontFamily: '"Playfair Display", serif',
                  lineHeight: 1.2,
                }}
              >
                Welcome to BlogSpace
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  mb: 4,
                  opacity: 0.9,
                  fontWeight: 300,
                  lineHeight: 1.6,
                }}
              >
                Discover inspiring stories, expert insights, and creative ideas from passionate writers around the world.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    borderRadius: '30px',
                    px: 4,
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    backdropFilter: 'blur(10px)',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.3)',
                    },
                  }}
                >
                  Start Reading
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: 'rgba(255,255,255,0.5)',
                    color: 'white',
                    borderRadius: '30px',
                    px: 4,
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                    },
                  }}
                >
                  About Us
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -20,
                    left: -20,
                    right: 20,
                    bottom: 20,
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '20px',
                    backdropFilter: 'blur(10px)',
                  },
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&h=400&fit=crop"
                  alt="Hero"
                  style={{
                    width: '100%',
                    height: '400px',
                    objectFit: 'cover',
                    borderRadius: '20px',
                    position: 'relative',
                    zIndex: 1,
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Search and Filters */}
        <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 3, backgroundColor: '#f8fafc' }}>
          <TextField
            fullWidth
            placeholder="Search articles, topics, or authors..."
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#6b7280' }} />
                </InputAdornment>
              ),
            }}
            sx={{ 
              mb: 3,
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'white',
                borderRadius: 2,
              }
            }}
          />
          
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
            <Chip
              label="All Categories"
              onClick={() => setSelectedCategory('')}
              variant={selectedCategory === '' ? 'filled' : 'outlined'}
              sx={{
                backgroundColor: selectedCategory === '' ? '#6366f1' : 'transparent',
                color: selectedCategory === '' ? 'white' : '#6366f1',
                borderColor: '#6366f1',
                '&:hover': {
                  backgroundColor: selectedCategory === '' ? '#5a5bcf' : '#f1f5f9',
                },
              }}
            />
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                onClick={() => handleCategoryClick(category)}
                variant={selectedCategory === category ? 'filled' : 'outlined'}
                sx={{
                  backgroundColor: selectedCategory === category ? getCategoryColor(category) : 'transparent',
                  color: selectedCategory === category ? 'white' : getCategoryColor(category),
                  borderColor: getCategoryColor(category),
                  '&:hover': {
                    backgroundColor: selectedCategory === category 
                      ? getCategoryColor(category) 
                      : `${getCategoryColor(category)}15`,
                  },
                }}
              />
            ))}
          </Stack>
        </Paper>

        {/* Featured Post */}
        {featuredPost && (
          <Box sx={{ mb: 6 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <TrendingUpIcon sx={{ color: '#6366f1', mr: 1 }} />
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1f2937' }}>
                Featured Story
              </Typography>
            </Box>
            <Card
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                borderRadius: 3,
                overflow: 'hidden',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                },
              }}
            >
              <CardMedia
                component="img"
                sx={{ width: { xs: '100%', md: 400 }, height: 300 }}
                image={featuredPost.image}
                alt={featuredPost.title}
              />
              <CardContent sx={{ flex: 1, p: 4 }}>
                <Chip
                  label={featuredPost.category}
                  size="small"
                  sx={{
                    backgroundColor: getCategoryColor(featuredPost.category),
                    color: 'white',
                    mb: 2,
                    fontWeight: 500,
                  }}
                />
                <Typography
                  variant="h4"
                  component={Link}
                  to={`/post/${featuredPost.id}`}
                  sx={{
                    textDecoration: 'none',
                    color: '#1f2937',
                    fontWeight: 'bold',
                    display: 'block',
                    mb: 2,
                    '&:hover': { color: '#6366f1' },
                    lineHeight: 1.3,
                  }}
                >
                  {featuredPost.title}
                </Typography>
                
                <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.7 }}>
                  {truncateText(featuredPost.content, 200)}
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar sx={{ mr: 2, bgcolor: getCategoryColor(featuredPost.category) }}>
                      {featuredPost.author.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {featuredPost.author}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {formatDate(featuredPost.date)}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <AccessTimeIcon fontSize="small" sx={{ mr: 0.5, color: '#6b7280' }} />
                      <Typography variant="caption" color="text.secondary">
                        {featuredPost.readTime}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <VisibilityIcon fontSize="small" sx={{ mr: 0.5, color: '#6b7280' }} />
                      <Typography variant="caption" color="text.secondary">
                        {featuredPost.views}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        )}

        <Divider sx={{ my: 4 }} />

        {/* Regular Posts Grid */}
        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1f2937', mb: 4 }}>
          Latest Stories
        </Typography>
        
        {loading ? (
          <Typography align="center" sx={{ py: 4 }}>Loading amazing content...</Typography>
        ) : (
          <Grid container spacing={4}>
            {regularPosts.map((post) => (
              <Grid item xs={12} sm={6} lg={4} key={post.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 3,
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      boxShadow: '0 12px 24px rgba(0,0,0,0.1)',
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={post.image}
                    alt={post.title}
                  />
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Chip
                      label={post.category}
                      size="small"
                      sx={{
                        backgroundColor: getCategoryColor(post.category),
                        color: 'white',
                        mb: 1.5,
                        fontWeight: 500,
                        fontSize: '0.75rem',
                      }}
                    />
                    
                    <Typography
                      variant="h6"
                      component={Link}
                      to={`/post/${post.id}`}
                      sx={{
                        textDecoration: 'none',
                        color: '#1f2937',
                        fontWeight: 'bold',
                        display: 'block',
                        mb: 1.5,
                        '&:hover': { color: '#6366f1' },
                        lineHeight: 1.4,
                        fontSize: '1.1rem',
                      }}
                    >
                      {post.title}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" paragraph sx={{ lineHeight: 1.6 }}>
                      {truncateText(post.content)}
                    </Typography>
                    
                    <Box sx={{ mt: 'auto' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar sx={{ width: 32, height: 32, mr: 1.5, bgcolor: getCategoryColor(post.category) }}>
                          {post.author.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem' }}>
                            {post.author}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {formatDate(post.date)}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <AccessTimeIcon fontSize="small" sx={{ mr: 0.5, color: '#9ca3af' }} />
                            <Typography variant="caption" color="text.secondary">
                              {post.readTime}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <VisibilityIcon fontSize="small" sx={{ mr: 0.5, color: '#9ca3af' }} />
                            <Typography variant="caption" color="text.secondary">
                              {post.views}
                            </Typography>
                          </Box>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <FavoriteIcon fontSize="small" sx={{ mr: 0.5, color: '#f87171' }} />
                          <Typography variant="caption" color="text.secondary">
                            {post.likes}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {posts.length === 0 && !loading && (
          <Paper elevation={0} sx={{ textAlign: 'center', py: 6, backgroundColor: '#f8fafc', borderRadius: 3 }}>
            <Typography variant="h6" gutterBottom>No stories found</Typography>
            <Typography variant="body2" color="text.secondary">
              Try adjusting your search or explore different categories.
            </Typography>
          </Paper>
        )}
      </Container>
    </Box>
  );
}

export default HomePage;