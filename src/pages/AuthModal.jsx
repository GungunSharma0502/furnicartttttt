import React, { useState } from 'react';
import { Eye, EyeOff, ArrowRight, X } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, initialMode = 'login', setToken, setUsername }) => {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (mode === 'signup' && !formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (mode === 'signup' && formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    try {
      // Simulating API call - replace with your actual implementation
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);
        if (setToken) setToken(data.token);
        if (setUsername) setUsername(data.username);
        onClose();
      } else {
        setErrors({ server: 'Invalid credentials or server error' });
      }
    } catch (err) {
      setErrors({ server: 'Invalid credentials or server error' });
    }
  };

  const handleRegister = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password
        })
      });

      if (res.ok) {
        alert("Registered successfully! Now login.");
        setMode('login');
        setFormData({ ...formData, password: '' }); // Clear password but keep email
      } else {
        setErrors({ server: 'Error registering user. Email may already exist.' });
      }
    } catch (err) {
      setErrors({ server: 'Error registering user. Email may already exist.' });
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    try {
      if (mode === 'login') {
        await handleLogin();
      } else {
        await handleRegister();
      }
    } catch (err) {
      console.error('Auth error:', err);
      setErrors({ server: 'An unexpected error occurred. Please try again.' });
    } finally {
      setIsLoading(false);
    }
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

  const switchMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login');
    setErrors({});
  };

  if (!isOpen) return null;

  return (
    <>
      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(44, 44, 44, 0.8), rgba(26, 26, 26, 0.9));
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 1rem;
          animation: fadeIn 0.3s ease;
        }

        .modal {
          background: linear-gradient(135deg, rgba(68, 68, 68, 0.95), rgba(44, 44, 44, 0.98));
          backdrop-filter: blur(20px);
          border: 1px solid rgba(139, 115, 85, 0.3);
          border-radius: 24px;
          width: 100%;
          max-width: 450px;
          position: relative;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.4);
          overflow: hidden;
          animation: slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .modal::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 30% 20%, rgba(139, 115, 85, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 70% 80%, rgba(107, 91, 79, 0.08) 0%, transparent 50%);
          pointer-events: none;
        }

        .modal-header {
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
          padding: 2.5rem 2rem;
          text-align: center;
          position: relative;
          border-bottom: 1px solid rgba(139, 115, 85, 0.2);
        }

        .modal-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(245, 245, 220, 0.5), transparent);
          opacity: 0.8;
        }

        .close-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(245, 245, 220, 0.15);
          border: 1px solid rgba(245, 245, 220, 0.2);
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #F5F5DC;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .close-btn:hover {
          background: rgba(245, 245, 220, 0.25);
          transform: rotate(90deg) scale(1.1);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .modal-title {
          color: #F5F5DC;
          font-size: 2.2rem;
          font-weight: 700;
          margin: 0;
          text-transform: capitalize;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          background: linear-gradient(135deg, #F5F5DC, #D4C4A8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .modal-subtitle {
          color: rgba(245, 245, 220, 0.85);
          margin: 0.5rem 0 0 0;
          font-size: 1rem;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
          font-weight: 300;
        }

        .modal-body {
          padding: 2.5rem 2rem;
          position: relative;
          z-index: 2;
        }

        .form-group {
          margin-bottom: 1.5rem;
          position: relative;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .form-input {
          width: 100%;
          padding: 1rem;
          border: 2px solid rgba(139, 115, 85, 0.3);
          border-radius: 12px;
          font-size: 1rem;
          background: linear-gradient(135deg, rgba(245, 245, 220, 0.95), rgba(212, 196, 168, 0.9));
          backdrop-filter: blur(10px);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          outline: none;
          color: #2c2c2c;
          font-weight: 500;
        }

        .form-input::placeholder {
          color: rgba(44, 44, 44, 0.6);
        }

        .form-input:focus {
          border-color: #8B7355;
          box-shadow: 0 0 0 3px rgba(139, 115, 85, 0.2);
          transform: translateY(-1px);
          background: linear-gradient(135deg, #F5F5DC, #D4C4A8);
        }

        .form-input.error {
          border-color: #dc3545;
          background: linear-gradient(135deg, rgba(220, 53, 69, 0.05), rgba(245, 245, 220, 0.9));
        }

        .form-input.password-input {
          padding-right: 3rem;
        }

        .password-toggle {
          position: absolute;
          right: 1rem;
          background: none;
          border: none;
          color: #8B7355;
          cursor: pointer;
          padding: 0.25rem;
          border-radius: 6px;
          transition: all 0.3s ease;
        }

        .password-toggle:hover {
          background: rgba(139, 115, 85, 0.15);
          transform: scale(1.1);
        }

        .error-message {
          color: #dc3545;
          font-size: 0.85rem;
          margin-top: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          animation: slideInError 0.3s ease;
          font-weight: 500;
        }

        .server-error {
          color: #dc3545;
          font-size: 0.9rem;
          text-align: center;
          margin-bottom: 1.5rem;
          animation: slideInError 0.3s ease;
          background: rgba(220, 53, 69, 0.1);
          padding: 0.75rem 1rem;
          border-radius: 8px;
          border: 1px solid rgba(220, 53, 69, 0.2);
          font-weight: 500;
        }

        .submit-btn {
          width: 100%;
          padding: 1.25rem;
          background: linear-gradient(135deg, #8B7355, #6B5B4F);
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
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(139, 115, 85, 0.4);
          background: linear-gradient(135deg, #6B5B4F, #8B7355);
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

        .switch-mode {
          text-align: center;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(139, 115, 85, 0.3);
        }

        .switch-text {
          color: #D4C4A8;
          margin-bottom: 0.75rem;
          font-weight: 400;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .switch-btn {
          background: transparent;
          border: 2px solid rgba(139, 115, 85, 0.5);
          color: #D4C4A8;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }

        .switch-btn:hover {
          background: linear-gradient(135deg, rgba(139, 115, 85, 0.2), rgba(107, 91, 79, 0.15));
          color: #F5F5DC;
          border-color: rgba(139, 115, 85, 0.7);
          transform: translateY(-1px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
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

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 480px) {
          .modal {
            margin: 1rem;
            max-width: none;
          }
          
          .modal-header {
            padding: 2rem 1.5rem;
          }
          
          .modal-body {
            padding: 2rem 1.5rem;
          }

          .modal-title {
            font-size: 1.8rem;
          }
        }
      `}</style>

      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <button className="close-btn" onClick={onClose}>
              <X size={20} />
            </button>
            <h2 className="modal-title">{mode}</h2>
            <p className="modal-subtitle">
              {mode === 'login' 
                ? 'Welcome back! Please sign in to your account.' 
                : 'Create your account to get started.'}
            </p>
          </div>

          <div className="modal-body">
            {errors.server && (
              <div className="server-error">
                {errors.server}
              </div>
            )}
            
            <div>
              {mode === 'signup' && (
                <div className="form-group">
                  <div className="input-wrapper">
                    <input
                      type="text"
                      name="username"
                      placeholder="Username"
                      value={formData.username}
                      onChange={handleInputChange}
                      className={`form-input ${errors.username ? 'error' : ''}`}
                    />
                  </div>
                  {errors.username && (
                    <div className="error-message">
                      {errors.username}
                    </div>
                  )}
                </div>
              )}

              <div className="form-group">
                <div className="input-wrapper">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`form-input ${errors.email ? 'error' : ''}`}
                  />
                </div>
                {errors.email && (
                  <div className="error-message">
                    {errors.email}
                  </div>
                )}
              </div>

              <div className="form-group">
                <div className="input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`form-input password-input ${errors.password ? 'error' : ''}`}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <div className="error-message">
                    {errors.password}
                  </div>
                )}
              </div>

              <button 
                onClick={handleSubmit}
                className="submit-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="loading-spinner" />
                ) : (
                  <>
                    {mode === 'login' ? 'Sign In' : 'Create Account'}
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>

            <div className="switch-mode">
              <p className="switch-text">
                {mode === 'login' 
                  ? "Don't have an account?" 
                  : "Already have an account?"}
              </p>
              <button className="switch-btn" onClick={switchMode}>
                {mode === 'login' ? 'Sign Up' : 'Sign In'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthModal;