import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  Paper,
  Divider,
} from '@mui/material';
import {
  People,
  Article,
  TrendingUp,
  Favorite,
  Email,
  LinkedIn,
  Twitter,
  GitHub,
} from '@mui/icons-material';

function AboutPage() {
  const teamMembers = [
    {
      name: 'Sarah Chen',
      role: 'Founder & Editor-in-Chief',
      bio: 'Passionate storyteller with 8+ years in digital media and content creation.',
      avatar: 'SC',
      color: '#2563eb',
      social: { email: true, linkedin: true, twitter: true }
    },
    {
      name: 'Alex Rodriguez',
      role: 'Senior Writer',
      bio: 'Travel enthusiast and cultural explorer sharing stories from around the world.',
      avatar: 'AR',
      color: '#dc2626',
      social: { email: true, linkedin: true, github: true }
    },
    {
      name: 'Maya Patel',
      role: 'Wellness Editor',
      bio: 'Holistic health advocate helping readers achieve balance and well-being.',
      avatar: 'MP',
      color: '#16a34a',
      social: { email: true, linkedin: true, twitter: true }
    },
    {
      name: 'James Wilson',
      role: 'Tech Contributor',
      bio: 'Full-stack developer and tech enthusiast exploring the future of technology.',
      avatar: 'JW',
      color: '#ca8a04',
      social: { email: true, github: true, linkedin: true }
    }
  ];

  const stats = [
    { icon: Article, label: 'Articles Published', value: '500+', color: '#2563eb' },
    { icon: People, label: 'Monthly Readers', value: '50K+', color: '#dc2626' },
    { icon: TrendingUp, label: 'Growth Rate', value: '150%', color: '#16a34a' },
    { icon: Favorite, label: 'Happy Readers', value: '95%', color: '#ca8a04' }
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
          py: 8,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Geometric Shapes */}
        <Box
          sx={{
            position: 'absolute',
            top: '10%',
            left: '5%',
            width: '80px',
            height: '80px',
            backgroundColor: '#2563eb',
            borderRadius: '50%',
            opacity: 0.1,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: '60%',
            right: '10%',
            width: '60px',
            height: '60px',
            backgroundColor: '#dc2626',
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
            opacity: 0.1,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '20%',
            left: '15%',
            width: '40px',
            height: '40px',
            backgroundColor: '#16a34a',
            transform: 'rotate(45deg)',
            opacity: 0.1,
          }}
        />

        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="h1"
              sx={{
                mb: 3,
                fontWeight: 700,
                color: '#1f2937',
                fontSize: { xs: '2.5rem', md: '3.5rem' }
              }}
            >
              About BlogSpace
            </Typography>
            <Typography
              variant="h5"
              sx={{
                mb: 4,
                color: '#6b7280',
                fontWeight: 400,
                maxWidth: '600px',
                mx: 'auto',
                lineHeight: 1.6
              }}
            >
              We're passionate storytellers dedicated to sharing inspiring content that informs, entertains, and connects people from all walks of life.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Mission Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h2" sx={{ mb: 3, fontWeight: 600, color: '#1f2937' }}>
              Our Mission
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, fontSize: '1.125rem', lineHeight: 1.7, color: '#4b5563' }}>
              At BlogSpace, we believe in the power of stories to inspire change, foster understanding, and build communities. Our mission is to create a platform where diverse voices can share their experiences, insights, and expertise with a global audience.
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, fontSize: '1.125rem', lineHeight: 1.7, color: '#4b5563' }}>
              We curate content that matters - from cutting-edge technology and wellness tips to travel adventures and creative inspiration. Every article is crafted with care to provide value, spark curiosity, and encourage meaningful conversations.
            </Typography>
            <Button
              variant="contained"
              size="large"
              href="/blog"
              sx={{
                backgroundColor: '#2563eb',
                '&:hover': { backgroundColor: '#1d4ed8' },
                px: 4,
                py: 1.5,
                borderRadius: 2,
              }}
            >
              Explore Our Stories
            </Button>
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
                  background: 'linear-gradient(135deg, #2563eb 0%, #dc2626 100%)',
                  borderRadius: 3,
                  opacity: 0.1,
                  zIndex: 0,
                }
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=500&fit=crop"
                alt="Our Mission"
                style={{
                  width: '100%',
                  height: '400px',
                  objectFit: 'cover',
                  borderRadius: 12,
                  position: 'relative',
                  zIndex: 1,
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Stats Section */}
      <Box sx={{ backgroundColor: '#f8fafc', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    backgroundColor: 'white',
                    borderRadius: 2,
                    border: '1px solid #e5e7eb',
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      backgroundColor: stat.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    <stat.icon sx={{ color: 'white', fontSize: 24 }} />
                  </Box>
                  <Typography variant="h3" sx={{ fontWeight: 700, color: '#1f2937', mb: 1 }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Team Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" sx={{ mb: 3, fontWeight: 600, color: '#1f2937' }}>
            Meet Our Team
          </Typography>
          <Typography variant="body1" sx={{ color: '#6b7280', fontSize: '1.125rem', maxWidth: '600px', mx: 'auto' }}>
            Our diverse team of writers, editors, and creators brings unique perspectives and expertise to every story we tell.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {teamMembers.map((member, index) => (
            <Grid item xs={12} sm={6} lg={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  borderRadius: 3,
                  border: '1px solid #e5e7eb',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      mx: 'auto',
                      mb: 2,
                      backgroundColor: member.color,
                      fontSize: '1.5rem',
                      fontWeight: 600,
                    }}
                  >
                    {member.avatar}
                  </Avatar>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 600, color: '#1f2937' }}>
                    {member.name}
                  </Typography>
                  <Chip
                    label={member.role}
                    size="small"
                    sx={{
                      mb: 2,
                      backgroundColor: `${member.color}15`,
                      color: member.color,
                      fontWeight: 500,
                    }}
                  />
                  <Typography variant="body2" sx={{ mb: 3, color: '#6b7280', lineHeight: 1.6 }}>
                    {member.bio}
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                    {member.social.email && (
                      <Button size="small" sx={{ minWidth: 'auto', p: 1 }}>
                        <Email sx={{ fontSize: 18, color: '#6b7280' }} />
                      </Button>
                    )}
                    {member.social.linkedin && (
                      <Button size="small" sx={{ minWidth: 'auto', p: 1 }}>
                        <LinkedIn sx={{ fontSize: 18, color: '#6b7280' }} />
                      </Button>
                    )}
                    {member.social.twitter && (
                      <Button size="small" sx={{ minWidth: 'auto', p: 1 }}>
                        <Twitter sx={{ fontSize: 18, color: '#6b7280' }} />
                      </Button>
                    )}
                    {member.social.github && (
                      <Button size="small" sx={{ minWidth: 'auto', p: 1 }}>
                        <GitHub sx={{ fontSize: 18, color: '#6b7280' }} />
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Values Section */}
      <Box sx={{ backgroundColor: '#f8fafc', py: 8 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h2" sx={{ mb: 3, fontWeight: 600, color: '#1f2937' }}>
              Our Values
            </Typography>
            <Typography variant="body1" sx={{ color: '#6b7280', fontSize: '1.125rem', maxWidth: '600px', mx: 'auto' }}>
              These core principles guide everything we do and shape the content we create.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3, height: '100%' }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    backgroundColor: '#2563eb',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                  }}
                >
                  <Typography variant="h4" sx={{ color: 'white', fontWeight: 700 }}>A</Typography>
                </Box>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 600, color: '#1f2937' }}>
                  Authenticity
                </Typography>
                <Typography variant="body1" sx={{ color: '#6b7280', lineHeight: 1.6 }}>
                  We believe in genuine storytelling that resonates with real experiences and honest perspectives.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3, height: '100%' }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    backgroundColor: '#dc2626',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                  }}
                >
                  <Typography variant="h4" sx={{ color: 'white', fontWeight: 700 }}>I</Typography>
                </Box>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 600, color: '#1f2937' }}>
                  Innovation
                </Typography>
                <Typography variant="body1" sx={{ color: '#6b7280', lineHeight: 1.6 }}>
                  We embrace new ideas and technologies to create fresh, engaging content that pushes boundaries.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3, height: '100%' }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    backgroundColor: '#16a34a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                  }}
                >
                  <Typography variant="h4" sx={{ color: 'white', fontWeight: 700 }}>C</Typography>
                </Box>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 600, color: '#1f2937' }}>
                  Community
                </Typography>
                <Typography variant="body1" sx={{ color: '#6b7280', lineHeight: 1.6 }}>
                  We foster meaningful connections and conversations that bring people together through shared stories.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Contact CTA */}
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ mb: 3, fontWeight: 600, color: '#1f2937' }}>
          Ready to Join Our Community?
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, color: '#6b7280', fontSize: '1.125rem', lineHeight: 1.6 }}>
          Have a story to tell? We'd love to hear from you. Reach out and let's create something amazing together.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            size="large"
            sx={{
              backgroundColor: '#2563eb',
              '&:hover': { backgroundColor: '#1d4ed8' },
              px: 4,
              py: 1.5,
            }}
          >
            Get in Touch
          </Button>
          <Button
            variant="outlined"
            size="large"
            href="/blog"
            sx={{
              borderColor: '#2563eb',
              color: '#2563eb',
              '&:hover': {
                borderColor: '#1d4ed8',
                backgroundColor: '#f0f9ff',
              },
              px: 4,
              py: 1.5,
            }}
          >
            Read Our Stories
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default AboutPage;