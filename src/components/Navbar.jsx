import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Home, Info, Phone, User, LogOut } from 'lucide-react';
import AuthModal from '../pages/AuthModal'; // Import your AuthModal component

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setUsername('');
    setToken('');
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const handleAuthClick = () => {
    setAuthMode('login');
    setIsAuthModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  const handleCloseAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/shop', label: 'Add to Cart', icon: ShoppingCart },
    { path: '/about', label: 'About Us', icon: Info },
    { path: '/contact', label: 'Contact Us', icon: Phone },
  ];

  return (
    <>
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1rem 0;
          background: linear-gradient(135deg, rgba(44, 44, 44, 0.95), rgba(68, 68, 68, 0.9));
          backdrop-filter: blur(15px);
          border-bottom: 1px solid rgba(139, 115, 85, 0.3);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          animation: slideDown 0.6s ease-out;
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
        }

        .navbar::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, 
            rgba(139, 115, 85, 0.05) 0%, 
            rgba(107, 91, 79, 0.08) 50%, 
            rgba(139, 115, 85, 0.05) 100%);
          pointer-events: none;
        }

        .navbar.scrolled {
          padding: 0.75rem 0;
          background: linear-gradient(135deg, rgba(26, 26, 26, 0.98), rgba(44, 44, 44, 0.95));
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          border-bottom: 1px solid rgba(139, 115, 85, 0.4);
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          z-index: 2;
        }

        .logo {
          font-size: 1.8rem;
          font-weight: 800;
          color: #F5F5DC;
          text-decoration: none;
          letter-spacing: -0.02em;
          transition: all 0.3s ease;
          position: relative;
          background: linear-gradient(135deg, #F5F5DC, #D4C4A8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
          cursor: pointer;
        }

        .logo::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #8B7355, #B8A082, #D4C4A8);
          transition: width 0.3s ease;
          border-radius: 1px;
          box-shadow: 0 0 8px rgba(139, 115, 85, 0.5);
        }

        .logo:hover {
          transform: translateY(-1px) scale(1.02);
          filter: drop-shadow(0 4px 8px rgba(139, 115, 85, 0.4));
        }

        .logo:hover::after {
          width: 100%;
        }

        .nav-links {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
          gap: 0.5rem;
          align-items: center;
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          color: #D4C4A8;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          border-radius: 12px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          background: none;
          border: 1px solid transparent;
          cursor: pointer;
          font-family: inherit;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .nav-link::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.1), transparent);
          transition: left 0.5s ease;
        }

        .nav-link:hover::before {
          left: 100%;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #8B7355, #B8A082);
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }

        .nav-link:hover,
        .nav-link.active {
          color: #F5F5DC;
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.2), rgba(107, 91, 79, 0.15));
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(139, 115, 85, 0.3);
          border-color: rgba(139, 115, 85, 0.4);
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 80%;
        }

        .nav-link svg {
          width: 18px;
          height: 18px;
          transition: transform 0.3s ease;
          filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
        }

        .nav-link:hover svg {
          transform: scale(1.1) rotate(5deg);
        }

        .user-section {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .user-greeting {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #F5F5DC;
          font-weight: 500;
          padding: 0.75rem 1rem;
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.15), rgba(68, 68, 68, 0.2));
          border-radius: 12px;
          border: 1px solid rgba(139, 115, 85, 0.3);
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .desktop-logout-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          color: #D4C4A8;
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.3), rgba(44, 44, 44, 0.4));
          border: 1px solid rgba(139, 115, 85, 0.3);
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
          font-size: 0.95rem;
          font-family: inherit;
          backdrop-filter: blur(10px);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
          position: relative;
          overflow: hidden;
        }

        .desktop-logout-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(220, 20, 60, 0.1), transparent);
          transition: left 0.5s ease;
        }

        .desktop-logout-btn:hover::before {
          left: 100%;
        }

        .desktop-logout-btn:hover {
          background: linear-gradient(135deg, rgba(139, 69, 69, 0.2), rgba(107, 57, 57, 0.3));
          border-color: rgba(220, 20, 60, 0.4);
          color: #FFB6C1;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(220, 20, 60, 0.2);
        }

        .mobile-menu-btn {
          display: none;
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.1), rgba(68, 68, 68, 0.2));
          border: 1px solid rgba(139, 115, 85, 0.3);
          color: #D4C4A8;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 8px;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .mobile-menu-btn:hover {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.2), rgba(107, 91, 79, 0.3));
          color: #F5F5DC;
          transform: scale(1.05);
          box-shadow: 0 4px 15px rgba(139, 115, 85, 0.3);
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          right: -100%;
          width: 300px;
          height: 100vh;
          background: linear-gradient(180deg, rgba(44, 44, 44, 0.95), rgba(26, 26, 26, 0.98));
          backdrop-filter: blur(20px);
          transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          padding: 2rem;
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.3);
          z-index: 1001;
          border-left: 1px solid rgba(139, 115, 85, 0.2);
        }

        .mobile-menu::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, 
            rgba(139, 115, 85, 0.03) 0%, 
            rgba(107, 91, 79, 0.05) 50%, 
            rgba(139, 115, 85, 0.03) 100%);
          pointer-events: none;
        }

        .mobile-menu.open {
          right: 0;
        }

        .mobile-menu-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          position: relative;
          z-index: 2;
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          position: relative;
          z-index: 2;
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          color: #D4C4A8;
          text-decoration: none;
          border-radius: 12px;
          transition: all 0.3s ease;
          border: 1px solid transparent;
          background: none;
          cursor: pointer;
          width: 100%;
          text-align: left;
          font-family: inherit;
          font-size: 1rem;
          position: relative;
          overflow: hidden;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .mobile-nav-link::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(139, 115, 85, 0.1), transparent);
          transition: left 0.5s ease;
        }

        .mobile-nav-link:hover::before {
          left: 100%;
        }

        .mobile-nav-link:hover,
        .mobile-nav-link.active {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.15), rgba(107, 91, 79, 0.1));
          border-color: rgba(139, 115, 85, 0.3);
          color: #F5F5DC;
          transform: translateX(8px);
          box-shadow: 0 4px 15px rgba(139, 115, 85, 0.2);
        }

        .mobile-user-section {
          border-top: 1px solid rgba(139, 115, 85, 0.2);
          padding-top: 1rem;
          margin-top: 1rem;
          position: relative;
          z-index: 2;
        }

        .mobile-user-greeting {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          color: #F5F5DC;
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.15), rgba(68, 68, 68, 0.2));
          border-radius: 12px;
          margin-bottom: 0.5rem;
          border: 1px solid rgba(139, 115, 85, 0.3);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .mobile-logout-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          color: #D4C4A8;
          background: linear-gradient(135deg, rgba(139, 69, 69, 0.1), rgba(68, 44, 44, 0.2));
          border: 1px solid rgba(139, 69, 69, 0.3);
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
          text-align: left;
          font-family: inherit;
          font-size: 1rem;
          position: relative;
          overflow: hidden;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }

        .mobile-logout-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(220, 20, 60, 0.1), transparent);
          transition: left 0.5s ease;
        }

        .mobile-logout-btn:hover::before {
          left: 100%;
        }

        .mobile-logout-btn:hover {
          background: linear-gradient(135deg, rgba(139, 69, 69, 0.2), rgba(107, 57, 57, 0.3));
          border-color: rgba(220, 20, 60, 0.4);
          color: #FFB6C1;
          transform: translateX(8px);
          box-shadow: 0 4px 15px rgba(220, 20, 60, 0.2);
        }

        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          z-index: 999;
          backdrop-filter: blur(2px);
        }

        .overlay.open {
          opacity: 1;
          visibility: visible;
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }

          .mobile-menu-btn {
            display: block;
          }

          .logo {
            font-size: 1.5rem;
          }
        }

        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>

      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo" onClick={() => handleNavClick('/')}>
            FurniCraft
          </div>

          <ul className="nav-links">
            {navItems.map(({ path, label, icon: Icon }) => (
              <li key={path} className="nav-item">
                <button
                  onClick={() => handleNavClick(path)}
                  className={`nav-link ${currentPath === path ? 'active' : ''}`}
                >
                  <Icon />
                  {label}
                </button>
              </li>
            ))}
            <li className="nav-item">
              {username ? (
                <div className="user-section">
                  <div className="user-greeting">
                    <User size={18} />
                    <span>Hi, {username}</span>
                  </div>
                  <button className="desktop-logout-btn" onClick={handleLogout}>
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              ) : (
                <button className="nav-link" onClick={handleAuthClick}>
                  <User />
                  Login / Signup
                </button>
              )}
            </li>
          </ul>

          <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      <div
        className={`overlay ${isMobileMenuOpen ? 'open' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <span className="logo" onClick={() => handleNavClick('/')}>FurniCraft</span>
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        <div className="mobile-nav-links">
          {navItems.map(({ path, label, icon: Icon }) => (
            <button
              key={path}
              onClick={() => handleNavClick(path)}
              className={`mobile-nav-link ${currentPath === path ? 'active' : ''}`}
            >
              <Icon size={20} />
              {label}
            </button>
          ))}
          
          <div className="mobile-user-section">
            {username ? (
              <>
                <div className="mobile-user-greeting">
                  <User size={20} />
                  Hi, {username}
                </div>
                <button className="mobile-logout-btn" onClick={handleLogout}>
                  <LogOut size={20} />
                  Logout
                </button>
              </>
            ) : (
              <button className="mobile-nav-link" onClick={handleAuthClick}>
                <User size={20} />
                Login / Signup
              </button>
            )}
          </div>
        </div>
      </div>

      {/* AuthModal Integration */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={handleCloseAuthModal}
        initialMode={authMode}
        setToken={setToken}
        setUsername={setUsername}
      />
    </>
  );
};

export default Navbar;