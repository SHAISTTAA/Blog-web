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
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { Link } from 'react-router-dom';
import { getFilteredPosts, getCategories, initializeSampleData, resetSampleData } from '../utils/blogStorage';

function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Initialize sample data if localStorage is empty
    initializeSampleData();
    fetchPosts();
    fetchCategories();
  }, [searchTerm, selectedCategory, sortBy, currentPage]);

  const fetchPosts = () => {
    try {
      setLoading(true);

      const result = getFilteredPosts({
        keyword: searchTerm,
        category: selectedCategory,
        sortBy: sortBy,
        page: currentPage,
        pageSize: 6
      });

      setPosts(result.posts);
      setTotalPages(result.pages);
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
    setCurrentPage(1);
  };

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
    setCurrentPage(1);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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

  return (
    <Box sx={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      {/* Header Section */}
      <Box sx={{ backgroundColor: 'white', py: 4, borderBottom: '1px solid #e5e7eb' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h2" sx={{ mb: 2, fontWeight: 700, color: '#1f2937' }}>
              Our Blog
            </Typography>
            <Typography variant="body1" sx={{ color: '#6b7280', fontSize: '1.125rem' }}>
              Discover stories that inspire, inform, and connect
            </Typography>
          </Box>

          {/* Search and Filters */}
          <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 2, border: '1px solid #e5e7eb' }}>
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  placeholder="Search articles, topics, or authors..."
                  variant="outlined"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: '#6b7280' }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'white',
                      borderRadius: 2,
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControl fullWidth>
                  <InputLabel>Sort By</InputLabel>
                  <Select
                    value={sortBy}
                    label="Sort By"
                    onChange={handleSortChange}
                    startAdornment={<SortIcon sx={{ mr: 1, color: '#6b7280' }} />}
                  >
                    <MenuItem value="newest">Newest First</MenuItem>
                    <MenuItem value="oldest">Oldest First</MenuItem>
                    <MenuItem value="popular">Most Popular</MenuItem>
                    <MenuItem value="trending">Trending</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={3}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<FilterListIcon />}
                  onClick={() => setSelectedCategory('')}
                  sx={{
                    height: '56px',
                    borderColor: '#d1d5db',
                    color: '#6b7280',
                    '&:hover': {
                      borderColor: '#9ca3af',
                      backgroundColor: '#f9fafb',
                    }
                  }}
                >
                  Clear Filters
                </Button>
              </Grid>
            </Grid>

            {/* Category Filters */}
            <Box sx={{ mt: 3 }}>
              <Typography variant="body2" sx={{ mb: 2, color: '#6b7280', fontWeight: 500 }}>
                Filter by Category:
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                <Chip
                  label="All Categories"
                  onClick={() => handleCategoryClick('')}
                  variant={selectedCategory === '' ? 'filled' : 'outlined'}
                  sx={{
                    backgroundColor: selectedCategory === '' ? '#2563eb' : 'transparent',
                    color: selectedCategory === '' ? 'white' : '#2563eb',
                    borderColor: '#2563eb',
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
                      '&:hover': {
                        backgroundColor: selectedCategory === category
                          ? getCategoryColor(category)
                          : `${getCategoryColor(category)}15`,
                      },
                    }}
                  />
                ))}
              </Stack>
            </Box>
          </Paper>
        </Container>
      </Box>

      {/* Blog Posts Grid */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {loading ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" sx={{ color: '#6b7280' }}>
              Loading amazing content...
            </Typography>
          </Box>
        ) : (
          <>
            <Grid container spacing={4}>
              {posts.map((post) => (
                <Grid item xs={12} sm={6} lg={4} key={post.id}>
                  <Card
                    component={Link}
                    to={`/post/${post.id}`}
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      textDecoration: 'none',
                      borderRadius: 3,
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
                      height="200"
                      image={post.image}
                      alt={post.title}
                      sx={{ borderRadius: '12px 12px 0 0' }}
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

                      <Typography
                        variant="body2"
                        sx={{
                          color: '#6b7280',
                          lineHeight: 1.6,
                          mb: 3,
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {post.content}
                      </Typography>

                      <Box sx={{ mt: 'auto' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              mr: 1.5,
                              bgcolor: getCategoryColor(post.category),
                              fontSize: '0.875rem',
                              fontWeight: 600,
                            }}
                          >
                            {post.author.charAt(0)}
                          </Avatar>
                          <Box sx={{ minWidth: 0, flex: 1 }}>
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 600,
                                color: '#1f2937',
                                fontSize: '0.875rem'
                              }}
                            >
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

            {/* Pagination */}
            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={handlePageChange}
                  color="primary"
                  size="large"
                  sx={{
                    '& .MuiPaginationItem-root': {
                      borderRadius: 2,
                      fontWeight: 500,
                    },
                    '& .Mui-selected': {
                      backgroundColor: '#2563eb !important',
                      color: 'white',
                    },
                  }}
                />
              </Box>
            )}

            {/* No Results */}
            {posts.length === 0 && !loading && (
              <Paper
                elevation={0}
                sx={{
                  textAlign: 'center',
                  py: 8,
                  backgroundColor: 'white',
                  borderRadius: 3,
                  border: '1px solid #e5e7eb'
                }}
              >
                <Typography variant="h6" sx={{ mb: 2, color: '#1f2937' }}>
                  No articles found
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, color: '#6b7280' }}>
                  Try adjusting your search terms or browse different categories.
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('');
                    setCurrentPage(1);
                  }}
                  sx={{
                    backgroundColor: '#2563eb',
                    '&:hover': { backgroundColor: '#1d4ed8' },
                  }}
                >
                  Clear All Filters
                </Button>
              </Paper>
            )}
          </>
        )}
      </Container>
    </Box>
  );
}

export default BlogPage;