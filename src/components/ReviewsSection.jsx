import React, { useState, useEffect } from 'react';
import { Star, Plus, X, Heart } from 'lucide-react';
import axios from 'axios';
import './ReviewsSection.css';

const ReviewsSection = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 0,
    title: '',
    review: '',
    productType: ''
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/api/reviews');
        
        // Handle different response formats
        let reviewsData = [];
        if (Array.isArray(response.data)) {
          reviewsData = response.data;
        } else if (response.data && Array.isArray(response.data.data)) {
          reviewsData = response.data.data;
        }
        
        setReviews(reviewsData);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch reviews:', err);
        setError('Failed to load reviews. Please try again later.');
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRatingClick = (rating) => {
    setFormData(prev => ({ ...prev, rating }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.rating || !formData.review) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setSubmitLoading(true);
      setError(null);
      await axios.post('http://localhost:5000/api/reviews', formData);
      
      setFormData({
        name: '',
        email: '',
        rating: 0,
        title: '',
        review: '',
        productType: ''
      });
      setIsFormOpen(false);
      
      // Refresh reviews
      const response = await axios.get('http://localhost:5000/api/reviews');
      setReviews(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error('Failed to submit review:', err);
      setError(err.response?.data?.message || 'Failed to submit review. Please try again.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const renderStars = (rating, interactive = false, size = 20) => {
    return Array.from({ length: 5 }, (_, index) => {
      const starIndex = index + 1;
      const isFilled = interactive 
        ? (hoverRating || formData.rating) >= starIndex
        : rating >= starIndex;

      return (
        <Star
          key={index}
          size={size}
          className={`review-star ${isFilled ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
          onClick={interactive ? () => handleRatingClick(starIndex) : undefined}
          onMouseEnter={interactive ? () => setHoverRating(starIndex) : undefined}
          onMouseLeave={interactive ? () => setHoverRating(0) : undefined}
        />
      );
    });
  };

  const calculateAverageRating = () => {
    if (!reviews.length) return 0;
    const total = reviews.reduce((sum, review) => sum + (review.rating || 0), 0);
    return (total / reviews.length).toFixed(1);
  };

  if (loading) return (
    <div className="reviews-loading">
      <div className="loading-spinner"></div>
    </div>
  );

  if (error) return (
    <div className="reviews-error">
      <p className="error-message">{error}</p>
      <button 
        onClick={() => window.location.reload()}
        className="retry-button"
      >
        Retry
      </button>
    </div>
  );

  return (
    <div className="reviews-container">
      <h1 className="reviews-title">Customer Reviews</h1>
      <p className="reviews-subtitle">See what our customers are saying about us</p>

      <div className="stats-container">
        <div className="stat-card">
          <span className="stat-value">{calculateAverageRating()}</span>
          <div className="stars-container">
            {renderStars(Math.round(calculateAverageRating()), false, 24)}
          </div>
          <span className="stat-label">Average Rating</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{reviews.length}</span>
          <span className="stat-label">Total Reviews</span>
        </div>
      </div>

      <div className="add-review-container">
        <button
          onClick={() => setIsFormOpen(true)}
          className="add-review-button"
        >
          <Plus size={20} /> Share Your Experience
        </button>
      </div>

      <div className="reviews-grid">
        {reviews.length > 0 ? (
          reviews.map(review => (
            <div key={review._id || Math.random()} className="review-card">
              <div className="review-header">
                <h3 className="review-name">{review.name || 'Anonymous'}</h3>
                <div className="review-stars">
                  {renderStars(review.rating || 0)}
                </div>
              </div>
              {review.title && <p className="review-title">{review.title}</p>}
              <p className="review-text">{review.review || 'No review text provided'}</p>
              <div className="review-footer">
                <span className="review-product">{review.productType || 'General'}</span>
                <span className="review-likes">
                  <Heart size={14} className="heart-icon" /> {review.likes || 0}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="no-reviews">
            <p>No reviews yet. Be the first to review!</p>
          </div>
        )}
      </div>

      {isFormOpen && (
        <div 
          className="review-form-overlay"
          onClick={() => setIsFormOpen(false)}
        >
          <div 
            className="review-form-container"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setIsFormOpen(false)}
              className="close-form-button"
            >
              <X size={18} />
            </button>
            <h2 className="form-title">Share Your Experience</h2>

            {error && <p className="form-error">{error}</p>}

            <form onSubmit={handleSubmit} className="review-form">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Product Type</label>
                <select
                  name="productType"
                  value={formData.productType}
                  onChange={handleInputChange}
                >
                  <option value="">Select a product</option>
                  <option value="Dining Table">Dining Table</option>
                  <option value="Bookshelf">Bookshelf</option>
                  <option value="Bedroom Set">Bedroom Set</option>
                  <option value="Coffee Table">Coffee Table</option>
                  <option value="Wardrobe">Wardrobe</option>
                  <option value="Kitchen Island">Kitchen Island</option>
                </select>
              </div>

              <div className="form-group">
                <label>Review Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Your Review *</label>
                <textarea
                  name="review"
                  value={formData.review}
                  onChange={handleInputChange}
                  required
                  rows={4}
                />
              </div>

              <div className="form-group">
                <label>Rating *</label>
                <div className="rating-input">
                  <div className="stars-input">
                    {renderStars(5, true)}
                  </div>
                  <span className="rating-text">
                    {formData.rating > 0 ? `${formData.rating} Star${formData.rating > 1 ? 's' : ''}` : 'No Rating'}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={!formData.name || !formData.rating || !formData.review || submitLoading}
                className="submit-button"
              >
                {submitLoading ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;