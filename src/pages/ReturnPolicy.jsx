import React, { useState } from 'react';
import { 
  RefreshCw,
  Shield,
  Truck,
  Calendar,
  CheckCircle,
  AlertCircle,
  Package,
  DollarSign,
  Clock,
  ArrowRight,
  Phone,
  Mail,
  MessageSquare,
  FileText,
  Camera,
  Star,
  Hammer,
  TreePine,
  Info,
  ChevronDown,
  ChevronUp,
  Home,
  ChevronRight
} from 'lucide-react';

const ReturnPolicy = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [activeStep, setActiveStep] = useState(null);

  const returnSteps = [
    {
      id: 1,
      icon: MessageSquare,
      title: 'Contact Us',
      description: 'Reach out within 30 days of delivery',
      details: 'Contact our customer service team via phone, email, or live chat to initiate your return request.',
      timeframe: '1-2 hours'
    },
    {
      id: 2,
      icon: FileText,
      title: 'Get Authorization',
      description: 'Receive your return authorization number',
      details: 'We\'ll provide you with a Return Merchandise Authorization (RMA) number and detailed instructions.',
      timeframe: '24 hours'
    },
    {
      id: 3,
      icon: Package,
      title: 'Pack Securely',
      description: 'Use original packaging when possible',
      details: 'Pack the item in its original packaging with all accessories, manuals, and protective materials.',
      timeframe: '30 minutes'
    },
    {
      id: 4,
      icon: Truck,
      title: 'Schedule Pickup',
      description: 'We arrange pickup for large items',
      details: 'For furniture items, we\'ll schedule a pickup. For smaller items, we\'ll provide a prepaid shipping label.',
      timeframe: '2-5 days'
    },
    {
      id: 5,
      icon: CheckCircle,
      title: 'Get Refund',
      description: 'Receive your refund or exchange',
      details: 'Once we receive and inspect your return, we\'ll process your refund or send your replacement.',
      timeframe: '3-7 days'
    }
  ];

  const returnConditions = [
    {
      icon: Calendar,
      title: '30-Day Window',
      description: 'Returns must be initiated within 30 days of delivery',
      eligible: true
    },
    {
      icon: Package,
      title: 'Original Condition',
      description: 'Items must be unused and in original packaging',
      eligible: true
    },
    {
      icon: Shield,
      title: 'Quality Guarantee',
      description: 'We accept returns for manufacturing defects beyond 30 days',
      eligible: true
    },
    {
      icon: Camera,
      title: 'Photo Required',
      description: 'Damage claims require photos for verification',
      eligible: true
    }
  ];

  const nonReturnableItems = [
    'Custom or personalized furniture',
    'Clearance or final sale items',
    'Items damaged by misuse',
    'Mattresses (for hygiene reasons)',
    'Items missing original tags or packaging'
  ];

  const faqs = [
    {
      question: 'How long do I have to return an item?',
      answer: 'You have 30 days from the delivery date to initiate a return. For defective items, we extend this to 1 year under our quality guarantee.'
    },
    {
      question: 'Who pays for return shipping?',
      answer: 'We cover return shipping costs for defective items or our mistakes. For other returns, a return shipping fee may apply, which will be deducted from your refund.'
    },
    {
      question: 'Can I return custom furniture?',
      answer: 'Custom and personalized items cannot be returned unless there\'s a manufacturing defect or shipping damage. We\'ll work with you to resolve any quality issues.'
    },
    {
      question: 'How do I return large furniture items?',
      answer: 'We arrange pickup for furniture items over 50 lbs. Our logistics team will contact you to schedule a convenient pickup time at no extra charge.'
    },
    {
      question: 'When will I receive my refund?',
      answer: 'Refunds are processed within 3-7 business days after we receive and inspect your return. The refund will be credited to your original payment method.'
    },
    {
      question: 'Can I exchange instead of returning?',
      answer: 'Yes! We offer exchanges for the same item in different size, color, or finish. Price differences may apply for upgraded options.'
    }
  ];

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  return (
    <>
      <style jsx>{`
        .return-policy-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #2c2c2c 0%, #3a3a3a 25%, #8B7355 50%, #6B5B4F 75%, #1a1a1a 100%);
          background-attachment: fixed;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          position: relative;
          overflow-x: hidden;
        }

        .return-policy-container::before {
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

        .policy-header {
          padding: 4rem 0 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .policy-header::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(245, 245, 220, 0.1) 90deg, transparent 180deg);
          animation: rotate 20s linear infinite;
          pointer-events: none;
        }

        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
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

        .policy-title {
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
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .policy-subtitle {
          font-size: 1.3rem;
          color: #B8A082;
          margin-bottom: 2rem;
          line-height: 1.6;
          font-weight: 300;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }

        .content-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          position: relative;
          z-index: 2;
        }

        .quick-info {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .info-card {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          backdrop-filter: blur(15px);
          padding: 2rem;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(139, 115, 85, 0.2);
          text-align: center;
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
          opacity: 0.8;
        }

        .info-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .info-icon {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        }

        .info-card:hover .info-icon {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 6px 24px rgba(139, 115, 85, 0.4);
        }

        .info-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 1rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .info-description {
          color: #D4C4A8;
          line-height: 1.6;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .section {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.9), rgba(44, 44, 44, 0.95));
          backdrop-filter: blur(15px);
          border-radius: 24px;
          padding: 3rem;
          margin-bottom: 4rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(139, 115, 85, 0.2);
          position: relative;
          overflow: hidden;
        }

        .section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(139, 115, 85, 0.5), transparent);
          opacity: 0.8;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 2px solid rgba(139, 115, 85, 0.2);
        }

        .section-icon {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          width: 60px;
          height: 60px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        }

        .section-title {
          font-size: 2.2rem;
          font-weight: 700;
          color: #F5F5DC;
          margin: 0;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .return-steps {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .step {
          display: flex;
          align-items: flex-start;
          gap: 2rem;
          padding: 2rem;
          border-radius: 16px;
          transition: all 0.3s ease;
          cursor: pointer;
          border: 1px solid transparent;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.3), rgba(44, 44, 44, 0.5));
        }

        .step:hover {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.2), rgba(107, 91, 79, 0.3));
          border-color: rgba(139, 115, 85, 0.3);
          transform: translateY(-2px);
        }

        .step.active {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.3), rgba(107, 91, 79, 0.4));
          border-color: #8B7355;
        }

        .step-number {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.4rem;
          flex-shrink: 0;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .step-content {
          flex: 1;
        }

        .step-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .step-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #F5F5DC;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .step-timeframe {
          background: rgba(139, 115, 85, 0.2);
          color: #B8A082;
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          border: 1px solid rgba(139, 115, 85, 0.3);
        }

        .step-description {
          color: #D4C4A8;
          margin-bottom: 1rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .step-details {
          color: #B8A082;
          line-height: 1.6;
          padding: 1.5rem;
          background: rgba(139, 115, 85, 0.1);
          border-radius: 12px;
          border-left: 4px solid #8B7355;
          margin-top: 1rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .conditions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .condition-card {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 2rem;
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.1), rgba(107, 91, 79, 0.15));
          border: 1px solid rgba(139, 115, 85, 0.3);
          border-radius: 16px;
          transition: all 0.4s ease;
        }

        .condition-card:hover {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.2), rgba(107, 91, 79, 0.25));
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        }

        .condition-icon {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          color: #F5F5DC;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .condition-content h4 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #F5F5DC;
          margin: 0 0 0.5rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .condition-content p {
          color: #D4C4A8;
          margin: 0;
          line-height: 1.5;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .non-returnable-list {
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.1), rgba(185, 28, 28, 0.05));
          border: 1px solid rgba(220, 38, 38, 0.3);
          border-radius: 16px;
          padding: 2.5rem;
          margin-top: 2rem;
        }

        .non-returnable-list h4 {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: #F87171;
          font-size: 1.3rem;
          font-weight: 700;
          margin: 0 0 1.5rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .non-returnable-items {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .non-returnable-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: #D4C4A8;
          padding: 0.75rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .faq-section {
          margin-top: 2rem;
        }

        .faq-item {
          border: 1px solid rgba(139, 115, 85, 0.2);
          border-radius: 16px;
          margin-bottom: 1.5rem;
          overflow: hidden;
          transition: all 0.3s ease;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.5), rgba(44, 44, 44, 0.7));
        }

        .faq-item:hover {
          border-color: rgba(139, 115, 85, 0.4);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .faq-question {
          padding: 2rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.3s ease;
        }

        .faq-question:hover {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.1), rgba(107, 91, 79, 0.15));
        }

        .faq-question.active {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.15), rgba(107, 91, 79, 0.2));
          border-bottom: 1px solid rgba(139, 115, 85, 0.3);
        }

        .faq-question h4 {
          font-size: 1.2rem;
          font-weight: 600;
          color: #F5F5DC;
          margin: 0;
          flex: 1;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .faq-answer {
          padding: 0 2rem 2rem;
          color: #D4C4A8;
          line-height: 1.7;
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.05), rgba(107, 91, 79, 0.1));
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .contact-section {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.15), rgba(107, 91, 79, 0.2));
          border: 1px solid rgba(139, 115, 85, 0.3);
          border-radius: 24px;
          padding: 3rem;
          text-align: center;
          margin-top: 3rem;
          position: relative;
          overflow: hidden;
        }

        .contact-section::before {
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

        .contact-title {
          font-size: 2.2rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 1rem;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
          position: relative;
          z-index: 2;
        }

        .contact-subtitle {
          color: #D4C4A8;
          margin-bottom: 2rem;
          font-size: 1.2rem;
          line-height: 1.6;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
          position: relative;
          z-index: 2;
        }

        .contact-methods {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
          position: relative;
          z-index: 2;
        }

        .contact-method {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          padding: 2.5rem 2rem;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.8), rgba(44, 44, 44, 0.9));
          border-radius: 20px;
          border: 1px solid rgba(139, 115, 85, 0.2);
          transition: all 0.4s ease;
          cursor: pointer;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .contact-method:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .contact-method-icon {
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

        .contact-method:hover .contact-method-icon {
          transform: scale(1.1);
          box-shadow: 0 6px 24px rgba(139, 115, 85, 0.4);
        }

        .contact-method h4 {
          font-size: 1.3rem;
          font-weight: 600;
          color: #F5F5DC;
          margin: 0;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .contact-method p {
          color: #D4C4A8;
          margin: 0;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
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
          .policy-title {
            font-size: 2.5rem;
            flex-direction: column;
            gap: 0.5rem;
          }

          .policy-subtitle {
            font-size: 1.2rem;
          }

          .content-container {
            padding: 0 1rem;
          }

          .section {
            padding: 2rem;
          }

          .step {
            flex-direction: column;
            gap: 1rem;
          }

          .step-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }

          .conditions-grid {
            grid-template-columns: 1fr;
          }

          .contact-methods {
            grid-template-columns: 1fr;
          }

          .quick-info {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .policy-title {
            font-size: 2rem;
          }

          .faq-question {
            padding: 1.5rem;
          }

          .faq-answer {
            padding: 0 1.5rem 1.5rem;
          }

          .section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
        }
      `}</style>

      <div className="return-policy-container">
        {/* Header */}
        <div className="policy-header">
          <div className="hero-content">
            <div className="breadcrumb">
              <Home size={16} />
              <ChevronRight size={16} />
              <a href="#" onClick={(e) => e.preventDefault()}>Customer Service</a>
              <ChevronRight size={16} />
              <span>Return Policy</span>
            </div>
            <h1 className="policy-title">
              <RefreshCw size={40} />
              Return Policy
            </h1>
            <p className="policy-subtitle">
              Your satisfaction is our priority. We've made returns simple and hassle-free because we stand behind every piece of furniture we craft.
            </p>
          </div>
        </div>

        <div className="content-container">
          {/* Quick Info Cards */}
          <div className="quick-info">
            <div className="info-card">
              <div className="info-icon">
                <Calendar size={28} />
              </div>
              <h3 className="info-title">30-Day Returns</h3>
              <p className="info-description">
                Full 30 days from delivery to initiate your return with no questions asked
              </p>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <Truck size={28} />
              </div>
              <h3 className="info-title">Free Pickup</h3>
              <p className="info-description">
                We arrange and pay for pickup of large furniture items at your convenience
              </p>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <DollarSign size={28} />
              </div>
              <h3 className="info-title">Full Refunds</h3>
              <p className="info-description">
                100% refund to your original payment method within 3-7 business days
              </p>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <Shield size={28} />
              </div>
              <h3 className="info-title">Quality Guarantee</h3>
              <p className="info-description">
                Manufacturing defects covered beyond 30 days with our extended quality promise
              </p>
            </div>
          </div>

          {/* Return Process */}
          <div className="section">
            <div className="section-header">
              <div className="section-icon">
                <RefreshCw size={24} />
              </div>
              <h2 className="section-title">How to Return Your Item</h2>
            </div>

            <div className="return-steps">
              {returnSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.id}
                    className={`step${activeStep === index ? ' active' : ''}`}
                    onClick={() => setActiveStep(activeStep === index ? null : index)}
                  >
                    <div className="step-number">{step.id}</div>
                    <div className="step-content">
                      <div className="step-header">
                        <h3 className="step-title">
                          <Icon size={20} />
                          {step.title}
                        </h3>
                        <span className="step-timeframe">{step.timeframe}</span>
                      </div>
                      <p className="step-description">{step.description}</p>
                      {activeStep === index && (
                        <div className="step-details">
                          {step.details}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Return Conditions */}
          <div className="section">
            <div className="section-header">
              <div className="section-icon">
                <CheckCircle size={24} />
              </div>
              <h2 className="section-title">Return Conditions</h2>
            </div>

            <div className="conditions-grid">
              {returnConditions.map((condition, index) => {
                const Icon = condition.icon;
                return (
                  <div key={index} className="condition-card">
                    <div className="condition-icon">
                      <Icon size={20} />
                    </div>
                    <div className="condition-content">
                      <h4>{condition.title}</h4>
                      <p>{condition.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Non-Returnable Items */}
            <div className="non-returnable-list">
              <h4>
                <AlertCircle size={20} />
                Items That Cannot Be Returned
              </h4>
              <div className="non-returnable-items">
                {nonReturnableItems.map((item, index) => (
                  <div key={index} className="non-returnable-item">
                    <AlertCircle size={16} style={{ color: '#F87171', flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="section">
            <div className="section-header">
              <div className="section-icon">
                <Info size={24} />
              </div>
              <h2 className="section-title">Frequently Asked Questions</h2>
            </div>

            <div className="faq-section">
              {faqs.map((faq, index) => (
                <div key={index} className="faq-item">
                  <div
                    className={`faq-question${expandedFAQ === index ? ' active' : ''}`}
                    onClick={() => toggleFAQ(index)}
                  >
                    <h4>{faq.question}</h4>
                    {expandedFAQ === index ? (
                      <ChevronUp size={20} style={{ color: '#8B7355' }} />
                    ) : (
                      <ChevronDown size={20} style={{ color: '#8B7355' }} />
                    )}
                  </div>
                  {expandedFAQ === index && (
                    <div className="faq-answer">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="contact-section">
            <h2 className="contact-title">Need Help with Your Return?</h2>
            <p className="contact-subtitle">
              Our customer service team is here to make your return process as smooth as possible
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-method-icon">
                  <Phone size={20} />
                </div>
                <h4>Call Us</h4>
                <p>1-800-FURNI-CRAFT</p>
                <p>Mon-Fri 8AM-8PM EST</p>
              </div>

              <div className="contact-method">
                <div className="contact-method-icon">
                  <Mail size={20} />
                </div>
                <h4>Email Us</h4>
                <p>returns@furnicraft.com</p>
                <p>24-hour response time</p>
              </div>

              <div className="contact-method">
                <div className="contact-method-icon">
                  <MessageSquare size={20} />
                </div>
                <h4>Live Chat</h4>
                <p>Available on our website</p>
                <p>Mon-Sun 8AM-10PM EST</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReturnPolicy;