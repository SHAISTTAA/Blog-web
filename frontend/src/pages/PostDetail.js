import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Chip,
  Button,
  Avatar,
  Paper,
  Divider,
  Grid,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ShareIcon from '@mui/icons-material/Share';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { getBlogPostById, initializeSampleData, resetSampleData } from '../utils/blogStorage';

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize sample data if localStorage is empty
    initializeSampleData();
    fetchPost();
  }, [id]);

  const fetchPost = () => {
    try {
      setLoading(true);
      const postData = getBlogPostById(id);
      setPost(postData);
    } catch (error) {
      console.error('Error fetching post:', error);
    } finally {
      setLoading(false);
    }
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

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography align="center" sx={{ py: 8 }}>Loading amazing content...</Typography>
      </Container>
    );
  }

  if (!post) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper 
          elevation={0} 
          sx={{ 
            textAlign: 'center', 
            py: 8, 
            backgroundColor: '#f8fafc', 
            borderRadius: 3 
          }}
        >
          <Typography variant="h5" gutterBottom>Story not found</Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            The story you're looking for doesn't exist or has been moved.
          </Typography>
          <Button 
            component={Link} 
            to="/" 
            startIcon={<ArrowBackIcon />}
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '25px',
              px: 4,
              py: 1.5,
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Back to Home
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 3,
        }}
      >
        <Container maxWidth="md">
          <Button
            component={Link}
            to="/"
            startIcon={<ArrowBackIcon />}
            sx={{
              color: 'white',
              textTransform: 'none',
              fontWeight: 500,
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
            }}
          >
            Back to Stories
          </Button>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: 4 }}>
        {/* Article Header */}
        <Paper 
          elevation={0} 
          sx={{ 
            p: 4, 
            mb: 4, 
            borderRadius: 3,
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}
        >
          <Chip
            label={post.category}
            sx={{
              backgroundColor: getCategoryColor(post.category),
              color: 'white',
              mb: 3,
              fontWeight: 600,
              fontSize: '0.85rem',
              px: 2,
              py: 0.5,
            }}
          />

          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom 
            sx={{ 
              fontWeight: 'bold',
              fontFamily: '"Playfair Display", serif',
              lineHeight: 1.2,
              color: '#1f2937',
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}
          >
            {post.title}
          </Typography>

          {/* Author Info */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Avatar 
                sx={{ 
                  width: 48, 
                  height: 48, 
                  mr: 2, 
                  background: `linear-gradient(135deg, ${getCategoryColor(post.category)}, ${getCategoryColor(post.category)}aa)`
                }}
              >
                {post.author.charAt(0)}
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1f2937' }}>
                  {post.author}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    {formatDate(post.date)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    •
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <AccessTimeIcon fontSize="small" sx={{ mr: 0.5, color: '#9ca3af' }} />
                    <Typography variant="body2" color="text.secondary">
                      {post.readTime}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                startIcon={<ShareIcon />}
                sx={{
                  borderColor: getCategoryColor(post.category),
                  color: getCategoryColor(post.category),
                  borderRadius: '20px',
                  textTransform: 'none',
                  fontWeight: 500,
                }}
              >
                Share
              </Button>
              <Button
                variant="outlined"
                startIcon={<BookmarkIcon />}
                sx={{
                  borderColor: getCategoryColor(post.category),
                  color: getCategoryColor(post.category),
                  borderRadius: '20px',
                  textTransform: 'none',
                  fontWeight: 500,
                }}
              >
                Save
              </Button>
            </Box>
          </Box>

          {/* Stats */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <VisibilityIcon fontSize="small" sx={{ mr: 1, color: '#6b7280' }} />
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                {post.views} views
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <FavoriteIcon fontSize="small" sx={{ mr: 1, color: '#ef4444' }} />
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                {post.likes} likes
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Featured Image */}
        <Box sx={{ mb: 4 }}>
          <img
            src={post.image}
            alt={post.title}
            style={{
              width: '100%',
              height: '400px',
              objectFit: 'cover',
              borderRadius: '16px',
              boxShadow: '0 12px 28px rgba(0,0,0,0.12)',
            }}
          />
        </Box>

        {/* Article Content */}
        <Paper 
          elevation={0} 
          sx={{ 
            p: 4, 
            borderRadius: 3,
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}
        >
          <Typography 
            variant="body1" 
            paragraph 
            sx={{ 
              fontSize: '1.125rem', 
              lineHeight: 1.8,
              color: '#374151',
              fontWeight: 400,
              mb: 3
            }}
          >
            {post.content}
          </Typography>

          {/* Additional realistic content */}
          <Typography 
            variant="body1" 
            paragraph 
            sx={{ 
              fontSize: '1.125rem', 
              lineHeight: 1.8,
              color: '#374151',
              fontWeight: 400,
              mb: 3
            }}
          >
            The journey of understanding this topic has been both enlightening and transformative. 
            Through extensive research and real-world applications, we've discovered insights that 
            challenge conventional wisdom and open new possibilities for innovation and growth.
          </Typography>

          <Typography 
            variant="body1" 
            paragraph 
            sx={{ 
              fontSize: '1.125rem', 
              lineHeight: 1.8,
              color: '#374151',
              fontWeight: 400,
              mb: 3
            }}
          >
            What makes this particularly fascinating is how it connects to broader trends in our society. 
            The implications extend far beyond the immediate scope, touching on areas of technology, 
            human behavior, and the very fabric of how we interact with the world around us.
          </Typography>

          <Typography 
            variant="body1" 
            paragraph 
            sx={{ 
              fontSize: '1.125rem', 
              lineHeight: 1.8,
              color: '#374151',
              fontWeight: 400,
              mb: 4
            }}
          >
            As we look toward the future, these concepts will undoubtedly play a crucial role in 
            shaping our understanding and approach to similar challenges. The key is to remain 
            open to new perspectives while building upon the solid foundation of knowledge we've established.
          </Typography>

          <Divider sx={{ my: 4 }} />

          {/* Tags Section */}
          <Box>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#1f2937' }}>
              Related Topics
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {post.tags.map((tag, index) => (
                <Chip 
                  key={index} 
                  label={tag} 
                  variant="outlined" 
                  size="small"
                  sx={{
                    borderColor: getCategoryColor(post.category),
                    color: getCategoryColor(post.category),
                    borderRadius: '16px',
                    fontWeight: 500,
                    '&:hover': {
                      backgroundColor: `${getCategoryColor(post.category)}15`,
                    }
                  }}
                />
              ))}
            </Box>
          </Box>
        </Paper>

        {/* Call to Action */}
        <Paper 
          elevation={0} 
          sx={{ 
            p: 4, 
            mt: 4,
            textAlign: 'center',
            borderRadius: 3,
            background: `linear-gradient(135deg, ${getCategoryColor(post.category)}15, ${getCategoryColor(post.category)}05)`,
            border: `1px solid ${getCategoryColor(post.category)}30`,
          }}
        >
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: '#1f2937' }}>
            Enjoyed this story?
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Discover more inspiring content and join our community of readers.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              sx={{
                background: `linear-gradient(135deg, ${getCategoryColor(post.category)}, ${getCategoryColor(post.category)}dd)`,
                borderRadius: '25px',
                px: 4,
                py: 1.5,
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Follow Author
            </Button>
            <Button
              component={Link}
              to="/"
              variant="outlined"
              sx={{
                borderColor: getCategoryColor(post.category),
                color: getCategoryColor(post.category),
                borderRadius: '25px',
                px: 4,
                py: 1.5,
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Read More Stories
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default PostDetail;