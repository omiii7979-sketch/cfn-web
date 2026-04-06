import React, { useState } from 'react';
import { Eye, EyeOff, Mail, User, Phone, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './CreateAccount.css';
import illustration from '../assets/auth_illustration.png';

export default function CreateAccount() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Left Side: Illustration & Title */}
        <div className="auth-illustration-side">
          <div className="illustration-wrapper">
            <img src={illustration} alt="Auth Illustration" className="illustration-img" />
          </div>
          <div className="illustration-text">
            <h2>Find the Right Job for You</h2>
            <p>Discover thousands of opportunities tailored to your skills and goals</p>
            <div className="pagination-dots">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="auth-form-side">
          <div className="form-header">
            <h1>Create Account</h1>
          </div>

          <form className="auth-form" onSubmit={(e) => { e.preventDefault(); navigate('/onboarding/step-1'); }}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <div className="input-wrapper">
                <input type="text" id="name" placeholder="Rohn Patil" required />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <div className="input-wrapper">
                <input type="email" id="email" placeholder="example@mail.com" required />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact">Contact Number</label>
              <div className="input-wrapper">
                <input type="tel" id="contact" placeholder="example@mail.com" required />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <input 
                  type={showPassword ? "text" : "password"} 
                  id="password" 
                  placeholder="Enter Password" 
                  required 
                />
                <button 
                  type="button" 
                  className="eye-icon" 
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-wrapper">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  id="confirmPassword" 
                  placeholder="Re-enter Password" 
                  required 
                />
                <button 
                  type="button" 
                  className="eye-icon" 
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="terms-checkbox">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">
                I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
              </label>
            </div>

            <button type="submit" className="btn-primary">Create Account</button>

            <div className="form-footer">
              <p>I already have an account? <span className="link-text" onClick={() => navigate('/login')}>Login</span></p>
            </div>

            <div className="divider">
              <span>or</span>
            </div>

            <button type="button" className="btn-google">
              <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" className="google-icon" />
              continue with Google
            </button>

            <p className="disclaimer">
              By signing up you agree to our <a href="#">Terms & Privacy Policy</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
