import React, { useState } from 'react';
import { 
  ChevronDown,
  ChevronRight,
  Home,
  HelpCircle,
  Truck,
  Shield,
  Hammer,
  TreePine,
  Heart,
  Clock,
  Star,
  Package,
  CreditCard,
  RefreshCw
} from 'lucide-react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set([1])); // First item open by default
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Questions', icon: HelpCircle },
    { id: 'orders', name: 'Orders & Shipping', icon: Truck },
    { id: 'products', name: 'Products & Care', icon: Heart },
    { id: 'craftsmanship', name: 'Craftsmanship', icon: Hammer },
    { id: 'sustainability', name: 'Sustainability', icon: TreePine },
    { id: 'warranty', name: 'Warranty & Returns', icon: Shield }
  ];

  const faqData = [
    {
      id: 1,
      category: 'orders',
      question: "How long does it take to craft and deliver my custom furniture?",
      answer: "Our handcrafted furniture typically takes 4-8 weeks to complete, depending on the complexity and current order volume. Each piece is meticulously crafted by our skilled artisans using traditional techniques. Delivery usually takes an additional 1-2 weeks. We'll keep you updated throughout the entire process with regular progress photos and updates.",
      icon: Clock,
      popular: true
    },
    {
      id: 2,
      category: 'products',
      question: "What types of wood do you use in your furniture?",
      answer: "We work exclusively with premium, sustainably sourced hardwoods including oak, walnut, cherry, maple, and mahogany. Each wood type is carefully selected for its grain pattern, durability, and natural beauty. We can provide detailed information about the specific wood used in any piece, including its origin and sustainability certifications.",
      icon: TreePine,
      popular: true
    },
    {
      id: 3,
      category: 'craftsmanship',
      question: "What makes your furniture different from mass-produced pieces?",
      answer: "Every piece is handcrafted by master artisans using time-honored traditional techniques passed down through generations. We use mortise and tenon joinery, hand-sanded finishes, and natural oils rather than synthetic lacquers. This results in furniture that's not only beautiful but built to last for generations, with unique character that comes from human craftsmanship.",
      icon: Hammer,
      popular: false
    },
    {
      id: 4,
      category: 'products',
      question: "How should I care for my solid wood furniture?",
      answer: "Caring for your handcrafted furniture is simple. Dust regularly with a soft, dry cloth. For deeper cleaning, use a slightly damp cloth followed by immediate drying. Apply furniture oil or wax every 6-12 months to maintain the wood's natural luster. Avoid direct sunlight and extreme temperature changes. We provide detailed care instructions with every purchase.",
      icon: Heart,
      popular: true
    },
    {
      id: 5,
      category: 'orders',
      question: "Can I customize the dimensions and finish of my furniture?",
      answer: "Absolutely! Customization is at the heart of what we do. We can adjust dimensions, change wood types, modify finishes, and even incorporate personal design elements. Our design team will work closely with you to create furniture that perfectly fits your space and style. Custom pieces may require additional time and cost.",
      icon: Star,
      popular: false
    },
    {
      id: 6,
      category: 'sustainability',
      question: "Are your furniture pieces environmentally sustainable?",
      answer: "Sustainability is core to our mission. We source all wood from responsibly managed forests with FSC certification. Our traditional crafting methods minimize waste, and we use only natural, non-toxic finishes. Many of our pieces are designed to be repairable and refinishable, ensuring they last for generations rather than ending up in landfills.",
      icon: TreePine,
      popular: false
    },
    {
      id: 7,
      category: 'warranty',
      question: "What warranty do you provide on your furniture?",
      answer: "We stand behind our craftsmanship with a comprehensive 10-year warranty covering structural integrity and craftsmanship defects. This includes joints, hardware, and finishing. Normal wear and tear is not covered, but we offer repair and refinishing services. Our furniture is built to last much longer than the warranty period.",
      icon: Shield,
      popular: true
    },
    {
      id: 8,
      category: 'orders',
      question: "What are your shipping and delivery options?",
      answer: "We offer white glove delivery service for all furniture pieces, which includes in-home delivery, unpacking, assembly if needed, and removal of packaging materials. For larger pieces, we coordinate delivery appointments and can accommodate special requirements like stairs or narrow doorways. Shipping costs vary by location and item size.",
      icon: Truck,
      popular: false
    },
    {
      id: 9,
      category: 'warranty',
      question: "What is your return and exchange policy?",
      answer: "Given the custom nature of our furniture, returns are handled on a case-by-case basis. If there's a defect or the piece doesn't match specifications, we'll make it right at no cost. For custom orders, changes can be made during the design phase. We encourage customers to visit our showroom or request samples before finalizing orders.",
      icon: RefreshCw,
      popular: false
    },
    {
      id: 10,
      category: 'orders',
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, bank transfers, and offer financing options for larger purchases. For custom orders, we typically require a 50% deposit to begin crafting, with the balance due upon completion. We also offer extended payment plans for qualified customers on orders over a certain amount.",
      icon: CreditCard,
      popular: false
    }
  ];

  const toggleItem = (id) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const filteredFAQs = selectedCategory === 'all' 
    ? faqData 
    : faqData.filter(item => item.category === selectedCategory);

  const popularFAQs = faqData.filter(item => item.popular);

  return (
    <>
      <style jsx>{`
        .faq-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #2c2c2c 0%, #3a3a3a 25%, #8B7355 50%, #6B5B4F 75%, #1a1a1a 100%);
          background-attachment: fixed;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          position: relative;
          overflow-x: hidden;
        }

        .faq-container::before {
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
          position: relative;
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

        .faq-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem 4rem;
          position: relative;
          z-index: 2;
        }

        .categories-section {
          margin-bottom: 3rem;
        }

        .categories-grid {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 2rem;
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

        .popular-section, .main-faq-section {
          margin-bottom: 3rem;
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

        .faq-grid {
          display: grid;
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .faq-item {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          border-radius: 16px;
          border: 1px solid rgba(139, 115, 85, 0.2);
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          backdrop-filter: blur(10px);
        }

        .faq-item::before {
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

        .faq-item:hover::before {
          opacity: 1;
        }

        .faq-item:hover {
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
          transform: translateY(-5px);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .faq-item.popular {
          border: 2px solid rgba(139, 115, 85, 0.4);
          background: linear-gradient(135deg, rgba(107, 91, 79, 0.3), rgba(68, 68, 68, 0.9));
        }

        .faq-item.popular::after {
          content: 'Popular';
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          padding: 0.3rem 0.8rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
          z-index: 1;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .faq-question {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem 2rem;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }

        .faq-question:hover {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.1), rgba(107, 91, 79, 0.05));
        }

        .question-icon {
          background: linear-gradient(135deg, #6B5B4F, #8B7355);
          color: #F5F5DC;
          padding: 0.7rem;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .faq-item:hover .question-icon {
          transform: scale(1.05);
          box-shadow: 0 6px 20px rgba(139, 115, 85, 0.4);
        }

        .question-text {
          flex: 1;
          font-size: 1.1rem;
          font-weight: 600;
          color: #F5F5DC;
          line-height: 1.4;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .toggle-icon {
          color: #B8A082;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          flex-shrink: 0;
          filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
        }

        .faq-item.open .toggle-icon {
          transform: rotate(180deg);
          color: #D4C4A8;
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0;
        }

        .faq-item.open .faq-answer {
          max-height: 300px;
          opacity: 1;
        }

        .answer-content {
          padding: 0 2rem 2rem;
          padding-left: 4.5rem;
          color: #D4C4A8;
          line-height: 1.7;
          font-size: 1rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .stats-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          margin: 3rem 0;
          padding: 2rem 0;
        }

        .stat-card {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          padding: 2rem;
          border-radius: 16px;
          text-align: center;
          border: 1px solid rgba(139, 115, 85, 0.2);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          transition: all 0.4s ease;
          backdrop-filter: blur(10px);
          position: relative;
          overflow: hidden;
        }

        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.05), rgba(107, 91, 79, 0.03));
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .stat-card:hover::before {
          opacity: 1;
        }

        .stat-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 48px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .stat-icon {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          padding: 1rem;
          border-radius: 50%;
          display: inline-block;
          margin-bottom: 1rem;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }

        .stat-card:hover .stat-icon {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 6px 24px rgba(139, 115, 85, 0.4);
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: #F5F5DC;
          display: block;
          margin-bottom: 0.5rem;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .stat-label {
          color: #B8A082;
          font-weight: 500;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .contact-cta {
          background: linear-gradient(135deg, rgba(107, 91, 79, 0.2), rgba(68, 68, 68, 0.3));
          border-radius: 20px;
          padding: 3rem 2rem;
          text-align: center;
          border: 1px solid rgba(139, 115, 85, 0.3);
          backdrop-filter: blur(15px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          position: relative;
          overflow: hidden;
        }

        .contact-cta::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(139, 115, 85, 0.1) 90deg, transparent 180deg);
          animation: rotate 20s linear infinite;
          pointer-events: none;
        }

        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .cta-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 1rem;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
          position: relative;
          z-index: 2;
        }

        .cta-text {
          color: #D4C4A8;
          font-size: 1.1rem;
          margin-bottom: 2rem;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
          position: relative;
          z-index: 2;
        }

        .cta-button {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #6B5B4F, #8B7355);
          color: #F5F5DC;
          padding: 1rem 2rem;
          border: none;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          text-decoration: none;
          position: relative;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
          z-index: 2;
        }

        .cta-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.2), transparent);
          transition: left 0.6s ease;
        }

        .cta-button:hover::before {
          left: 100%;
        }

        .cta-button:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 12px 30px rgba(139, 115, 85, 0.4);
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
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
          
          .categories-grid {
            gap: 0.5rem;
          }
          
          .category-button {
            font-size: 0.9rem;
            padding: 0.6rem 1rem;
          }
          
          .faq-question {
            padding: 1rem 1.5rem;
            gap: 0.8rem;
          }
          
          .question-text {
            font-size: 1rem;
          }
          
          .answer-content {
            padding: 0 1.5rem 1.5rem;
            padding-left: 3.8rem;
          }
          
          .stats-section {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
          
          .contact-cta {
            padding: 2rem 1rem;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }
          
          .categories-grid {
            flex-direction: column;
            align-items: center;
          }
          
          .faq-question {
            padding: 1rem;
            gap: 0.5rem;
          }
          
          .answer-content {
            padding: 0 1rem 1rem;
            padding-left: 3rem;
          }
          
          .stats-section {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="faq-container">
        <div className="hero-section">
          <div className="hero-content">
            <div className="breadcrumb">
              <Home size={16} />
              <a href="#" onClick={(e) => e.preventDefault()}>Home</a>
              <ChevronRight size={16} />
              <span>FAQ</span>
            </div>
            <h1 className="hero-title">Frequently Asked Questions</h1>
            <p className="hero-subtitle">
              Everything you need to know about our handcrafted furniture, 
              processes, and services
            </p>
          </div>
        </div>

        <div className="faq-content">
          <div className="categories-section">
            <div className="categories-grid">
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

          <div className="stats-section">
            <div className="stat-card">
              <div className="stat-icon">
                <HelpCircle size={24} />
              </div>
              <span className="stat-number">50+</span>
              <span className="stat-label">Questions Answered</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <Star size={24} />
              </div>
              <span className="stat-number">4.9</span>
              <span className="stat-label">Customer Rating</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <Clock size={24} />
              </div>
              <span className="stat-number">24h</span>
              <span className="stat-label">Response Time</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <Package size={24} />
              </div>
              <span className="stat-number">1000+</span>
              <span className="stat-label">Pieces Crafted</span>
            </div>
          </div>

          {selectedCategory === 'all' && popularFAQs.length > 0 && (
            <div className="popular-section">
              <h2 className="section-title">Popular Questions</h2>
              <div className="faq-grid">
                {popularFAQs.slice(0, 3).map((faq) => {
                  const IconComponent = faq.icon;
                  return (
                    <div key={`popular-${faq.id}`} className={`faq-item popular ${openItems.has(faq.id) ? 'open' : ''}`}>
                      <div className="faq-question" onClick={() => toggleItem(faq.id)}>
                        <div className="question-icon">
                          <IconComponent size={20} />
                        </div>
                        <span className="question-text">{faq.question}</span>
                        <ChevronDown size={20} className="toggle-icon" />
                      </div>
                      <div className="faq-answer">
                        <div className="answer-content">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="main-faq-section">
            <h2 className="section-title">
              {selectedCategory === 'all' ? 'All Questions' : categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <div className="faq-grid">
              {filteredFAQs.map((faq) => {
                const IconComponent = faq.icon;
                return (
                  <div key={faq.id} className={`faq-item ${faq.popular ? 'popular' : ''} ${openItems.has(faq.id) ? 'open' : ''}`}>
                    <div className="faq-question" onClick={() => toggleItem(faq.id)}>
                      <div className="question-icon">
                        <IconComponent size={20} />
                      </div>
                      <span className="question-text">{faq.question}</span>
                      <ChevronDown size={20} className="toggle-icon" />
                    </div>
                    <div className="faq-answer">
                      <div className="answer-content">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="contact-cta">
            <h3 className="cta-title">Still have questions?</h3>
            <p className="cta-text">
              Our expert craftsmen and customer service team are here to help you find the perfect 
              handcrafted furniture for your home.
            </p>
            <a href="#" onClick={(e) => e.preventDefault()} className="cta-button">
              <HelpCircle size={20} />
              Contact Our Experts
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQ;