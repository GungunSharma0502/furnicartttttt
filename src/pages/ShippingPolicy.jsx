import React, { useState } from 'react';
import { 
  Truck,
  Package,
  Clock,
  MapPin,
  DollarSign,
  Shield,
  Calendar,
  Home,
  Hammer,
  TreePine,
  CheckCircle,
  AlertTriangle,
  Info,
  ChevronDown,
  ChevronUp,
  ChevronRight
} from 'lucide-react';

const ShippingPolicy = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const shippingOptions = [
    {
      icon: Truck,
      title: "Standard Shipping",
      time: "5-7 Business Days",
      cost: "Free on orders $499+",
      description: "Reliable delivery for most furniture items"
    },
    {
      icon: Clock,
      title: "Express Shipping", 
      time: "2-3 Business Days",
      cost: "$99 - $199",
      description: "Faster delivery for urgent orders"
    },
    {
      icon: Home,
      title: "White Glove Delivery",
      time: "7-14 Business Days", 
      cost: "$199 - $399",
      description: "Full-service delivery and assembly"
    }
  ];

  const deliveryZones = [
    {
      zone: "Zone 1 - Local",
      areas: "Within 50 miles of our warehouse",
      time: "1-3 Business Days",
      cost: "From $49"
    },
    {
      zone: "Zone 2 - Regional", 
      areas: "Major metropolitan areas",
      time: "3-5 Business Days",
      cost: "From $99"
    },
    {
      zone: "Zone 3 - National",
      areas: "All other locations",
      time: "5-10 Business Days", 
      cost: "From $149"
    }
  ];

  const faqs = [
    {
      question: "Do you ship internationally?",
      answer: "Currently, we only ship within the continental United States. We're working on expanding our international shipping options."
    },
    {
      question: "Can I track my order?",
      answer: "Yes! Once your order ships, you'll receive a tracking number via email. You can also track your order through your account on our website."
    },
    {
      question: "What if my furniture arrives damaged?",
      answer: "We inspect all items before shipping, but if damage occurs during transit, please contact us within 48 hours. We'll arrange for replacement or repair at no cost to you."
    },
    {
      question: "Can I change my delivery address?",
      answer: "You can change your delivery address up to 24 hours before your scheduled delivery. Contact our customer service team to make changes."
    },
    {
      question: "Do you deliver to apartments?",
      answer: "Yes, we deliver to apartments, condos, and multi-story buildings. Additional fees may apply for deliveries requiring stairs or elevators."
    }
  ];

  return (
    <>
      <style jsx>{`
        .shipping-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #2c2c2c 0%, #3a3a3a 25%, #8B7355 50%, #6B5B4F 75%, #1a1a1a 100%);
          background-attachment: fixed;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          position: relative;
          overflow-x: hidden;
        }

        .shipping-container::before {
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

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
          position: relative;
          z-index: 2;
        }

        .header-section {
          padding: 4rem 0 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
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

        .brand-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          font-size: 2rem;
          font-weight: 800;
          background: linear-gradient(135deg, #8B7355, #B8A082);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          animation: shimmer 3s ease-in-out infinite;
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .page-title {
          font-size: 3.5rem;
          font-weight: 900;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #F5F5DC, #D4C4A8, #B8A082);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.1;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          animation: shimmer 3s ease-in-out infinite;
        }

        .page-subtitle {
          font-size: 1.3rem;
          color: #B8A082;
          margin-bottom: 2rem;
          line-height: 1.6;
          font-weight: 300;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .content-section {
          margin-bottom: 4rem;
        }

        .section-title {
          font-size: 2.2rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          position: relative;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 60px;
          height: 3px;
          background: linear-gradient(135deg, #8B7355, #B8A082, #D4C4A8);
          border-radius: 2px;
          box-shadow: 0 2px 8px rgba(139, 115, 85, 0.3);
        }

        .shipping-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .shipping-card {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          backdrop-filter: blur(15px);
          border-radius: 20px;
          padding: 2.5rem 2rem;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(139, 115, 85, 0.2);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          position: relative;
          overflow: hidden;
        }

        .shipping-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.1), transparent);
          transition: left 0.6s ease;
        }

        .shipping-card:hover::before {
          left: 100%;
        }

        .shipping-card::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, transparent, rgba(139, 115, 85, 0.5), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .shipping-card:hover::after {
          opacity: 1;
        }

        .shipping-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .card-icon {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }

        .shipping-card:hover .card-icon {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 6px 24px rgba(139, 115, 85, 0.4);
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #F5F5DC;
          margin: 0;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .card-details {
          margin-bottom: 1.5rem;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
          padding: 0.75rem 0;
          border-bottom: 1px solid rgba(139, 115, 85, 0.1);
          transition: all 0.3s ease;
        }

        .detail-row:hover {
          border-bottom-color: rgba(139, 115, 85, 0.3);
        }

        .detail-label {
          color: #B8A082;
          font-weight: 500;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .detail-value {
          color: #D4C4A8;
          font-weight: 600;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .card-description {
          color: #D4C4A8;
          line-height: 1.6;
          margin-top: 1rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .zone-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .zone-card {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.15), rgba(107, 91, 79, 0.1));
          border: 1px solid rgba(139, 115, 85, 0.3);
          border-radius: 16px;
          padding: 2rem;
          transition: all 0.4s ease;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          position: relative;
          overflow: hidden;
        }

        .zone-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .zone-card:hover::before {
          transform: scaleX(1);
        }

        .zone-card:hover {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.25), rgba(107, 91, 79, 0.2));
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
          border-color: rgba(139, 115, 85, 0.5);
        }

        .zone-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 1.5rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .zone-detail {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.75rem;
          font-size: 1rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(139, 115, 85, 0.1);
        }

        .zone-label {
          color: #B8A082;
          font-weight: 500;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .zone-value {
          color: #D4C4A8;
          font-weight: 600;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .info-box {
          background: linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(34, 197, 94, 0.05));
          border: 1px solid rgba(34, 197, 94, 0.3);
          border-radius: 16px;
          padding: 2rem;
          margin: 2rem 0;
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
        }

        .info-box:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
        }

        .info-box.warning {
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(245, 158, 11, 0.05));
          border-color: rgba(245, 158, 11, 0.3);
        }

        .info-box.alert {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(59, 130, 246, 0.05));
          border-color: rgba(59, 130, 246, 0.3);
        }

        .info-icon {
          flex-shrink: 0;
          margin-top: 0.125rem;
        }

        .info-box-content {
          color: #D4C4A8;
          line-height: 1.6;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .info-box-content strong {
          color: #F5F5DC;
          display: block;
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }

        .policy-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .policy-item {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.8), rgba(44, 44, 44, 0.9));
          border-left: 4px solid #8B7355;
          padding: 2rem;
          margin-bottom: 1.5rem;
          border-radius: 0 16px 16px 0;
          transition: all 0.4s ease;
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
          position: relative;
          overflow: hidden;
        }

        .policy-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(139, 115, 85, 0.1), transparent);
          transition: left 0.6s ease;
        }

        .policy-item:hover::before {
          left: 100%;
        }

        .policy-item:hover {
          transform: translateX(8px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          border-left-color: #B8A082;
        }

        .policy-title {
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 0.75rem;
          font-size: 1.2rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .policy-description {
          color: #D4C4A8;
          line-height: 1.6;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .faq-section {
          margin-top: 2rem;
        }

        .faq-item {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.8), rgba(44, 44, 44, 0.9));
          border: 1px solid rgba(139, 115, 85, 0.2);
          border-radius: 16px;
          margin-bottom: 1.5rem;
          overflow: hidden;
          transition: all 0.4s ease;
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        }

        .faq-item:hover {
          border-color: rgba(139, 115, 85, 0.4);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }

        .faq-question {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.15), rgba(107, 91, 79, 0.1));
          border: none;
          width: 100%;
          padding: 2rem;
          text-align: left;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 1.2rem;
          font-weight: 600;
          color: #F5F5DC;
          transition: all 0.3s ease;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .faq-question:hover {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.25), rgba(107, 91, 79, 0.2));
          color: #F5F5DC;
        }

        .faq-answer {
          padding: 0 2rem 2rem;
          color: #D4C4A8;
          line-height: 1.6;
          animation: fadeIn 0.3s ease;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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

        .header-section {
          animation: fadeInUp 0.8s ease;
        }

        .content-section {
          animation: fadeInUp 0.8s ease 0.2s both;
        }

        @media (max-width: 768px) {
          .container {
            padding: 1rem;
          }
          
          .page-title {
            font-size: 2.5rem;
          }
          
          .page-subtitle {
            font-size: 1.2rem;
          }
          
          .shipping-grid {
            grid-template-columns: 1fr;
          }
          
          .zone-grid {
            grid-template-columns: 1fr;
          }
          
          .section-title {
            font-size: 1.8rem;
          }

          .shipping-card {
            padding: 2rem 1.5rem;
          }

          .zone-card {
            padding: 1.5rem;
          }

          .policy-item {
            padding: 1.5rem;
          }

          .faq-question {
            padding: 1.5rem;
          }

          .faq-answer {
            padding: 0 1.5rem 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .brand-logo {
            font-size: 1.5rem;
          }
          
          .page-title {
            font-size: 2rem;
          }
          
          .card-header {
            flex-direction: column;
            text-align: center;
            gap: 1rem;
          }
          
          .detail-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.25rem;
          }

          .zone-detail {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.25rem;
          }
        }
      `}</style>

      <div className="shipping-container">
        <div className="container">
          {/* Header */}
          <div className="header-section">
            <div className="breadcrumb">
              <Home size={16} />
              <a href="#" onClick={(e) => e.preventDefault()}>Home</a>
              <ChevronRight size={16} />
              <span>Shipping Policy</span>
            </div>
            <div className="brand-logo">
              <Hammer size={32} />
              FurniCraft
              <TreePine size={28} />
            </div>
            <h1 className="page-title">Shipping Policy</h1>
            <p className="page-subtitle">
              We're committed to delivering your handcrafted furniture safely and efficiently. 
              Learn about our shipping options, delivery zones, and policies.
            </p>
          </div>

          {/* Shipping Options */}
          <div className="content-section">
            <h2 className="section-title">
              <Truck size={28} />
              Shipping Options
            </h2>
            <div className="shipping-grid">
              {shippingOptions.map((option, index) => {
                const Icon = option.icon;
                return (
                  <div key={index} className="shipping-card">
                    <div className="card-header">
                      <div className="card-icon">
                        <Icon size={28} />
                      </div>
                      <h3 className="card-title">{option.title}</h3>
                    </div>
                    <div className="card-details">
                      <div className="detail-row">
                        <span className="detail-label">Delivery Time:</span>
                        <span className="detail-value">{option.time}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Cost:</span>
                        <span className="detail-value">{option.cost}</span>
                      </div>
                    </div>
                    <p className="card-description">{option.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Delivery Zones */}
          <div className="content-section">
            <h2 className="section-title">
              <MapPin size={28} />
              Delivery Zones
            </h2>
            <div className="zone-grid">
              {deliveryZones.map((zone, index) => (
                <div key={index} className="zone-card">
                  <h3 className="zone-title">{zone.zone}</h3>
                  <div className="zone-detail">
                    <span className="zone-label">Areas:</span>
                    <span className="zone-value">{zone.areas}</span>
                  </div>
                  <div className="zone-detail">
                    <span className="zone-label">Delivery Time:</span>
                    <span className="zone-value">{zone.time}</span>
                  </div>
                  <div className="zone-detail">
                    <span className="zone-label">Starting Cost:</span>
                    <span className="zone-value">{zone.cost}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Important Information */}
          <div className="content-section">
            <div className="info-box">
              <CheckCircle size={24} className="info-icon" style={{ color: '#22c55e' }} />
              <div className="info-box-content">
                <strong>Free Standard Shipping</strong>
                Enjoy free standard shipping on all orders over $499. This applies to most furniture items within our standard delivery zones.
              </div>
            </div>

            <div className="info-box warning">
              <AlertTriangle size={24} className="info-icon" style={{ color: '#f59e0b' }} />
              <div className="info-box-content">
                <strong>Oversized Items</strong>
                Large furniture pieces may require special handling and additional shipping fees. We'll contact you with exact shipping costs before processing your order.
              </div>
            </div>

            <div className="info-box alert">
              <Info size={24} className="info-icon" style={{ color: '#3b82f6' }} />
              <div className="info-box-content">
                <strong>Custom Orders</strong>
                Custom-made furniture has extended shipping times of 4-8 weeks depending on the complexity of your order. We'll provide regular updates on your custom piece.
              </div>
            </div>
          </div>

          {/* Shipping Policies */}
          <div className="content-section">
            <h2 className="section-title">
              <Shield size={28} />
              Shipping Policies
            </h2>
            <ul className="policy-list">
              <li className="policy-item">
                <div className="policy-title">Processing Time</div>
                <div className="policy-description">
                  Most orders are processed within 1-2 business days. Custom orders require 2-4 weeks for crafting before shipping.
                </div>
              </li>
              <li className="policy-item">
                <div className="policy-title">Packaging & Protection</div>
                <div className="policy-description">
                  All furniture is carefully wrapped and secured using premium packaging materials to ensure safe delivery.
                </div>
              </li>
              <li className="policy-item">
                <div className="policy-title">Delivery Appointments</div>
                <div className="policy-description">
                  Our delivery team will contact you 24-48 hours before delivery to schedule a convenient time.
                </div>
              </li>
              <li className="policy-item">
                <div className="policy-title">Assembly Service</div>
                <div className="policy-description">
                  White Glove delivery includes professional assembly and placement in your desired room.
                </div>
              </li>
              <li className="policy-item">
                <div className="policy-title">Damage Claims</div>
                <div className="policy-description">
                  Report any shipping damage within 48 hours of delivery. We'll arrange for repair or replacement at no charge.
                </div>
              </li>
            </ul>
          </div>

          {/* FAQ Section */}
          <div className="content-section">
            <h2 className="section-title">
              <Package size={28} />
              Frequently Asked Questions
            </h2>
            <div className="faq-section">
              {faqs.map((faq, index) => (
                <div key={index} className="faq-item">
                  <button 
                    className="faq-question"
                    onClick={() => toggleFAQ(index)}
                  >
                    {faq.question}
                    {expandedFAQ === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  {expandedFAQ === index && (
                    <div className="faq-answer">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShippingPolicy;