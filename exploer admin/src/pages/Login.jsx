import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaSignInAlt, FaGoogle } from 'react-icons/fa';
import { setLoading, setError } from '../redux/slices/authSlice';
import { loginUser, loginWithGoogle } from '../redux/slices/authSlice';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!email || !password) {
      setFormError('Please enter both email and password');
      return;
    }

    try {
      await dispatch(loginUser({ email, password })).unwrap();
      navigate('/');
    } catch (error) {
      console.error('Login error:', error);
      let errorMessage = 'Failed to login. Please try again.';
      
      if (error.code === 'auth/invalid-credential') {
        errorMessage = 'Invalid email or password';
      } else if (error.code === 'auth/user-not-found') {
        errorMessage = 'No user found with this email';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Incorrect password';
      }
      
      setFormError(errorMessage);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await dispatch(loginWithGoogle()).unwrap();
      navigate('/');
    } catch (error) {
      setFormError(error.message);
    }
  };

  return (
    <div className="login-page">
      <h2 className="login-title">Admin Login</h2>
      <p className="login-subtitle">Sign in to access the admin dashboard</p>
      
      {formError && (
        <div className="error-alert">
          {formError}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            <FaEnvelope className="input-icon" />
            Email
          </label>
          <input
            type="email"
            id="email"
            className="form-control"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password" className="form-label">
            <FaLock className="input-icon" />
            Password
          </label>
          <input
            type="password"
            id="password"
            className="form-control"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        
        <button type="submit" className="login-button">
          <FaSignInAlt />
          Sign In
        </button>
      </form>

      <div className="divider">
        <span>OR</span>
      </div>

      <button onClick={handleGoogleLogin} className="google-button">
        <FaGoogle />
        Sign in with Google
      </button>
      
      <div className="login-info">
        <p>For demo purposes, you can use:</p>
        <p>Email: admin@example.com</p>
        <p>Password: admin123</p>
      </div>
      
      <style jsx>{`
        .login-page {
          max-width: 400px;
          margin: 0 auto;
          padding: 2rem;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        
        .login-title {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          text-align: center;
        }
        
        .login-subtitle {
          color: #666;
          margin-bottom: 1.5rem;
          text-align: center;
        }
        
        .error-alert {
          background-color: #fee2e2;
          color: #b91c1c;
          padding: 0.75rem;
          border-radius: 0.375rem;
          margin-bottom: 1rem;
          text-align: center;
        }
        
        .login-form {
          margin-bottom: 1.5rem;
        }
        
        .form-group {
          margin-bottom: 1.25rem;
        }
        
        .form-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }
        
        .input-icon {
          color: #4f46e5;
        }
        
        .form-control {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.375rem;
          transition: border-color 0.2s ease;
        }
        
        .form-control:focus {
          border-color: #4f46e5;
          outline: none;
        }
        
        .login-button {
          width: 100%;
          padding: 0.75rem;
          background-color: #4f46e5;
          color: white;
          border: none;
          border-radius: 0.375rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: background-color 0.2s ease;
          cursor: pointer;
        }
        
        .login-button:hover {
          background-color: #4338ca;
        }

        .divider {
          display: flex;
          align-items: center;
          margin: 1.5rem 0;
          color: #666;
        }

        .divider::before,
        .divider::after {
          content: "";
          flex: 1;
          border-bottom: 1px solid #d1d5db;
        }

        .divider::before {
          margin-right: 0.5rem;
        }

        .divider::after {
          margin-left: 0.5rem;
        }

        .google-button {
          width: 100%;
          padding: 0.75rem;
          background-color: white;
          color: #666;
          border: 1px solid #d1d5db;
          border-radius: 0.375rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.2s ease;
          cursor: pointer;
          margin-bottom: 1.5rem;
        }

        .google-button:hover {
          background-color: #f3f4f6;
          border-color: #9ca3af;
        }
        
        .login-info {
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid #e5e7eb;
          font-size: 0.875rem;
          color: #666;
          text-align: center;
        }
        
        .login-info p {
          margin: 0.25rem 0;
        }
      `}</style>
    </div>
  );
};

export default Login;