import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaEye, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { fetchInsights, deleteInsight } from '../redux/slices/insightSlice';

const Insights = () => {
  const dispatch = useDispatch();
  const { insights, isLoading } = useSelector(state => state.insights);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchInsights());
  }, [dispatch]);

  const handleDeleteInsight = async (id) => {
    if (window.confirm('Are you sure you want to delete this insight?')) {
      try {
        await dispatch(deleteInsight(id)).unwrap();
        toast.success('Insight deleted successfully');
      } catch (error) {
        console.error('Error deleting insight:', error);
        toast.error(error.message || 'Failed to delete insight');
      }
    }
  };

  const filteredInsights = insights.filter(insight => {
    return insight.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
           insight.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
           insight.location.toLowerCase().includes(searchTerm.toLowerCase());
  });

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading insights...</p>
      </div>
    );
  }

  return (
    <div className="insights-page">
      <div className="page-header">
        <h1 className="page-title">Insights</h1>
        <Link to="/insights/add" className="btn btn-primary">
          <FaPlus />
          Add New Insight
        </Link>
      </div>
      
      <div className="filters-container">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search insights..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>
      
      {filteredInsights.length > 0 ? (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Media</th>
                <th>Title</th>
                <th>Content</th>
                <th>Location</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInsights.map(insight => (
                <tr key={insight.id}>
                  <td>
                    {insight.mediaType === 'image' ? (
                      <img 
                        src={insight.mediaUrl} 
                        alt={insight.title} 
                        style={{width: "7rem", height: "7rem", objectFit: 'cover'}} 
                      />
                    ) : (
                      <div className="media-placeholder">
                        {insight.mediaType === 'video' ? 'Video' : 'Media'}
                      </div>
                    )}
                  </td>
                  <td>{insight.title}</td>
                  <td>{insight.content.length > 50 ? `${insight.content.substring(0, 50)}...` : insight.content}</td>
                  <td>{insight.location}</td>
                  <td>{new Date(insight.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="actions">
                      <Link to={`/insights/edit/${insight.id}`} className="action-btn edit-btn" title="Edit">
                        <FaEdit />
                      </Link>
                      <button 
                        className="action-btn delete-btn" 
                        title="Delete"
                        onClick={() => handleDeleteInsight(insight.id)}
                      >
                        <FaTrash />
                      </button>
                      <Link to={`/insights/${insight.id}`} className="action-btn view-btn" title="View Details">
                        <FaEye />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state card">
          <p>No insights found matching your criteria</p>
          <Link to="/insights/add" className="btn btn-primary">Add Insight</Link>
        </div>
      )}
      
      <style jsx>{`
        .insights-page {
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        
        .page-title {
          margin: 0;
          font-size: 24px;
          font-weight: 600;
          color: #333;
        }
        
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: 6px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .btn-primary {
          background: #4a90e2;
          border: 1px solid #4a90e2;
          color: white;
        }
        
        .btn-primary:hover {
          background: #3a7bc8;
        }
        
        .filters-container {
          margin-bottom: 24px;
        }
        
        .search-box {
          position: relative;
          max-width: 400px;
        }
        
        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #888;
        }
        
        .search-input {
          width: 100%;
          padding: 10px 12px 10px 40px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 14px;
        }
        
        .search-input:focus {
          outline: none;
          border-color: #4a90e2;
        }
        
        .card {
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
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
        
        .media-placeholder {
          width: 7rem;
          height: 7rem;
          background: #f0f0f0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          color: #666;
        }
        
        .actions {
          display: flex;
          gap: 8px;
        }
        
        .action-btn {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
        }
        
        .edit-btn {
          background: #e5e7eb;
          color: #4b5563;
        }
        
        .edit-btn:hover {
          background: #d1d5db;
        }
        
        .delete-btn {
          background: #fee2e2;
          color: #b91c1c;
        }
        
        .delete-btn:hover {
          background: #fecaca;
        }
        
        .view-btn {
          background: #dbeafe;
          color: #1e40af;
        }
        
        .view-btn:hover {
          background: #bfdbfe;
        }
        
        .empty-state {
          padding: 48px;
          text-align: center;
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .empty-state p {
          margin-bottom: 16px;
          color: #666;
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
          border: 3px solid rgba(0, 0, 0, 0.1);
          border-radius: 50%;
          border-top-color: #4a90e2;
          animation: spin 1s linear infinite;
          margin-bottom: 16px;
        }
        
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Insights;