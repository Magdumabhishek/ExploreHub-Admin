import { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FaBars, FaTimes, FaSignOutAlt } from 'react-icons/fa';
import { toggleSidebar } from '../redux/slices/uiSlice';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { clearUser } from '../redux/slices/authSlice';
import Sidebar from '../components/Sidebar';

const DashboardLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { sidebarOpen } = useSelector(state => state.ui);
  const { user } = useSelector(state => state.auth);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        dispatch(toggleSidebar(false));
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [dispatch]);

  const handleToggleSidebar = () => {
    dispatch(toggleSidebar());
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(clearUser());
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <div className="dashboard-layout">
      <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <Sidebar />
      </div>
      <div className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <header className="dashboard-header">
          <div className="header-left">
            <button className="sidebar-toggle" onClick={handleToggleSidebar}>
              {sidebarOpen ? <FaTimes /> : <FaBars />}
            </button>
            <h1 className="app-title">Tourist Admin</h1>
          </div>
          <div className="header-right">
            {user && (
              <>
                <span className="user-name">{user.displayName || user.email}</span>
                <button className="logout-btn" onClick={handleLogout}>
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </>
            )}
          </div>
        </header>
        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>
      <style jsx>{`
        .dashboard-layout {
          display: flex;
          height: 100vh;
          overflow: hidden;
        }
        
        .sidebar {
          background-color: var(--sidebar-bg);
          color: var(--sidebar-text);
          width: 250px;
          height: 100%;
          transition: all 0.3s ease;
          overflow-y: auto;
          position: fixed;
          z-index: 1000;
        }
        
        .sidebar.closed {
          transform: translateX(-100%);
        }
        
        .main-content {
          flex: 1;
          margin-left: 250px;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        
        .main-content.sidebar-closed {
          margin-left: 0;
        }
        
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background-color: white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          height: 64px;
        }
        
        .header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .sidebar-toggle {
          background: none;
          border: none;
          color: var(--text-color);
          font-size: 1.25rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .app-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin: 0;
        }
        
        .header-right {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .user-name {
          font-weight: 500;
        }
        
        .logout-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: none;
          border: none;
          color: var(--text-color);
          cursor: pointer;
        }
        
        .dashboard-main {
          padding: 1.5rem;
          overflow-y: auto;
          flex: 1;
        }
        
        @media (max-width: 768px) {
          .sidebar {
            width: 100%;
          }
          
          .main-content {
            margin-left: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default DashboardLayout;
