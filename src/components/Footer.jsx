import React, { useState } from 'react';
import { 
  Home,
  ShoppingBag,
  Users,
  BookOpen,
  Mail,
  HelpCircle,
  RefreshCw,
  Instagram,
  Facebook,
  Send,
  ArrowRight,
  Hammer,
  TreePine,
  Award
} from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleEmailSubmit = () => {
    if (email && email.includes('@')) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

 const quickLinks = [
  { name: 'Home', icon: Home, href: '/' },
  { name: 'Shop', icon: ShoppingBag, href: '/shop' },
  { name: 'About Us', icon: Users, href: '/about' },
  { name: 'Blog', icon: BookOpen, href: '/blog' },
  { name: 'Contact Us', icon: Mail, href: '/contact' }
];

 const customerService = [
  { name: 'FAQs', icon: HelpCircle, href: '/faq' },
  { name: 'Return Policy', icon: RefreshCw, href: '/returns' },
  { name: 'Shipping Info', icon: Send, href: '/ShippingPolicy' },
  { name: 'Size Guide', icon: Award, href: '/size-guide' }
];

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: '#', color: '#E4405F' },
    { name: 'Facebook', icon: Facebook, href: '#', color: '#1877F2' },
    { name: 'Pinterest', icon: TreePine, href: '#', color: '#BD081C' }
  ];

  return (
    <>
      <style>{`
        .footer-container {
          background: linear-gradient(135deg, #2c2c2c 0%, #3a3a3a 25%, #8B7355 50%, #6B5B4F 75%, #1a1a1a 100%);
          color: #F5F5DC;
          position: relative;
          overflow: hidden;
        }

        .footer-container::before {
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

        .footer-container::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #8B7355, #B8A082, #D4C4A8, #8B7355);
          box-shadow: 0 2px 8px rgba(139, 115, 85, 0.3);
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 2rem 2rem;
          position: relative;
          z-index: 2;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .footer-column {
          animation: fadeInUp 0.6s ease forwards;
          opacity: 0;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.4), rgba(44, 44, 44, 0.6));
          padding: 2rem;
          border-radius: 16px;
          border: 1px solid rgba(139, 115, 85, 0.2);
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .footer-column::before {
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

        .footer-column:hover::before {
          opacity: 1;
        }

        .footer-column:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 48px rgba(0, 0, 0, 0.4);
          border-color: rgba(139, 115, 85, 0.4);
          background: linear-gradient(135deg, rgba(107, 91, 79, 0.2), rgba(68, 68, 68, 0.7));
        }

        .footer-column:nth-child(1) { animation-delay: 0.1s; }
        .footer-column:nth-child(2) { animation-delay: 0.2s; }
        .footer-column:nth-child(3) { animation-delay: 0.3s; }
        .footer-column:nth-child(4) { animation-delay: 0.4s; }

        .column-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #F5F5DC;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          position: relative;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        }

        .column-title::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 40px;
          height: 3px;
          background: linear-gradient(135deg, #8B7355, #B8A082, #D4C4A8);
          border-radius: 2px;
          box-shadow: 0 2px 8px rgba(139, 115, 85, 0.3);
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-link-item {
          margin-bottom: 0.75rem;
          transform: translateX(-20px);
          opacity: 0;
          animation: slideInLeft 0.6s ease forwards;
        }

        .footer-link-item:nth-child(1) { animation-delay: 0.5s; }
        .footer-link-item:nth-child(2) { animation-delay: 0.6s; }
        .footer-link-item:nth-child(3) { animation-delay: 0.7s; }
        .footer-link-item:nth-child(4) { animation-delay: 0.8s; }
        .footer-link-item:nth-child(5) { animation-delay: 0.9s; }

        .footer-link {
          color: #D4C4A8;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.7rem 1rem;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 12px;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.3), rgba(44, 44, 44, 0.4));
          border: 1px solid rgba(139, 115, 85, 0.1);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .footer-link::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 4px;
          background: linear-gradient(135deg, #8B7355, #B8A082);
          transform: scaleY(0);
          transition: transform 0.3s ease;
        }

        .footer-link::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.1), transparent);
          transition: left 0.6s ease;
        }

        .footer-link:hover::after {
          left: 100%;
        }

        .footer-link:hover::before {
          transform: scaleY(1);
        }

        .footer-link:hover {
          color: #F5F5DC;
          transform: translateX(8px);
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.2), rgba(107, 91, 79, 0.3));
          border-color: rgba(139, 115, 85, 0.3);
          box-shadow: 0 4px 15px rgba(139, 115, 85, 0.2);
        }

        .footer-link-icon {
          background: linear-gradient(135deg, #6B5B4F, #8B7355);
          color: #F5F5DC;
          padding: 0.4rem;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
          flex-shrink: 0;
        }

        .footer-link:hover .footer-link-icon {
          transform: scale(1.1);
          box-shadow: 0 4px 16px rgba(139, 115, 85, 0.4);
        }

        /* Newsletter Section - Fixed Styling */
        .newsletter-section {
          background: linear-gradient(135deg, rgba(107, 91, 79, 0.2), rgba(68, 68, 68, 0.4));
          padding: 1.5rem;
          border-radius: 16px;
          border: 1px solid rgba(139, 115, 85, 0.3);
          backdrop-filter: blur(15px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          position: relative;
          overflow: hidden;
          width: 100%;
          box-sizing: border-box;
        }

        .newsletter-section::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(139, 115, 85, 0.05) 90deg, transparent 180deg);
          animation: rotate 20s linear infinite;
          pointer-events: none;
        }

        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .newsletter-text {
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 1.2rem;
          color: #D4C4A8;
          position: relative;
          z-index: 2;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        /* Fixed Email Form Styling */
        .email-form {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .email-input {
          width: 100%;
          padding: 0.875rem 1rem;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.6), rgba(44, 44, 44, 0.8));
          border: 1px solid rgba(139, 115, 85, 0.3);
          border-radius: 12px;
          color: #F5F5DC;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          box-sizing: border-box;
        }

        .email-input::placeholder {
          color: rgba(212, 196, 168, 0.6);
        }

        .email-input:focus {
          outline: none;
          border-color: #B8A082;
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.2), rgba(68, 68, 68, 0.8));
          box-shadow: 0 0 0 2px rgba(184, 160, 130, 0.2), 0 8px 25px rgba(0, 0, 0, 0.3);
        }

        .submit-button {
          background: linear-gradient(135deg, #6B5B4F, #8B7355);
          color: #F5F5DC;
          border: none;
          padding: 0.875rem 1.5rem;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-weight: 600;
          font-size: 0.95rem;
          position: relative;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
          width: 100%;
          box-sizing: border-box;
        }

        .submit-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.2), transparent);
          transition: left 0.6s ease;
        }

        .submit-button:hover::before {
          left: 100%;
        }

        .submit-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(139, 115, 85, 0.4);
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
        }

        .submit-button.subscribed {
          background: linear-gradient(135deg, #22c55e, #16a34a);
        }

        .social-links {
          display: flex;
          gap: 1rem;
          justify-content: center;
          position: relative;
          z-index: 2;
          flex-wrap: wrap;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.6), rgba(44, 44, 44, 0.8));
          border: 1px solid rgba(139, 115, 85, 0.3);
          border-radius: 50%;
          color: #D4C4A8;
          text-decoration: none;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(10px);
        }

        .social-link::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: var(--social-color);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 0;
        }

        .social-link::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(245, 245, 220, 0.1), rgba(212, 196, 168, 0.1));
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 1;
        }

        .social-link:hover::after {
          opacity: 1;
        }

        .social-link:hover::before {
          opacity: 0.9;
        }

        .social-link:hover {
          transform: translateY(-5px) scale(1.1);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
          color: white;
          border-color: rgba(245, 245, 220, 0.5);
        }

        .social-link svg {
          position: relative;
          z-index: 2;
          transition: transform 0.3s ease;
          filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.5));
        }

        .social-link:hover svg {
          transform: scale(1.1);
        }

        .footer-bottom {
          border-top: 1px solid rgba(139, 115, 85, 0.3);
          padding: 2rem 0;
          text-align: center;
          background: linear-gradient(135deg, rgba(44, 44, 44, 0.3), rgba(26, 26, 26, 0.5));
          border-radius: 16px;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          position: relative;
          overflow: hidden;
        }

        .footer-bottom::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(139, 115, 85, 0.5), transparent);
        }

        .brand-section {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.5rem;
          font-weight: 800;
          background: linear-gradient(135deg, #F5F5DC, #D4C4A8, #B8A082);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          animation: shimmer 3s ease-in-out infinite;
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .copyright-text {
          color: #B8A082;
          font-size: 0.9rem;
          margin: 0.5rem 0;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .footer-tagline {
          color: #D4C4A8;
          font-style: italic;
          font-size: 0.95rem;
          margin-top: 0.5rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .success-message {
          background: linear-gradient(135deg, #22c55e, #16a34a);
          color: white;
          padding: 0.875rem;
          border-radius: 12px;
          text-align: center;
          margin-bottom: 1rem;
          animation: slideInDown 0.3s ease;
          box-shadow: 0 4px 15px rgba(34, 197, 94, 0.3);
          position: relative;
          z-index: 2;
          font-size: 0.95rem;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive Breakpoints */
        @media (max-width: 768px) {
          .footer-content {
            padding: 3rem 1rem 1rem;
          }
          
          .footer-grid {
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 2rem;
          }
          
          .footer-column {
            padding: 1.5rem;
          }
          
          .newsletter-section {
            padding: 1.25rem;
          }
          
          .email-form {
            gap: 0.75rem;
          }
          
          .email-input,
          .submit-button {
            padding: 0.75rem 1rem;
            font-size: 0.9rem;
          }
          
          .social-links {
            justify-content: center;
            gap: 0.75rem;
          }
          
          .social-link {
            width: 44px;
            height: 44px;
          }
          
          .brand-section {
            flex-direction: column;
            gap: 0.5rem;
          }
        }

        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          
          .footer-column {
            padding: 1.25rem;
          }
          
          .newsletter-section {
            padding: 1rem;
          }
          
          .newsletter-text {
            font-size: 0.9rem;
          }
          
          .email-input,
          .submit-button {
            padding: 0.75rem;
            font-size: 0.9rem;
          }
          
          .social-link {
            width: 42px;
            height: 42px;
          }
          
          .social-links {
            gap: 0.5rem;
          }
        }
      `}</style>

      <footer className="footer-container">
        <div className="footer-content">
          <div className="footer-grid">
            {/* Quick Links Column */}
            <div className="footer-column">
              <h3 className="column-title">
                <Home size={20} />
                Quick Links
              </h3>
              <ul className="footer-links">
                {quickLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <li key={index} className="footer-link-item">
                      <a href={link.href} className="footer-link">
                        <Icon size={16} className="footer-link-icon" />
                        {link.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Customer Service Column */}
            <div className="footer-column">
              <h3 className="column-title">
                <HelpCircle size={20} />
                Customer Service
              </h3>
              <ul className="footer-links">
                {customerService.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <li key={index} className="footer-link-item">
                      <a href={link.href} className="footer-link">
                        <Icon size={16} className="footer-link-icon" />
                        {link.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Newsletter Column */}
            <div className="footer-column">
              <h3 className="column-title">
                <Mail size={20} />
                Stay Connected
              </h3>
              <div className="newsletter-section">
                {isSubscribed && (
                  <div className="success-message">
                    Thanks for subscribing! 🎉
                  </div>
                )}
                <p className="newsletter-text">
                  Subscribe to our newsletter for the latest furniture trends, exclusive offers, and crafting tips.
                </p>
                <div className="email-form">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="email-input"
                  />
                  <button 
                    onClick={handleEmailSubmit}
                    className={`submit-button ${isSubscribed ? 'subscribed' : ''}`}
                  >
                    {isSubscribed ? (
                      <>
                        <HelpCircle size={16} />
                        Subscribed!
                      </>
                    ) : (
                      <>
                        <ArrowRight size={16} />
                        Subscribe
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Social Media Column */}
            <div className="footer-column">
              <h3 className="column-title">
                <Instagram size={20} />
                Follow Us
              </h3>
              <p className="newsletter-text">
                Connect with us on social media for behind-the-scenes content and inspiration.
              </p>
              <div className="social-links">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      className="social-link"
                      style={{ '--social-color': social.color }}
                      title={social.name}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="brand-section">
              <div className="brand-logo">
                <Hammer size={24} />
                FurniCraft
                <TreePine size={20} />
              </div>
            </div>
            <p className="copyright-text">
              © 2025 FurniCraft. All rights reserved.
            </p>
            <p className="footer-tagline">
              "Crafting Dreams Into Reality Since 1985"
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;