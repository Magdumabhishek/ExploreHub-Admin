import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  FaMapMarkedAlt, 
  FaListAlt, 
  FaClipboardCheck, 
  FaChartBar 
} from 'react-icons/fa';
import { 
  fetchPlaces,
  fetchPendingPlaces
} from '../redux/slices/placesSlice';
import { fetchCategories } from '../redux/slices/categoriesSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { 
    places, 
    pendingPlaces,
    isLoading: placesLoading 
  } = useSelector(state => state.places);
  const { 
    categories,
    isLoading: categoriesLoading 
  } = useSelector(state => state.categories);
  
  const [stats, setStats] = useState({
    totalPlaces: 0,
    totalCategories: 0,
    pendingApprovals: 0,
    recentlyAdded: 0
  });

  useEffect(() => {
    // Fetch all required data
    dispatch(fetchPlaces());
    dispatch(fetchPendingPlaces());
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    if (!placesLoading && !categoriesLoading) {
      // Calculate recent additions (last 7 days)
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      
      const recentlyAdded = places.filter(place => 
        place.createdAt && new Date(place.createdAt) > oneWeekAgo
      ).length;
      
      setStats({
        totalPlaces: places.length,
        totalCategories: categories.length,
        pendingApprovals: pendingPlaces.length,
        recentlyAdded
      });
    }
  }, [places, pendingPlaces, categories, placesLoading, categoriesLoading]);

  const StatCard = ({ title, value, icon, color, link }) => (
    <Link to={link} className="stat-card" style={{ '--card-color': color }}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3 className="stat-value">{value}</h3>
        <p className="stat-title">{title}</p>
      </div>
    </Link>
  );

  if (placesLoading || categoriesLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <h1 className="page-title">Dashboard</h1>
      
      <div className="stats-grid">
        <StatCard 
          title="Total Places" 
          value={stats.totalPlaces} 
          icon={<FaMapMarkedAlt />} 
          color="#3b82f6"
          link="/places"
        />
        <StatCard 
          title="Categories" 
          value={stats.totalCategories} 
          icon={<FaListAlt />} 
          color="#10b981"
          link="/categories"
        />
        <StatCard 
          title="Pending Approvals" 
          value={stats.pendingApprovals} 
          icon={<FaClipboardCheck />} 
          color="#f59e0b"
          link="/pending-approvals"
        />
        <StatCard 
          title="Recently Added" 
          value={stats.recentlyAdded} 
          icon={<FaChartBar />} 
          color="#8b5cf6"
          link="/places"
        />
      </div>
      
      <div className="dashboard-sections">
        <div className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Recent Places</h2>
            <Link to="/places" className="view-all-link">View All</Link>
          </div>
          <div className="card">
            {places.length > 0 ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Added On</th>
                  </tr>
                </thead>
                <tbody>
                  {places.slice(0, 5).map(place => (
                    <tr key={place.id}>
                      <td>{place.name}</td>
                      <td>
                        {categories.find(cat => cat.id === place.categoryId)?.name || 'Uncategorized'}
                      </td>
                      <td>{place.location}</td>
                      <td>
                        {place.createdAt ? new Date(place.createdAt).toLocaleDateString() : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">
                <p>No places added yet</p>
                <Link to="/places/add" className="btn btn-primary">Add Place</Link>
              </div>
            )}
          </div>
        </div>
        
        <div className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Categories</h2>
            <Link to="/categories" className="view-all-link">View All</Link>
          </div>
          <div className="card">
            {categories.length > 0 ? (
              <div className="categories-grid">
                {categories.slice(0, 6).map(category => (
                  <div key={category.id} className="category-item">
                    <div className="category-icon" style={{ backgroundColor: category.color || '#3b82f6' }}>
                      {category.name.charAt(0)}
                    </div>
                    <div className="category-name">{category.name}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No categories added yet</p>
                <Link to="/categories/add" className="btn btn-primary">Add Category</Link>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .dashboard-page {
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .page-title {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 24px;
          color: #333;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }
        
        @media (min-width: 640px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (min-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        
        .stat-card {
          background: white;
          border-radius: 8px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          transition: transform 0.2s, box-shadow 0.2s;
          border-left: 4px solid var(--card-color);
          text-decoration: none;
        }
        
        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        
        .stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 8px;
          background: var(--card-color);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }
        
        .stat-content {
          flex: 1;
        }
        
        .stat-value {
          font-size: 24px;
          font-weight: 700;
          margin: 0;
          color: #333;
        }
        
        .stat-title {
          margin: 0;
          color: #666;
          font-size: 14px;
        }
        
        .dashboard-sections {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        
        @media (min-width: 1024px) {
          .dashboard-sections {
            grid-template-columns: 2fr 1fr;
          }
        }
        
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        
        .section-title {
          font-size: 20px;
          font-weight: 600;
          margin: 0;
        }
        
        .view-all-link {
          color: #3b82f6;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
        }
        
        .card {
          background: white;
          border-radius: 8px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          overflow: hidden;
        }
        
        .table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .table th, .table td {
          padding: 12px 16px;
          text-align: left;
          border-bottom: 1px solid #eee;
        }
        
        .table th {
          background: #f5f5f5;
          font-weight: 600;
        }
        
        .empty-state {
          padding: 32px;
          text-align: center;
        }
        
        .empty-state p {
          margin-bottom: 16px;
          color: #666;
        }
        
        .categories-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          padding: 16px;
        }
        
        @media (min-width: 640px) {
          .categories-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        
        .category-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: 6px;
          background: #f9fafb;
        }
        
        .category-icon {
          width: 36px;
          height: 36px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
        }
        
        .category-name {
          font-weight: 500;
        }
        
        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 80px 0;
        }
        
        .loading-spinner {
          width: 40px;
          height: 40px;
          border: 3px solid rgba(0,0,0,0.1);
          border-radius: 50%;
          border-top-color: #3b82f6;
          animation: spin 1s linear infinite;
          margin-bottom: 16px;
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;