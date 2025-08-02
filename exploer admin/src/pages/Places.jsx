import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaEye, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { fetchPlaces, deleteExistingPlace } from '../redux/slices/placesSlice';

const Places = () => {
  const dispatch = useDispatch();
  const { places, isLoading } = useSelector(state => state.places);
  const { categories } = useSelector(state => state.categories);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    dispatch(fetchPlaces());
  }, [dispatch]);

  const handleDeletePlace = async (id) => {
    if (window.confirm('Are you sure you want to delete this place?')) {
      try {
        await dispatch(deleteExistingPlace(id)).unwrap();
        toast.success('Place deleted successfully');
      } catch (error) {
        console.error('Error deleting place:', error);
        toast.error(error.message || 'Failed to delete place');
      }
    }
  };

  const filteredPlaces = places.filter(place => {
    const matchesSearch = place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         place.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || place.categoryId === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading places...</p>
      </div>
    );
  }

  return (
    <div className="places-page">
      <div className="page-header">
        <h1 className="page-title">Places</h1>
        <Link to="/places/add" className="btn btn-primary">
          <FaPlus />
          Add New Place
        </Link>
      </div>
      
      <div className="filters-container">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search places..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="category-filter">
          <label htmlFor="category-select">Filter by Category:</label>
          <select
            id="category-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            <option value="all">All Categories</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      {filteredPlaces.length > 0 ? (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Location</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlaces.map(place => (
                <tr key={place.id}>
                  <td><img src={place.imageUrl} alt="" style={{width:"7rem",height:"7rem"}} /></td>
                  <td>{place.name}</td>
                  <td>
                    {categories.find(cat => cat.id === place.categoryId)?.name || 'Uncategorized'}
                  </td>
                  <td>{place.location}</td>
                  <td>
                    <div className="rating">
                      {place.rating || 'N/A'}
                      {place.rating && <span className="rating-star">★</span>}
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${place.approved ? 'approved' : 'pending'}`}>
                      {place.approved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <Link to={`/places/edit/${place.id}`} className="action-btn edit-btn" title="Edit">
                        <FaEdit />
                      </Link>
                      <button 
                        className="action-btn delete-btn" 
                        title="Delete"
                        onClick={() => handleDeletePlace(place.id)}
                      >
                        <FaTrash />
                      </button>
                      <Link to={`/places/${place.id}`} className="action-btn view-btn" title="View Details">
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
          <p>No places found matching your criteria</p>
          <Link to="/places/add" className="btn btn-primary">Add Place</Link>
        </div>
      )}
      
      <style jsx>{`
        .places-page {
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
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 24px;
        }
        
        @media (min-width: 768px) {
          .filters-container {
            flex-direction: row;
            align-items: center;
          }
        }
        
        .search-box {
          position: relative;
          flex: 1;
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
        
        .category-filter {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .category-select {
          padding: 10px 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          min-width: 180px;
          font-size: 14px;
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
        
        .rating {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .rating-star {
          color: #f59e0b;
        }
        
        .status-badge {
          display: inline-block;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .status-badge.approved {
          background: #d1fae5;
          color: #065f46;
        }
        
        .status-badge.pending {
          background: #fef3c7;
          color: #92400e;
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

export default Places;