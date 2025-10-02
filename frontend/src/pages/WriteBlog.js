import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Grid,
  Alert,
  Snackbar,
  Card,
  CardContent,
  Avatar,
} from '@mui/material';
import {
  Save as SaveIcon,
  Preview as PreviewIcon,
  Publish as PublishIcon,
  Image as ImageIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { addBlogPost } from '../utils/blogStorage';

function WriteBlog() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    category: '',
    tags: '',
    image: '',
  });

  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  const categories = [
    'Technology',
    'Travel',
    'Health',
    'Wellness',
    'Photography',
    'Lifestyle',
    'Design',
    'Business',
    'Food',
    'Fashion',
    'Productivity',
    'Gardening'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.content || !formData.author || !formData.category) {
      setSnackbar({
        open: true,
        message: 'Please fill in all required fields',
        severity: 'error',
      });
      return;
    }

    setLoading(true);

    try {
      // Prepare the blog post data
      const blogPost = {
        title: formData.title,
        content: formData.content,
        author: formData.author,
        category: formData.category,
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
        image: formData.image || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop',
        tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()) : [],
        views: 0,
        likes: 0,
        readTime: `${Math.ceil(formData.content.split(' ').length / 200)} min read`
      };

      // Save to localStorage
      const savedPost = addBlogPost(blogPost);

      if (!savedPost) {
        throw new Error('Failed to save blog post');
      }

      setSnackbar({
        open: true,
        message: 'Blog post published successfully!',
        severity: 'success',
      });

      // Reset form
      setFormData({
        title: '',
        content: '',
        author: '',
        category: '',
        tags: '',
        image: '',
      });

      // Navigate to the new blog post after a short delay
      setTimeout(() => {
        navigate(`/post/${savedPost.id}`);
      }, 2000);

    } catch (error) {
      console.error('Error publishing blog post:', error);
      setSnackbar({
        open: true,
        message: 'Failed to publish blog post. Please try again.',
        severity: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePreview = () => {
    setPreview(!preview);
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
      'Fashion': '#c026d3',
      'Productivity': '#2563eb',
      'Wellness': '#16a34a',
      'Gardening': '#16a34a'
    };
    return colors[category] || '#6b7280';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ mb: 2, fontWeight: 700, color: '#1f2937' }}>
          Write New Article
        </Typography>
        <Typography variant="body1" sx={{ color: '#6b7280', fontSize: '1.1rem' }}>
          Share your thoughts, insights, and stories with the world
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Form Section */}
        <Grid item xs={12} md={preview ? 6 : 12}>
          <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid #e5e7eb' }}>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={8}>
                  <TextField
                    fullWidth
                    label="Article Title"
                    variant="outlined"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    required
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <FormControl fullWidth required>
                    <InputLabel>Category</InputLabel>
                    <Select
                      value={formData.category}
                      label="Category"
                      onChange={(e) => handleInputChange('category', e.target.value)}
                    >
                      {categories.map((category) => (
                        <MenuItem key={category} value={category}>
                          {category}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Author Name"
                    variant="outlined"
                    value={formData.author}
                    onChange={(e) => handleInputChange('author', e.target.value)}
                    required
                    InputProps={{
                      startAdornment: <PersonIcon sx={{ mr: 1, color: '#9ca3af' }} />,
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Image URL (optional)"
                    variant="outlined"
                    value={formData.image}
                    onChange={(e) => handleInputChange('image', e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    InputProps={{
                      startAdornment: <ImageIcon sx={{ mr: 1, color: '#9ca3af' }} />,
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Tags (comma-separated)"
                    variant="outlined"
                    value={formData.tags}
                    onChange={(e) => handleInputChange('tags', e.target.value)}
                    placeholder="React, JavaScript, Web Development"
                    helperText="Separate tags with commas"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Article Content"
                    variant="outlined"
                    multiline
                    rows={12}
                    value={formData.content}
                    onChange={(e) => handleInputChange('content', e.target.value)}
                    required
                    placeholder="Write your amazing article content here..."
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Button
                      type="submit"
                      variant="contained"
                      startIcon={<PublishIcon />}
                      disabled={loading}
                      sx={{
                        backgroundColor: '#2563eb',
                        '&:hover': { backgroundColor: '#1d4ed8' },
                        px: 4,
                        py: 1.5,
                        borderRadius: 2,
                      }}
                    >
                      {loading ? 'Publishing...' : 'Publish Article'}
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<PreviewIcon />}
                      onClick={handlePreview}
                      sx={{
                        borderColor: '#2563eb',
                        color: '#2563eb',
                        '&:hover': {
                          borderColor: '#1d4ed8',
                          backgroundColor: '#eff6ff',
                        },
                        px: 4,
                        py: 1.5,
                        borderRadius: 2,
                      }}
                    >
                      {preview ? 'Hide Preview' : 'Preview'}
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<SaveIcon />}
                      sx={{
                        borderColor: '#16a34a',
                        color: '#16a34a',
                        '&:hover': {
                          borderColor: '#15803d',
                          backgroundColor: '#f0fdf4',
                        },
                        px: 4,
                        py: 1.5,
                        borderRadius: 2,
                      }}
                    >
                      Save Draft
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </form>
          </Paper>
        </Grid>

        {/* Preview Section */}
        {preview && (
          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid #e5e7eb' }}>
              <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: '#1f2937' }}>
                Preview
              </Typography>

              {/* Preview Card */}
              <Card sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid #e5e7eb' }}>
                {formData.image && (
                  <Box
                    component="img"
                    src={formData.image}
                    alt="Preview"
                    sx={{
                      width: '100%',
                      height: 200,
                      objectFit: 'cover',
                    }}
                  />
                )}

                <CardContent sx={{ p: 3 }}>
                  {formData.category && (
                    <Chip
                      label={formData.category}
                      sx={{
                        backgroundColor: getCategoryColor(formData.category),
                        color: 'white',
                        mb: 2,
                        fontWeight: 500,
                      }}
                    />
                  )}

                  <Typography variant="h5" sx={{ mb: 2, fontWeight: 600, color: '#1f2937' }}>
                    {formData.title || 'Your Article Title'}
                  </Typography>

                  <Typography variant="body2" sx={{ mb: 3, color: '#6b7280', lineHeight: 1.6 }}>
                    {formData.content ? formData.content.substring(0, 200) + '...' : 'Your article content will appear here...'}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar sx={{
                        mr: 2,
                        bgcolor: formData.category ? getCategoryColor(formData.category) : '#9ca3af',
                        width: 40,
                        height: 40
                      }}>
                        {formData.author ? formData.author.charAt(0).toUpperCase() : '?'}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#1f2937' }}>
                          {formData.author || 'Author Name'}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                          {formatDate(new Date().toISOString().split('T')[0])}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                        {formData.content ? `${Math.ceil(formData.content.split(' ').length / 200)} min read` : '0 min read'}
                      </Typography>
                    </Box>
                  </Box>

                  {formData.tags && (
                    <Box sx={{ mt: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {formData.tags.split(',').map((tag, index) => (
                        <Chip
                          key={index}
                          label={tag.trim()}
                          size="small"
                          variant="outlined"
                          sx={{
                            borderColor: getCategoryColor(formData.category),
                            color: getCategoryColor(formData.category),
                            fontSize: '0.75rem',
                          }}
                        />
                      ))}
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Paper>
          </Grid>
        )}
      </Grid>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default WriteBlog;