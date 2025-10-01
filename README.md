# Simple Blog Website (Blogger.com Style)

A minimal blog website inspired by Blogger.com design, built with React.js frontend and Node.js backend.

## 🚀 Features

- **Blogger-inspired UI** with clean, modern design
- **6 Example blog posts** with real web images from Unsplash
- **Search functionality** to find posts by keywords
- **Category filtering** (Technology, Travel, Health, Photography, etc.)
- **Responsive design** that works on all devices
- **Individual post pages** with detailed view
- **View and like counters** for each post

## 📁 Project Structure

```
blog-web/
├── backend/
│   ├── index.js          # Main server file (JavaScript)
│   ├── package.json      # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── public/           # Static files
│   ├── src/
│   │   ├── components/   # Header, Footer components
│   │   ├── pages/        # HomePage, PostDetail pages
│   │   ├── App.js        # Main React component
│   │   └── index.js      # Entry point
│   └── package.json      # Frontend dependencies
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
node index.js
```
The backend will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```
The frontend will run on `http://localhost:3000`

## 🌐 Example Blog Posts

The website includes 6 pre-loaded blog posts covering:
- **Technology**: AI and Machine Learning
- **Travel**: Top 10 Travel Destinations  
- **Health**: Nutrition Tips
- **Programming**: Web Development Trends
- **Photography**: Tips for Beginners
- **Lifestyle**: Sustainable Living

All posts include high-quality images from Unsplash and realistic content.

## 🎨 Design Features

- **Orange color scheme** (#ff5722) inspired by Blogger
- **Card-based layout** for easy browsing
- **Hover effects** and smooth transitions
- **Material UI components** for professional look
- **Category chips** and tags for organization
- **Search bar** with instant filtering

## 🔧 How to Use

1. **Browse Posts**: Visit the homepage to see all blog posts
2. **Search**: Use the search bar to find specific topics
3. **Filter by Category**: Click category buttons to filter posts
4. **Read Full Post**: Click on any post card to read the complete article
5. **View Stats**: See view counts and likes for each post

## 📱 Responsive Design

The website is fully responsive and works perfectly on:
- Desktop computers
- Tablets
- Mobile phones

## 🚀 Future Enhancements

Possible improvements:
- User authentication and login
- Admin panel for creating new posts
- Comments system
- Social media sharing
- Newsletter subscription
- SEO optimization

## 📄 License

This project is open source and available under the MIT License.