// Utility functions for managing blog posts in localStorage

const STORAGE_KEY = 'blogspace_posts';

// Get all blog posts from localStorage
export const getBlogPosts = () => {
  try {
    const posts = localStorage.getItem(STORAGE_KEY);
    return posts ? JSON.parse(posts) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

// Save blog posts to localStorage
export const saveBlogPosts = (posts) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

// Add a new blog post
export const addBlogPost = (postData) => {
  const posts = getBlogPosts();

  // Generate new ID
  const newId = posts.length > 0 ? Math.max(...posts.map(post => post.id)) + 1 : 1;

  const newPost = {
    id: newId,
    ...postData,
    date: postData.date || new Date().toISOString().split('T')[0],
    image: postData.image || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop',
    tags: Array.isArray(postData.tags) ? postData.tags : (postData.tags ? postData.tags.split(',').map(tag => tag.trim()) : []),
    views: postData.views || 0,
    likes: postData.likes || 0,
    readTime: postData.readTime || `${Math.ceil((postData.content || '').split(' ').length / 200)} min read`
  };

  // Add to beginning of array (newest first)
  posts.unshift(newPost);

  if (saveBlogPosts(posts)) {
    return newPost;
  }
  return null;
};

// Get a specific blog post by ID
export const getBlogPostById = (id) => {
  const posts = getBlogPosts();
  const post = posts.find(p => p.id === parseInt(id));

  if (post) {
    // Increment views
    post.views += 1;
    saveBlogPosts(posts);
    return { ...post };
  }

  return null;
};

// Get filtered and paginated posts
export const getFilteredPosts = (filters = {}) => {
  let posts = getBlogPosts();

  const { keyword = '', category = '', sortBy = 'newest', page = 1, pageSize = 6 } = filters;

  // Filter by keyword
  if (keyword) {
    posts = posts.filter(post =>
      post.title.toLowerCase().includes(keyword.toLowerCase()) ||
      post.content.toLowerCase().includes(keyword.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(keyword.toLowerCase()))
    );
  }

  // Filter by category
  if (category) {
    posts = posts.filter(post =>
      post.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Sort posts
  switch (sortBy) {
    case 'oldest':
      posts.sort((a, b) => new Date(a.date) - new Date(b.date));
      break;
    case 'most-viewed':
      posts.sort((a, b) => b.views - a.views);
      break;
    case 'most-liked':
      posts.sort((a, b) => b.likes - a.likes);
      break;
    case 'newest':
    default:
      posts.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
  }

  // Pagination
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedPosts = posts.slice(startIndex, endIndex);

  return {
    posts: paginatedPosts,
    page: parseInt(page),
    pages: Math.ceil(posts.length / pageSize),
    total: posts.length
  };
};

// Get all unique categories
export const getCategories = () => {
  const posts = getBlogPosts();
  const categories = [...new Set(posts.map(post => post.category))];
  return categories;
};

// Initialize with sample data if localStorage is empty
export const initializeSampleData = () => {
  const existingPosts = getBlogPosts();

  // Always ensure we have sample data - force reset for debugging
  console.log('Current posts in localStorage:', existingPosts.length);
  
  // Clear and reset sample data
  const samplePosts = [
    {
      id: 1,
      title: "The Future of Technology: AI and Machine Learning",
      content: "Artificial Intelligence and Machine Learning are revolutionizing the way we live and work. From smart assistants to autonomous vehicles, AI is becoming an integral part of our daily lives. This technology promises to solve complex problems and create new opportunities across various industries. The rapid advancement in neural networks, deep learning, and natural language processing is opening doors to possibilities we never imagined before.",
      author: "Dr. Sarah Chen",
      date: "2024-10-01",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=400&fit=crop",
      category: "Technology",
      tags: ["AI", "Machine Learning", "Future Tech", "Innovation"],
      views: 1205,
      likes: 89,
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Mindful Living: Finding Peace in a Busy World",
      content: "In today's fast-paced world, finding moments of peace and tranquility has become more important than ever. Mindfulness practices, meditation, and conscious living can help us navigate the complexities of modern life while maintaining our mental and emotional well-being. Discover simple techniques that can transform your daily routine into a more peaceful and purposeful experience.",
      author: "Maya Patel",
      date: "2024-09-30",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop",
      category: "Wellness",
      tags: ["Mindfulness", "Meditation", "Mental Health", "Peace"],
      views: 2340,
      likes: 156,
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "Exploring Hidden Gems: Off-the-Beaten-Path Destinations",
      content: "While popular tourist destinations have their charm, there's something magical about discovering places that haven't been touched by mass tourism. From secluded beaches in remote islands to charming villages nestled in mountain valleys, these hidden gems offer authentic experiences and unforgettable memories. Join us as we explore some of the world's best-kept secrets.",
      author: "Alex Rodriguez",
      date: "2024-09-28",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=400&fit=crop",
      category: "Travel",
      tags: ["Travel", "Adventure", "Hidden Gems", "Exploration"],
      views: 1876,
      likes: 134,
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Plant-Based Nutrition: A Complete Guide to Healthy Eating",
      content: "Embracing a plant-based lifestyle can transform your health, energy levels, and overall well-being. This comprehensive guide covers everything you need to know about plant-based nutrition, from essential nutrients and meal planning to delicious recipes that will make your taste buds sing. Discover how simple dietary changes can lead to profound improvements in your health.",
      author: "Dr. Emily Johnson",
      date: "2024-09-25",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=400&fit=crop",
      category: "Health",
      tags: ["Nutrition", "Plant-Based", "Healthy Eating", "Wellness"],
      views: 987,
      likes: 67,
      readTime: "8 min read"
    },
    {
      id: 5,
      title: "The Art of Modern Web Design: Trends and Best Practices",
      content: "Web design is constantly evolving, with new trends, technologies, and user expectations shaping the digital landscape. From responsive design and user experience optimization to the latest CSS techniques and JavaScript frameworks, staying current with web design trends is essential for creating engaging and effective websites that users love.",
      author: "James Wilson",
      date: "2024-09-22",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop",
      category: "Design",
      tags: ["Web Design", "UX/UI", "Trends", "Development"],
      views: 1543,
      likes: 98,
      readTime: "6 min read"
    },
    {
      id: 6,
      title: "Capturing Life's Moments: Photography Tips for Beginners",
      content: "Photography is the art of freezing time and preserving memories. Whether you're using a smartphone or a professional camera, understanding the fundamentals of composition, lighting, and storytelling can dramatically improve your photos. Learn essential techniques that will help you capture stunning images and tell compelling visual stories.",
      author: "Lisa Thompson",
      date: "2024-09-20",
      image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=400&fit=crop",
      category: "Photography",
      tags: ["Photography", "Tips", "Composition", "Visual Arts"],
      views: 1098,
      likes: 76,
      readTime: "5 min read"
    },
    {
      id: 7,
      title: "Sustainable Fashion: Building an Eco-Friendly Wardrobe",
      content: "The fashion industry is undergoing a revolutionary transformation as consumers become more conscious of their environmental impact. Sustainable fashion isn't just about buying eco-friendly clothes; it's about creating a mindful approach to style that considers quality, longevity, and ethical production. Discover how to build a wardrobe that's both stylish and sustainable.",
      author: "Sophie Martinez",
      date: "2024-09-18",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=400&fit=crop",
      category: "Fashion",
      tags: ["Sustainable Fashion", "Eco-Friendly", "Style", "Environment"],
      views: 2156,
      likes: 189,
      readTime: "7 min read"
    },
    {
      id: 8,
      title: "The Science of Productivity: Maximizing Your Potential",
      content: "Productivity isn't about working harder; it's about working smarter. Understanding the science behind focus, motivation, and time management can help you achieve more while maintaining a healthy work-life balance. Explore evidence-based strategies that successful people use to maximize their potential and achieve their goals efficiently.",
      author: "Michael Foster",
      date: "2024-09-15",
      image: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=800&h=400&fit=crop",
      category: "Productivity",
      tags: ["Productivity", "Time Management", "Goals", "Success"],
      views: 1789,
      likes: 123,
      readTime: "6 min read"
    },
    {
      id: 9,
      title: "Home Garden Revolution: Growing Your Own Food",
      content: "There's something deeply satisfying about growing your own food. Home gardening not only provides fresh, organic produce but also connects us with nature and teaches valuable lessons about sustainability. Whether you have a large backyard or a small balcony, you can create a thriving garden that feeds both your body and soul.",
      author: "Green Thumb Gary",
      date: "2024-09-12",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=400&fit=crop",
      category: "Gardening",
      tags: ["Gardening", "Sustainable Living", "Organic", "Home Grown"],
      views: 1432,
      likes: 112,
      readTime: "8 min read"
    },
    {
      id: 10,
      title: "Digital Minimalism: Reclaiming Your Time and Attention",
      content: "In an age of constant connectivity and digital overwhelm, digital minimalism offers a path to reclaim our time, attention, and peace of mind. Learn how to create intentional boundaries with technology, reduce digital clutter, and cultivate a more meaningful relationship with the devices and platforms that shape our daily lives.",
      author: "Clara Davidson",
      date: "2024-09-10",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop",
      category: "Lifestyle",
      tags: ["Digital Wellness", "Minimalism", "Technology", "Mindfulness"],
      views: 2890,
      likes: 234,
      readTime: "7 min read"
    },
    {
      id: 11,
      title: "The Future of Remote Work: Building Distributed Teams",
      content: "Remote work has transformed from a nice-to-have perk to a fundamental shift in how we think about work and productivity. As organizations adapt to distributed teams, new challenges and opportunities emerge. Explore the strategies, tools, and cultural changes needed to build successful remote teams that thrive in the digital age.",
      author: "Rachel Kim",
      date: "2024-09-08",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop",
      category: "Business",
      tags: ["Remote Work", "Team Management", "Future of Work", "Digital"],
      views: 1654,
      likes: 145,
      readTime: "9 min read"
    },
    {
      id: 12,
      title: "Cooking Adventures: Exploring Global Cuisines at Home",
      content: "Food is one of the most beautiful ways to explore different cultures and connect with people around the world. From the spicy flavors of Thai cuisine to the comforting warmth of Italian pasta, cooking global dishes at home opens up a world of flavors and experiences. Join us on a culinary journey around the globe.",
      author: "Chef Antonio",
      date: "2024-09-05",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=400&fit=crop",
      category: "Food",
      tags: ["Cooking", "Global Cuisine", "Recipes", "Culture"],
      views: 2234,
      likes: 198,
      readTime: "6 min read"
    }
  ];

  // If no posts exist, save sample data
  if (existingPosts.length === 0) {
    console.log('No posts found, initializing with sample data...');
    saveBlogPosts(samplePosts);
  } else {
    // If posts exist but we don't have all sample posts, merge them
    const existingSampleIds = existingPosts.filter(post => post.id <= 12).map(post => post.id);
    const missingSamplePosts = samplePosts.filter(sample => !existingSampleIds.includes(sample.id));
    
    if (missingSamplePosts.length > 0) {
      console.log(`Found ${missingSamplePosts.length} missing sample posts, adding them...`);
      const userPosts = existingPosts.filter(post => post.id > 12);
      const existingSamples = existingPosts.filter(post => post.id <= 12);
      const allPosts = [...userPosts, ...existingSamples, ...missingSamplePosts];
      saveBlogPosts(allPosts);
    }
  }
  
  console.log('Sample data initialization complete.');
};

// Force reset sample data (for debugging)
export const resetSampleData = () => {
  localStorage.removeItem(STORAGE_KEY);
  initializeSampleData();
  console.log('Sample data has been reset!');
};