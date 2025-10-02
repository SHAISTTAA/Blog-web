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
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';
import { getFilteredPosts, getCategories, initializeSampleData, resetSampleData } from '../utils/blogStorage';

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Initialize sample data if localStorage is empty
    initializeSampleData();
    fetchPosts();
    fetchCategories();
    
    // Add debug function to window for testing
    window.resetBlogData = resetSampleData;
    console.log('Debug: Use window.resetBlogData() to reset sample data');
  }, [searchTerm, selectedCategory]);

  const fetchPosts = () => {
    try {
      setLoading(true);

      const result = getFilteredPosts({
        keyword: searchTerm,
        category: selectedCategory,
        sortBy: 'newest',
        page: 1,
        pageSize: 50 // Get more posts to ensure we see everything
      });

      console.log('Fetched posts:', result.posts.length, result.posts);
      setPosts(result.posts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = () => {
    try {
      const categoriesList = getCategories();
      setCategories(categoriesList);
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
      'Technology': '#2563eb',
      'Travel': '#dc2626',
      'Health': '#16a34a',
      'Photography': '#ca8a04',
      'Lifestyle': '#7c3aed',
      'Design': '#0891b2',
      'Business': '#dc2626',
      'Food': '#ea580c',
      'Wellness': '#16a34a',
      'Fashion': '#c026d3',
      'Productivity': '#2563eb',
      'Gardening': '#16a34a'
    };
    return colors[category] || '#6b7280';
  };

  // Separate user posts (ID > 12) from sample posts
  const userPosts = posts.filter(post => post.id > 12);
  const samplePosts = posts.filter(post => post.id <= 12);
  
  console.log('User posts:', userPosts.length);
  console.log('Sample posts:', samplePosts.length);
  
  const featuredPost = samplePosts[0] || posts[0]; // First sample post as featured, fallback to any post
  const regularPosts = [...userPosts, ...samplePosts.slice(1)]; // User posts first, then remaining sample posts

  return (
    <Box>
      {/* Hero Section with Geometric Shapes */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
          py: 8,
          position: 'relative',
          overflow: 'hidden',
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* Geometric Shapes */}
        <Box
          sx={{
            position: 'absolute',
            top: '10%',
            left: '5%',
            width: '120px',
            height: '120px',
            backgroundColor: '#2563eb',
            borderRadius: '50%',
            opacity: 0.1,
            animation: 'float 6s ease-in-out infinite',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: '20%',
            right: '8%',
            width: '80px',
            height: '80px',
            backgroundColor: '#dc2626',
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
            opacity: 0.1,
            animation: 'float 8s ease-in-out infinite reverse',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '15%',
            left: '10%',
            width: '60px',
            height: '60px',
            backgroundColor: '#16a34a',
            transform: 'rotate(45deg)',
            opacity: 0.1,
            animation: 'float 7s ease-in-out infinite',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '25%',
            right: '15%',
            width: '100px',
            height: '100px',
            backgroundColor: '#ca8a04',
            borderRadius: '20px',
            opacity: 0.1,
            animation: 'float 9s ease-in-out infinite reverse',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: '60%',
            left: '70%',
            width: '40px',
            height: '40px',
            backgroundColor: '#7c3aed',
            clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
            opacity: 0.1,
            animation: 'float 5s ease-in-out infinite',
          }}
        />

        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={7}>
              <Box sx={{ position: 'relative', zIndex: 2 }}>
                <Typography
                  variant="h1"
                  sx={{
                    fontWeight: 800,
                    color: '#1f2937',
                    mb: 3,
                    lineHeight: 1.1,
                    fontSize: { xs: '2.5rem', md: '4rem' }
                  }}
                >
                  Discover Stories That
                  <Box component="span" sx={{ color: '#2563eb' }}> Inspire</Box>
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    mb: 4,
                    color: '#6b7280',
                    fontWeight: 400,
                    lineHeight: 1.6,
                    fontSize: { xs: '1.25rem', md: '1.5rem' }
                  }}
                >
                  Join thousands of readers exploring diverse perspectives, expert insights, and compelling narratives that shape our world.
                </Typography>
                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                  <Button
                    component={Link}
                    to="/blog"
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      backgroundColor: '#2563eb',
                      color: 'white',
                      px: 4,
                      py: 2,
                      borderRadius: 3,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      boxShadow: '0 4px 20px rgba(37, 99, 235, 0.3)',
                      '&:hover': {
                        backgroundColor: '#1d4ed8',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 30px rgba(37, 99, 235, 0.4)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Explore Stories
                  </Button>
                  <Button
                    component={Link}
                    to="/about"
                    variant="outlined"
                    size="large"
                    sx={{
                      borderColor: '#2563eb',
                      color: '#2563eb',
                      px: 4,
                      py: 2,
                      borderRadius: 3,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      '&:hover': {
                        borderColor: '#1d4ed8',
                        backgroundColor: '#eff6ff',
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Learn More
                  </Button>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -30,
                    left: -30,
                    right: 30,
                    bottom: 30,
                    background: 'linear-gradient(135deg, #2563eb 0%, #dc2626 50%, #16a34a 100%)',
                    borderRadius: 4,
                    opacity: 0.1,
                    zIndex: 0,
                  }
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=500&fit=crop"
                  alt="Hero"
                  style={{
                    width: '100%',
                    height: '450px',
                    objectFit: 'cover',
                    borderRadius: 16,
                    position: 'relative',
                    zIndex: 1,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Search and Filters */}
        <Paper elevation={0} sx={{ p: 4, mb: 6, borderRadius: 3, border: '1px solid #e5e7eb' }}>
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
              mb: 4,
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'white',
                borderRadius: 2,
                fontSize: '1.1rem',
                py: 1,
              }
            }}
          />

          <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 1 }}>
            <Chip
              label="All Categories"
              onClick={() => setSelectedCategory('')}
              variant={selectedCategory === '' ? 'filled' : 'outlined'}
              sx={{
                backgroundColor: selectedCategory === '' ? '#2563eb' : 'transparent',
                color: selectedCategory === '' ? 'white' : '#2563eb',
                borderColor: '#2563eb',
                fontSize: '0.9rem',
                py: 1,
                px: 2,
                '&:hover': {
                  backgroundColor: selectedCategory === '' ? '#1d4ed8' : '#eff6ff',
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
                  fontSize: '0.9rem',
                  py: 1,
                  px: 2,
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

        {/* Your Stories Section - User Created Posts */}
        {userPosts.length > 0 && (
          <Box sx={{ mb: 8 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#2563eb', mr: 2 }}>
                ✍️
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#1f2937' }}>
                Your Stories
              </Typography>
              <Chip
                label={`${userPosts.length} ${userPosts.length === 1 ? 'Story' : 'Stories'}`}
                sx={{
                  ml: 2,
                  backgroundColor: '#2563eb',
                  color: 'white',
                  fontWeight: 600,
                }}
              />
            </Box>

            <Grid container spacing={3}>
              {userPosts.slice(0, 3).map((post) => (
                <Grid item xs={12} md={6} lg={4} key={post.id}>
                  <Card
                    component={Link}
                    to={`/post/${post.id}`}
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: 3,
                      overflow: 'hidden',
                      textDecoration: 'none',
                      border: '2px solid #2563eb',
                      boxShadow: '0 8px 25px rgba(37, 99, 235, 0.15)',
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      '&::before': {
                        content: '"NEW"',
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        backgroundColor: '#16a34a',
                        color: 'white',
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 1,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        zIndex: 2,
                      },
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 20px 40px rgba(37, 99, 235, 0.25)',
                        borderColor: '#1d4ed8',
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="180"
                      image={post.image}
                      alt={post.title}
                      sx={{
                        transition: 'transform 0.3s ease',
                        '&:hover': {
                          transform: 'scale(1.05)',
                        }
                      }}
                    />
                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      <Chip
                        label={post.category}
                        size="small"
                        sx={{
                          backgroundColor: getCategoryColor(post.category),
                          color: 'white',
                          mb: 2,
                          fontWeight: 500,
                          fontSize: '0.75rem',
                        }}
                      />

                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          color: '#1f2937',
                          mb: 2,
                          lineHeight: 1.4,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {post.title}
                      </Typography>

                      <Typography variant="body2" sx={{ color: '#6b7280', lineHeight: 1.6, mb: 3 }}>
                        {truncateText(post.content, 100)}
                      </Typography>

                      <Box sx={{ mt: 'auto' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Avatar sx={{
                            width: 32,
                            height: 32,
                            mr: 2,
                            bgcolor: getCategoryColor(post.category),
                            fontSize: '0.9rem',
                            fontWeight: 600
                          }}>
                            {post.author.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#1f2937', fontSize: '0.9rem' }}>
                              {post.author}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                              {formatDate(post.date)}
                            </Typography>
                          </Box>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <AccessTimeIcon sx={{ fontSize: 14, mr: 0.5, color: '#9ca3af' }} />
                              <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                                {post.readTime}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <VisibilityIcon sx={{ fontSize: 14, mr: 0.5, color: '#9ca3af' }} />
                              <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                                {post.views}
                              </Typography>
                            </Box>
                          </Box>

                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <FavoriteIcon sx={{ fontSize: 14, mr: 0.5, color: '#dc2626' }} />
                            <Typography variant="caption" sx={{ color: '#9ca3af' }}>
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

            {userPosts.length > 3 && (
              <Box sx={{ textAlign: 'center', mt: 4 }}>
                <Button
                  component={Link}
                  to="/blog"
                  variant="outlined"
                  sx={{
                    borderColor: '#2563eb',
                    color: '#2563eb',
                    '&:hover': {
                      borderColor: '#1d4ed8',
                      backgroundColor: '#eff6ff',
                    },
                  }}
                >
                  View All Your Stories ({userPosts.length})
                </Button>
              </Box>
            )}
          </Box>
        )}

        {/* Featured Post */}
        {featuredPost && (
          <Box sx={{ mb: 8 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
              <TrendingUpIcon sx={{ color: '#2563eb', mr: 2, fontSize: '2rem' }} />
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#1f2937' }}>
                Featured Story
              </Typography>
            </Box>
            <Card
              component={Link}
              to={`/post/${featuredPost.id}`}
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                borderRadius: 4,
                overflow: 'hidden',
                textDecoration: 'none',
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                transition: 'all 0.4s ease',
                border: '1px solid #e5e7eb',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 25px 60px rgba(0,0,0,0.15)',
                },
              }}
            >
              <CardMedia
                component="img"
                sx={{
                  width: { xs: '100%', md: 450 },
                  height: 350,
                  transition: 'transform 0.4s ease',
                  '&:hover': {
                    transform: 'scale(1.05)',
                  }
                }}
                image={featuredPost.image}
                alt={featuredPost.title}
              />
              <CardContent sx={{ flex: 1, p: 5 }}>
                <Chip
                  label={featuredPost.category}
                  sx={{
                    backgroundColor: getCategoryColor(featuredPost.category),
                    color: 'white',
                    mb: 3,
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    px: 2,
                    py: 1,
                  }}
                />
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 700,
                    color: '#1f2937',
                    mb: 3,
                    lineHeight: 1.3,
                    fontSize: { xs: '1.8rem', md: '2.2rem' }
                  }}
                >
                  {featuredPost.title}
                </Typography>

                <Typography variant="body1" sx={{ color: '#4b5563', lineHeight: 1.7, mb: 4, fontSize: '1.1rem' }}>
                  {truncateText(featuredPost.content, 250)}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar sx={{
                      mr: 3,
                      bgcolor: getCategoryColor(featuredPost.category),
                      width: 56,
                      height: 56,
                      fontSize: '1.2rem',
                      fontWeight: 600
                    }}>
                      {featuredPost.author.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#1f2937', mb: 0.5 }}>
                        {featuredPost.author}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#6b7280' }}>
                        {formatDate(featuredPost.date)}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <AccessTimeIcon sx={{ mr: 1, color: '#6b7280', fontSize: '1.2rem' }} />
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>
                        {featuredPost.readTime}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <VisibilityIcon sx={{ mr: 1, color: '#6b7280', fontSize: '1.2rem' }} />
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>
                        {featuredPost.views}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        )}

        <Divider sx={{ my: 6 }} />

        {/* Regular Posts Grid */}
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#1f2937', mb: 5, textAlign: 'center' }}>
          Latest Stories
        </Typography>

        {loading ? (
          <Typography align="center" sx={{ py: 8, color: '#6b7280' }}>Loading amazing content...</Typography>
        ) : posts.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" sx={{ color: '#6b7280', mb: 2 }}>
              No posts found
            </Typography>
            <Button 
              onClick={() => {
                resetSampleData();
                setTimeout(() => window.location.reload(), 500);
              }}
              variant="contained"
              sx={{ backgroundColor: '#2563eb' }}
            >
              Reset Sample Data
            </Button>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {regularPosts.slice(0, 9).map((post) => (
              <Grid item xs={12} sm={6} lg={4} key={post.id}>
                <Card
                  component={Link}
                  to={`/post/${post.id}`}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 3,
                    overflow: 'hidden',
                    textDecoration: 'none',
                    border: '1px solid #e5e7eb',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                      borderColor: getCategoryColor(post.category),
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="220"
                    image={post.image}
                    alt={post.title}
                    sx={{
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)',
                      }
                    }}
                  />
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Chip
                      label={post.category}
                      size="small"
                      sx={{
                        backgroundColor: getCategoryColor(post.category),
                        color: 'white',
                        mb: 2,
                        fontWeight: 500,
                        fontSize: '0.75rem',
                      }}
                    />

                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        color: '#1f2937',
                        mb: 2,
                        lineHeight: 1.4,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {post.title}
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#6b7280', lineHeight: 1.6, mb: 3 }}>
                      {truncateText(post.content, 120)}
                    </Typography>

                    <Box sx={{ mt: 'auto' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar sx={{
                          width: 36,
                          height: 36,
                          mr: 2,
                          bgcolor: getCategoryColor(post.category),
                          fontSize: '0.9rem',
                          fontWeight: 600
                        }}>
                          {post.author.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#1f2937', fontSize: '0.9rem' }}>
                            {post.author}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                            {formatDate(post.date)}
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <AccessTimeIcon sx={{ fontSize: 16, mr: 0.5, color: '#9ca3af' }} />
                            <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                              {post.readTime}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <VisibilityIcon sx={{ fontSize: 16, mr: 0.5, color: '#9ca3af' }} />
                            <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                              {post.views}
                            </Typography>
                          </Box>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <FavoriteIcon sx={{ fontSize: 16, mr: 0.5, color: '#dc2626' }} />
                          <Typography variant="caption" sx={{ color: '#9ca3af' }}>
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

        {/* View All Button */}
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button
            component={Link}
            to="/blog"
            variant="outlined"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{
              borderColor: '#2563eb',
              color: '#2563eb',
              px: 4,
              py: 2,
              borderRadius: 3,
              fontSize: '1.1rem',
              fontWeight: 600,
              '&:hover': {
                borderColor: '#1d4ed8',
                backgroundColor: '#eff6ff',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            View All Stories
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default HomePage;