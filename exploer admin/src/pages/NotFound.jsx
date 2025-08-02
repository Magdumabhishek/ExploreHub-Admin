import { Link } from 'react-router-dom';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-icon">
          <FaExclamationTriangle />
        </div>
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Page Not Found</h2>
        <p className="not-found-message">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="back-home-btn">
          <FaHome />
          Back to Dashboard
        </Link>
      </div>
      <style jsx>{`
        .not-found-page {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 64px);
          padding: 2rem;
        }
        
        .not-found-content {
          text-align: center;
          max-width: 400px;
        }
        
        .not-found-icon {
          font-size: 4rem;
          color: var(--warning-color);
          margin-bottom: 1rem;
        }
        
        .not-found-title {
          font-size: 6rem;
          font-weight: 700;
          margin: 0;
          line-height: 1;
          color: var(--primary-color);
        }
        
        .not-found-subtitle {
          font-size: 1.5rem;
          margin: 0.5rem 0 1.5rem;
          color: var(--text-color);
        }
        
        .not-found-message {
          color: var(--text-light);
          margin-bottom: 2rem;
        }
        
        .back-home-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background-color: var(--primary-color);
          color: white;
          border-radius: 0.375rem;
          font-weight: 500;
          transition: background-color 0.2s ease;
        }
        
        .back-home-btn:hover {
          background-color: var(--primary-dark);
        }
      `}</style>
    </div>
  );
};

export default NotFound;
