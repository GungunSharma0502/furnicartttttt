import React, { useState } from 'react';
import { 
  Calendar,
  User,
  Clock,
  ArrowRight,
  Search,
  Filter,
  BookOpen,
  Hammer,
  TreePine,
  Heart,
  Share2,
  MessageCircle,
  Eye,
  Star,
  Tag,
  ChevronRight,
  Home
} from 'lucide-react';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [likedPosts, setLikedPosts] = useState(new Set());

  const categories = [
    { id: 'all', name: 'All Posts', icon: BookOpen },
    { id: 'furniture-care', name: 'Furniture Care', icon: Heart },
    { id: 'design-tips', name: 'Design Tips', icon: Star },
    { id: 'craftsmanship', name: 'Craftsmanship', icon: Hammer },
    { id: 'sustainability', name: 'Sustainability', icon: TreePine }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "The Art of Wood Finishing: Bringing Out Natural Beauty",
      excerpt: "Discover the traditional techniques and modern innovations that make our furniture pieces truly shine. From hand-sanding to natural oil finishes.",
      category: 'craftsmanship',
      author: 'Michael Chen',
      date: '2025-01-15',
      readTime: '8 min read',
      views: 1240,
      comments: 23,
      featured: true,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=400&fit=crop',
      tags: ['Woodworking', 'Finishing', 'Traditional Crafts']
    },
    {
      id: 2,
      title: "Sustainable Furniture: Why It Matters for Your Home",
      excerpt: "Learn how choosing eco-friendly furniture not only benefits the environment but also creates healthier, more beautiful living spaces.",
      category: 'sustainability',
      author: 'James Thompson',
      date: '2025-01-12',
      readTime: '6 min read',
      views: 890,
      comments: 17,
      featured: true,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=400&fit=crop',
      tags: ['Eco-Friendly', 'Sustainability', 'Environment']
    },
    {
      id: 3,
      title: "Small Space, Big Style: Maximizing Your Living Area",
      excerpt: "Transform cramped quarters into functional, stylish spaces with our expert design tips and space-saving furniture solutions.",
      category: 'design-tips',
      author: 'Sarah Rodriguez',
      date: '2025-01-10',
      readTime: '5 min read',
      views: 2100,
      comments: 34,
      featured: false,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=300&fit=crop',
      tags: ['Small Spaces', 'Interior Design', 'Organization']
    },
    {
      id: 4,
      title: "Caring for Your Solid Wood Furniture",
      excerpt: "Essential maintenance tips to keep your handcrafted furniture looking beautiful for generations to come.",
      category: 'furniture-care',
      author: 'Michael Chen',
      date: '2025-01-08',
      readTime: '7 min read',
      views: 756,
      comments: 19,
      featured: false,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=300&fit=crop',
      tags: ['Maintenance', 'Wood Care', 'Longevity']
    },
    {
      id: 5,
      title: "The History of Traditional Joinery Techniques",
      excerpt: "Explore the time-honored methods that have been passed down through generations of master craftsmen.",
      category: 'craftsmanship',
      author: 'Michael Chen',
      date: '2025-01-05',
      readTime: '10 min read',
      views: 432,
      comments: 12,
      featured: false,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=300&fit=crop',
      tags: ['Traditional', 'Joinery', 'History']
    },
    {
      id: 6,
      title: "Color Psychology in Interior Design",
      excerpt: "Understand how different colors affect mood and atmosphere in your living spaces, and choose wisely.",
      category: 'design-tips',
      author: 'Sarah Rodriguez',
      date: '2025-01-03',
      readTime: '6 min read',
      views: 1834,
      comments: 28,
      featured: false,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=300&fit=crop',
      tags: ['Color Theory', 'Psychology', 'Interior Design']
    }
  ];

  const toggleLike = (postId) => {
    const newLikedPosts = new Set(likedPosts);
    if (newLikedPosts.has(postId)) {
      newLikedPosts.delete(postId);
    } else {
      newLikedPosts.add(postId);
    }
    setLikedPosts(newLikedPosts);
  };

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div className="blog-container">
      <style jsx>{`
        .blog-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #2c2c2c 0%, #3a3a3a 25%, #8B7355 50%, #6B5B4F 75%, #1a1a1a 100%);
          background-attachment: fixed;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          position: relative;
          overflow-x: hidden;
        }

        .blog-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 20% 30%, rgba(139, 115, 85, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 80% 70%, rgba(107, 91, 79, 0.08) 0%, transparent 50%),
                      radial-gradient(circle at 50% 50%, rgba(44, 44, 44, 0.05) 0%, transparent 70%);
          pointer-events: none;
        }

        .hero-section {
          padding: 4rem 0 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .hero-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          animation: fadeInUp 0.8s ease;
          position: relative;
          z-index: 2;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
          color: #B8A082;
          font-size: 0.9rem;
        }

        .breadcrumb a {
          color: #D4C4A8;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .breadcrumb a:hover {
          color: #F5F5DC;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 900;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #F5F5DC, #D4C4A8, #B8A082);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.1;
          position: relative;
          animation: shimmer 3s ease-in-out infinite;
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .hero-subtitle {
          font-size: 1.3rem;
          color: #B8A082;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
          font-weight: 300;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .blog-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem 4rem;
          position: relative;
          z-index: 2;
        }

        .blog-controls {
          display: flex;
          gap: 2rem;
          margin-bottom: 3rem;
          align-items: center;
          flex-wrap: wrap;
          justify-content: center;
        }

        .search-container {
          position: relative;
          flex: 1;
          max-width: 400px;
        }

        .search-input {
          width: 100%;
          padding: 1rem 1rem 1rem 3rem;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.8), rgba(44, 44, 44, 0.9));
          border: 2px solid rgba(139, 115, 85, 0.3);
          border-radius: 50px;
          font-size: 1rem;
          color: #D4C4A8;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .search-input::placeholder {
          color: #B8A082;
        }

        .search-input:focus {
          outline: none;
          border-color: #8B7355;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 1));
          box-shadow: 0 5px 15px rgba(139, 115, 85, 0.3);
          color: #F5F5DC;
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #B8A082;
        }

        .categories-filter {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .category-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.8), rgba(44, 44, 44, 0.9));
          border: 2px solid rgba(139, 115, 85, 0.3);
          border-radius: 50px;
          font-weight: 600;
          color: #D4C4A8;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(10px);
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .category-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.1), transparent);
          transition: left 0.6s ease;
        }

        .category-button:hover::before {
          left: 100%;
        }

        .category-button.active {
          background: linear-gradient(135deg, #8B7355, #6B5B4F, #4A4A4A);
          color: #F5F5DC;
          border-color: #B8A082;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(139, 115, 85, 0.4);
        }

        .category-button:hover:not(.active) {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.3), rgba(107, 91, 79, 0.4));
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
          border-color: rgba(212, 196, 168, 0.5);
        }

        .featured-section {
          margin-bottom: 4rem;
        }

        .section-title {
          font-size: 2.2rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 2rem;
          text-align: center;
          position: relative;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 3px;
          background: linear-gradient(135deg, #8B7355, #B8A082, #D4C4A8);
          border-radius: 2px;
          box-shadow: 0 2px 8px rgba(139, 115, 85, 0.3);
        }

        .featured-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .featured-card {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(139, 115, 85, 0.2);
          position: relative;
          backdrop-filter: blur(15px);
        }

        .featured-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(139, 115, 85, 0.5), transparent);
          opacity: 0.8;
        }

        .featured-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .card-image {
          width: 100%;
          height: 250px;
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          position: relative;
          overflow: hidden;
        }

        .featured-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          z-index: 2;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .card-content {
          padding: 2rem;
        }

        .card-meta {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 1rem;
          font-size: 0.9rem;
          color: #B8A082;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .card-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 1rem;
          line-height: 1.3;
          transition: color 0.3s ease;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .featured-card:hover .card-title {
          color: #D4C4A8;
        }

        .card-excerpt {
          color: #D4C4A8;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .card-tags {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .tag {
          background: rgba(139, 115, 85, 0.2);
          color: #B8A082;
          padding: 0.3rem 0.8rem;
          border-radius: 15px;
          font-size: 0.8rem;
          font-weight: 500;
          border: 1px solid rgba(139, 115, 85, 0.3);
          backdrop-filter: blur(5px);
        }

        .card-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .action-button {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          background: none;
          border: none;
          color: #B8A082;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.9rem;
        }

        .action-button:hover {
          color: #D4C4A8;
          transform: scale(1.05);
        }

        .action-button.liked {
          color: #8B7355;
        }

        .read-more-btn {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 25px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }

        .read-more-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.2), transparent);
          transition: left 0.6s ease;
        }

        .read-more-btn:hover::before {
          left: 100%;
        }

        .read-more-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(139, 115, 85, 0.4);
          background: linear-gradient(135deg, #6B5B4F, #8B7355);
        }

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }

        .blog-card {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.8), rgba(44, 44, 44, 0.9));
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(139, 115, 85, 0.2);
          backdrop-filter: blur(10px);
          position: relative;
        }

        .blog-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(139, 115, 85, 0.3), transparent);
          opacity: 0.6;
        }

        .blog-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .blog-card .card-image {
          height: 200px;
        }

        .blog-card .card-content {
          padding: 1.5rem;
        }

        .blog-card .card-title {
          font-size: 1.2rem;
          margin-bottom: 0.8rem;
        }

        .no-results {
          text-align: center;
          padding: 4rem 2rem;
          color: #D4C4A8;
        }

        .no-results-icon {
          margin-bottom: 1rem;
          opacity: 0.5;
          color: #B8A082;
        }

        .no-results-title {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #F5F5DC;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .no-results-text {
          font-size: 1.1rem;
          opacity: 0.8;
          color: #B8A082;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .blog-controls {
            flex-direction: column;
            gap: 1.5rem;
          }
          
          .categories-filter {
            gap: 0.5rem;
          }
          
          .category-button {
            font-size: 0.9rem;
            padding: 0.6rem 1rem;
          }
          
          .featured-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          
          .featured-card .card-image {
            height: 200px;
          }
          
          .blog-grid {
            grid-template-columns: 1fr;
          }
          
          .card-footer {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }
          
          .featured-grid {
            grid-template-columns: 1fr;
          }
          
          .blog-card .card-content {
            padding: 1rem;
          }
          
          .categories-filter {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>

      <div className="hero-section">
        <div className="hero-content">
          <div className="breadcrumb">
            <Home size={16} />
            <a href="#" onClick={(e) => e.preventDefault()}>Home</a>
            <ChevronRight size={16} />
            <span>Blog</span>
          </div>
          <h1 className="hero-title">FurniCraft Blog</h1>
          <p className="hero-subtitle">
            Discover expert insights, design inspiration, and craftsmanship stories 
            from the world of handmade furniture
          </p>
        </div>
      </div>

      <div className="blog-content">
        <div className="blog-controls">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="categories-filter">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`category-button ${selectedCategory === category.id ? 'active' : ''}`}
                >
                  <Icon size={16} />
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="no-results">
            <BookOpen size={60} className="no-results-icon" />
            <h3 className="no-results-title">No articles found</h3>
            <p className="no-results-text">
              Try adjusting your search or browse our categories
            </p>
          </div>
        ) : (
          <>
            {featuredPosts.length > 0 && (
              <div className="featured-section">
                <h2 className="section-title">Featured Articles</h2>
                <div className="featured-grid">
                  {featuredPosts.map((post) => (
                    <article key={post.id} className="featured-card">
                      <div className="card-image">
                        <div className="featured-badge">Featured</div>
                      </div>
                      <div className="card-content">
                        <div className="card-meta">
                          <div className="meta-item">
                            <User size={14} />
                            {post.author}
                          </div>
                          <div className="meta-item">
                            <Calendar size={14} />
                            {new Date(post.date).toLocaleDateString()}
                          </div>
                          <div className="meta-item">
                            <Clock size={14} />
                            {post.readTime}
                          </div>
                        </div>
                        <h3 className="card-title">{post.title}</h3>
                        <p className="card-excerpt">{post.excerpt}</p>
                        <div className="card-footer">
                          <div className="card-tags">
                            {post.tags.slice(0, 2).map((tag, index) => (
                              <span key={index} className="tag">
                                <Tag size={12} />
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="card-actions">
                            <button 
                              className={`action-button ${likedPosts.has(post.id) ? 'liked' : ''}`}
                              onClick={() => toggleLike(post.id)}
                            >
                              <Heart size={16} fill={likedPosts.has(post.id) ? 'currentColor' : 'none'} />
                            </button>
                            <div className="action-button">
                              <Eye size={16} />
                              {post.views}
                            </div>
                            <div className="action-button">
                              <MessageCircle size={16} />
                              {post.comments}
                            </div>
                          </div>
                        </div>
                        <a href="#" onClick={(e) => e.preventDefault()} className="read-more-btn">
                          Read More
                          <ArrowRight size={16} />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {regularPosts.length > 0 && (
              <div className="regular-posts">
                <h2 className="section-title">Latest Articles</h2>
                <div className="blog-grid">
                  {regularPosts.map((post) => (
                    <article key={post.id} className="blog-card">
                      <div className="card-image">
                        <img
                          src={post.image}
                          alt={post.title}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: 'inherit'
                          }}
                        />
                        <div className="featured-badge">Featured</div>
                      </div>
                      <div className="card-content">
                        <div className="card-meta">
                          <div className="meta-item">
                            <User size={14} />
                            {post.author}
                          </div>
                          <div className="meta-item">
                            <Calendar size={14} />
                            {new Date(post.date).toLocaleDateString()}
                          </div>
                          <div className="meta-item">
                            <Clock size={14} />
                            {post.readTime}
                          </div>
                        </div>
                        <h3 className="card-title">{post.title}</h3>
                        <p className="card-excerpt">{post.excerpt}</p>
                        <div className="card-footer">
                          <div className="card-tags">
                            {post.tags.slice(0, 2).map((tag, index) => (
                              <span key={index} className="tag">
                                <Tag size={12} />
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="card-actions">
                            <button 
                              className={`action-button ${likedPosts.has(post.id) ? 'liked' : ''}`}
                              onClick={() => toggleLike(post.id)}
                            >
                              <Heart size={16} fill={likedPosts.has(post.id) ? 'currentColor' : 'none'} />
                            </button>
                            <div className="action-button">
                              <Eye size={16} />
                              {post.views}
                            </div>
                            <div className="action-button">
                              <MessageCircle size={16} />
                              {post.comments}
                            </div>
                          </div>
                        </div>
                        <a href="#" onClick={(e) => e.preventDefault()} className="read-more-btn">
                          Read More
                          <ArrowRight size={16} />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Blog;