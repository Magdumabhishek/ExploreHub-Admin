import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  FaHome, 
  FaMapMarkedAlt, 
  FaListAlt, 
  FaClipboardCheck,
  FaPlus,
  FaLightbulb,
  FaChartLine
} from 'react-icons/fa';

const Sidebar = () => {
  const { user } = useSelector(state => state.auth);

  const menuItems = [
    {
      path: '/',
      name: 'Dashboard',
      icon: <FaHome />
    },
    {
      path: '/places',
      name: 'Places',
      icon: <FaMapMarkedAlt />
    },
    {
      path: '/places/add',
      name: 'Add Place',
      icon: <FaPlus />,
      indent: true
    },
    {
      path: '/categories',
      name: 'Categories',
      icon: <FaListAlt />
    },
    {
      path: '/categories/add',
      name: 'Add Category',
      icon: <FaPlus />,
      indent: true
    },
    {
      path: '/insights',
      name: 'Insights',
      icon: <FaLightbulb />
    },
    {
      path: '/insights/add',
      name: 'Add Insight',
      icon: <FaPlus />,
      indent: true
    },
    {
      path: '/analytics',
      name: 'Analytics',
      icon: <FaChartLine />
    },
    {
      path: '/pending-approvals',
      name: 'Pending Approvals',
      icon: <FaClipboardCheck />
    }
  ];

  return (
    <div className="sidebar-content">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Tourist Admin</h2>
        {user && (
          <div className="user-info">
            <div className="user-avatar">
              {user.displayName ? user.displayName.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <p className="user-name">{user.displayName || 'Admin User'}</p>
              <p className="user-email">{user.email}</p>
            </div>
          </div>
        )}
      </div>
      <nav className="sidebar-nav">
        <ul className="nav-list">
          {menuItems.map((item, index) => (
            <li key={index} className={`nav-item ${item.indent ? 'indented' : ''}`}>
              <NavLink 
                to={item.path} 
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="sidebar-footer">
        <p>© {new Date().getFullYear()} Tourist Admin</p>
      </div>
      <style jsx>{`
        .sidebar-content {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        
        .sidebar-header {
          padding: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .sidebar-title {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 600;
          color: white;
          margin-bottom: 1rem;
        }
        
        .user-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        
        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: var(--primary-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: white;
        }
        
        .user-details {
          overflow: hidden;
        }
        
        .user-name {
          margin: 0;
          font-weight: 500;
          color: white;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .user-email {
          margin: 0;
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.7);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .sidebar-nav {
          flex: 1;
          padding: 1rem 0;
          overflow-y: auto;
        }
        
        .nav-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .nav-item {
          margin: 0.25rem 0;
        }
        
        .nav-item.indented .nav-link {
          padding-left: 2.5rem;
          font-size: 0.9rem;
        }
        
        .nav-link {
          display: flex;
          align-items: center;
          padding: 0.75rem 1.5rem;
          color: rgba(255, 255, 255, 0.7);
          transition: all 0.2s ease;
          text-decoration: none;
        }
        
        .nav-link:hover {
          background-color: rgba(255, 255, 255, 0.1);
          color: white;
        }
        
        .nav-link.active {
          background-color: var(--primary-color);
          color: white;
        }
        
        .nav-icon {
          margin-right: 0.75rem;
          display: flex;
          align-items: center;
          font-size: 1.1rem;
        }
        
        .sidebar-footer {
          padding: 1rem 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.5);
          text-align: center;
        }
      `}</style>
    </div>
  );
};

export default Sidebar;