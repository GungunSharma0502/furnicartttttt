import React, { useState } from 'react';
import { 
  Send, 
  User, 
  Mail, 
  Phone, 
  MessageSquare, 
  MapPin, 
  Clock, 
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Home
} from 'lucide-react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.phone && !validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIsLoading(false);
      setIsSubmitted(true);
      
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      }, 3000);
    } catch (error) {
      console.error('Submission error:', error);
      setIsLoading(false);
      alert(`Failed to submit form: ${error.message}`);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: ['123 Furniture Street', 'Design District, NY 10001']
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543']
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@furnicraft.com', 'support@furnicraft.com']
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat - Sun: 10:00 AM - 4:00 PM']
    }
  ];

  return (
    <>
      <style jsx>{`
        .contact-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #2c2c2c 0%, #3a3a3a 25%, #8B7355 50%, #6B5B4F 75%, #1a1a1a 100%);
          background-attachment: fixed;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          position: relative;
          overflow-x: hidden;
        }

        .contact-container::before {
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

        .contact-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          position: relative;
          z-index: 2;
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
          position: relative;
        }

        .breadcrumb a:hover {
          color: #F5F5DC;
        }

        .main-title {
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

        .subtitle {
          font-size: 1.3rem;
          color: #B8A082;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
          font-weight: 300;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          margin-bottom: 3rem;
        }

        .content-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: start;
          padding-bottom: 4rem;
        }

        .form-section {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          backdrop-filter: blur(15px);
          border-radius: 24px;
          padding: 3rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(139, 115, 85, 0.2);
          animation: slideInLeft 0.8s ease;
          position: relative;
          overflow: hidden;
        }

        .form-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(139, 115, 85, 0.5), transparent);
          opacity: 0.8;
        }

        .info-section {
          animation: slideInRight 0.8s ease;
        }

        .form-title {
          font-size: 2rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 2rem;
          text-align: center;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .form-group {
          margin-bottom: 2rem;
          position: relative;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-input, .form-textarea, .form-select {
          width: 100%;
          padding: 1rem;
          border: 2px solid rgba(139, 115, 85, 0.2);
          border-radius: 12px;
          font-size: 1rem;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.8), rgba(44, 44, 44, 0.9));
          color: #F5F5DC;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          outline: none;
          font-family: inherit;
          backdrop-filter: blur(5px);
        }

        .form-input::placeholder, .form-textarea::placeholder {
          color: #B8A082;
        }

        .form-textarea {
          min-height: 120px;
          resize: vertical;
          padding-top: 1rem;
        }

        .form-input:focus, .form-textarea:focus, .form-select:focus {
          border-color: #8B7355;
          box-shadow: 0 0 0 3px rgba(139, 115, 85, 0.2);
          transform: translateY(-1px);
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.1), rgba(68, 68, 68, 0.9));
        }

        .form-input.error, .form-textarea.error, .form-select.error {
          border-color: #e74c3c;
          background: linear-gradient(135deg, rgba(231, 76, 60, 0.05), rgba(68, 68, 68, 0.9));
        }

        .error-message {
          color: #e74c3c;
          font-size: 0.85rem;
          margin-top: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          animation: slideInError 0.3s ease;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .submit-btn {
          width: 100%;
          padding: 1.25rem;
          background: linear-gradient(135deg, #6B5B4F, #8B7355);
          color: #F5F5DC;
          border: none;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(139, 115, 85, 0.4);
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
        }

        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .submit-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.2), transparent);
          transition: left 0.6s ease;
        }

        .submit-btn:hover::before {
          left: 100%;
        }

        .loading-spinner {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(245, 245, 220, 0.3);
          border-radius: 50%;
          border-top-color: #F5F5DC;
          animation: spin 1s linear infinite;
        }

        .success-message {
          background: linear-gradient(135deg, rgba(46, 125, 50, 0.2), rgba(76, 175, 80, 0.1));
          color: #4caf50;
          border: 1px solid rgba(76, 175, 80, 0.3);
          border-radius: 12px;
          padding: 1rem;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          animation: slideInSuccess 0.5s ease;
          backdrop-filter: blur(10px);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .info-card {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          backdrop-filter: blur(15px);
          border-radius: 20px;
          padding: 2rem;
          margin-bottom: 2rem;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(139, 115, 85, 0.2);
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .info-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(139, 115, 85, 0.5), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .info-card:hover::before {
          opacity: 1;
        }

        .info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .info-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .info-icon {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          padding: 0.75rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }

        .info-card:hover .info-icon {
          transform: scale(1.05);
          box-shadow: 0 6px 20px rgba(139, 115, 85, 0.4);
        }

        .info-title {
          font-size: 1.3rem;
          font-weight: 600;
          color: #F5F5DC;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .info-details {
          color: #D4C4A8;
          line-height: 1.6;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .info-detail {
          margin-bottom: 0.25rem;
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

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInError {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInSuccess {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .content-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .form-section {
            padding: 2rem;
          }
          
          .main-title {
            font-size: 2.5rem;
          }
          
          .form-row {
            grid-template-columns: 1fr;
          }
          
          .contact-wrapper {
            padding: 0 1rem;
          }
        }

        @media (max-width: 480px) {
          .main-title {
            font-size: 2rem;
          }
          
          .form-section {
            padding: 1.5rem;
          }
          
          .info-card {
            padding: 1.5rem;
          }
        }
      `}</style>

      <div className="contact-container">
        <div className="hero-section">
          <div className="hero-content">
            <div className="breadcrumb">
              <Home size={16} />
              <a href="#" onClick={(e) => e.preventDefault()}>Home</a>
              <ChevronRight size={16} />
              <span>Contact Us</span>
            </div>
            <h1 className="main-title">Contact Us</h1>
            <p className="subtitle">
              Have questions about our handcrafted furniture collection? We'd love to hear from you. 
              Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>

        <div className="contact-wrapper">
          <div className="content-grid">
            <div className="form-section">
              <h2 className="form-title">Send us a Message</h2>
              
              {isSubmitted && (
                <div className="success-message">
                  <CheckCircle size={20} />
                  Thank you! Your message has been sent successfully. We'll get back to you soon.
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`form-input ${errors.name ? 'error' : ''}`}
                  />
                  {errors.name && (
                    <div className="error-message">
                      <AlertCircle size={16} />
                      {errors.name}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`form-input ${errors.email ? 'error' : ''}`}
                  />
                  {errors.email && (
                    <div className="error-message">
                      <AlertCircle size={16} />
                      {errors.email}
                    </div>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number (Optional)"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`form-input ${errors.phone ? 'error' : ''}`}
                  />
                  {errors.phone && (
                    <div className="error-message">
                      <AlertCircle size={16} />
                      {errors.phone}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`form-select ${errors.subject ? 'error' : ''}`}
                  >
                    <option value="">Select Subject *</option>
                    <option value="general">General Inquiry</option>
                    <option value="product">Product Information</option>
                    <option value="custom">Custom Orders</option>
                    <option value="support">Customer Support</option>
                    <option value="shipping">Shipping & Delivery</option>
                    <option value="warranty">Warranty Claims</option>
                  </select>
                  {errors.subject && (
                    <div className="error-message">
                      <AlertCircle size={16} />
                      {errors.subject}
                    </div>
                  )}
                </div>
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message *"
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`form-textarea ${errors.message ? 'error' : ''}`}
                  rows="5"
                />
                {errors.message && (
                  <div className="error-message">
                    <AlertCircle size={16} />
                    {errors.message}
                  </div>
                )}
              </div>

              <button 
                onClick={handleSubmit}
                className="submit-btn"
                disabled={isLoading || isSubmitted}
              >
                {isLoading ? (
                  <div className="loading-spinner" />
                ) : isSubmitted ? (
                  <>
                    <CheckCircle size={18} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </div>

            <div className="info-section">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={index} className="info-card">
                    <div className="info-header">
                      <div className="info-icon">
                        <Icon size={24} />
                      </div>
                      <h3 className="info-title">{info.title}</h3>
                    </div>
                    <div className="info-details">
                      {info.details.map((detail, idx) => (
                        <div key={idx} className="info-detail">
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;