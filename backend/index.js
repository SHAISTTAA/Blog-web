const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/build')));

// Enhanced blog data with more posts and variety
let sampleBlogs = [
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

// API Routes
app.get('/api/posts', (req, res) => {
  const { page = 1, keyword = '', category = '' } = req.query;
  let filteredPosts = sampleBlogs;

  // Filter by keyword
  if (keyword) {
    filteredPosts = filteredPosts.filter(post =>
      post.title.toLowerCase().includes(keyword.toLowerCase()) ||
      post.content.toLowerCase().includes(keyword.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(keyword.toLowerCase()))
    );
  }

  // Filter by category
  if (category) {
    filteredPosts = filteredPosts.filter(post =>
      post.category.toLowerCase() === category.toLowerCase()
    );
  }

  const pageSize = 6;
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  res.json({
    posts: paginatedPosts,
    page: parseInt(page),
    pages: Math.ceil(filteredPosts.length / pageSize),
    total: filteredPosts.length
  });
});

app.get('/api/posts/:id', (req, res) => {
  const { id } = req.params;
  const post = sampleBlogs.find(p => p.id === parseInt(id));
  
  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  // Increment views
  post.views += 1;
  
  res.json(post);
});

// Create new blog post
app.post('/api/posts', (req, res) => {
  const { title, content, author, category, date, image, tags, views = 0, likes = 0, readTime } = req.body;

  // Validate required fields
  if (!title || !content || !author || !category) {
    return res.status(400).json({ message: 'Title, content, author, and category are required' });
  }

  // Generate new ID
  const newId = Math.max(...sampleBlogs.map(post => post.id)) + 1;

  // Create new blog post
  const newPost = {
    id: newId,
    title,
    content,
    author,
    category,
    date: date || new Date().toISOString().split('T')[0],
    image: image || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop',
    tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(tag => tag.trim()) : []),
    views: parseInt(views) || 0,
    likes: parseInt(likes) || 0,
    readTime: readTime || `${Math.ceil(content.split(' ').length / 200)} min read`
  };

  // Add to sampleBlogs array
  sampleBlogs.unshift(newPost); // Add to beginning for latest posts

  res.status(201).json(newPost);
});

// Get categories
app.get('/api/categories', (req, res) => {
  const categories = [...new Set(sampleBlogs.map(post => post.category))];
  res.json(categories);
});

// Serve React app
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.json({ message: 'Backend API is running!' });
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});