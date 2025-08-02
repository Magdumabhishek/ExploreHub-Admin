import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const AuthLayout = () => {
  const { isAuthenticated } = useSelector(state => state.auth);

  // If user is already authenticated, redirect to dashboard
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="auth-layout">
      <div className="auth-container">
        <div className="auth-logo">
          <h1>Tourist Admin</h1>
        </div>
        <div className="auth-content">
          <Outlet />
        </div>
      </div>
      <style jsx>{`
        .auth-layout {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f3f4f6;
          padding: 1rem;
        }
        
        .auth-container {
          width: 100%;
          max-width: 400px;
          background-color: white;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          overflow: hidden;
        }
        
        .auth-logo {
          padding: 1.5rem;
          text-align: center;
          background-color: var(--primary-color);
          color: white;
        }
        
        .auth-logo h1 {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 600;
        }
        
        .auth-content {
          padding: 1.5rem;
        }
      `}</style>
    </div>
  );
};

export default AuthLayout;
