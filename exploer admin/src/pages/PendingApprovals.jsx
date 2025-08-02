import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FaCheck, FaTimes, FaEye } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { 
  fetchPendingPlaces,
  approvePendingPlace,
  rejectPendingPlace
} from '../redux/slices/placesSlice';

const PendingApprovals = () => {
  const dispatch = useDispatch();
  const { pendingPlaces, isLoading } = useSelector(state => state.places);
  const { categories } = useSelector(state => state.categories);
  const [selectedPlace, setSelectedPlace] = useState(null);

  useEffect(() => {
    dispatch(fetchPendingPlaces());
  }, [dispatch]);

  const handleApprove = async (place) => {
    try {
      await dispatch(approvePendingPlace(place.id)).unwrap();
      toast.success(`${place.name} has been approved`);
      setSelectedPlace(null);
    } catch (error) {
      console.error('Error approving place:', error);
      toast.error(error.message || 'Failed to approve place');
    }
  };

  const handleReject = async (id) => {
    if (window.confirm('Are you sure you want to reject this place?')) {
      try {
        await dispatch(rejectPendingPlace(id)).unwrap();
        toast.success('Place has been rejected');
        setSelectedPlace(null);
      } catch (error) {
        console.error('Error rejecting place:', error);
        toast.error(error.message || 'Failed to reject place');
      }
    }
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading pending approvals...</p>
      </div>
    );
  }

  return (
    <div className="pending-approvals-page">
      <h1 className="page-title">Pending Approvals</h1>
      
      {pendingPlaces.length > 0 ? (
        <div className="pending-grid">
          <div className="pending-list card">
            <h2 className="section-title">Pending Places ({pendingPlaces.length})</h2>
            <div className="pending-items">
              {pendingPlaces.map(place => (
                <div 
                  key={place.id} 
                  className={`pending-item ${selectedPlace?.id === place.id ? 'selected' : ''}`}
                  onClick={() => setSelectedPlace(place)}
                >
                  <div className="pending-item-content">
                    <h3 className="pending-item-title">{place.name}</h3>
                    <p className="pending-item-category">
                      {categories.find(cat => cat.id === place.categoryId)?.name || 'Uncategorized'}
                    </p>
                    <p className="pending-item-submitter">
                      Submitted by: {place.createdBy?.name || 'Anonymous'}
                    </p>
                  </div>
                  <div className="pending-item-actions">
                    <button 
                      className="action-btn approve-btn" 
                      title="Approve"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleApprove(place);
                      }}
                    >
                      <FaCheck />
                    </button>
                    <button 
                      className="action-btn reject-btn" 
                      title="Reject"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleReject(place.id);
                      }}
                    >
                      <FaTimes />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="pending-details card">
            {selectedPlace ? (
              <div className="place-details">
                <div className="place-header">
                  <h2 className="place-title">{selectedPlace.name}</h2>
                  <div className="place-actions">
                    <button 
                      className="btn btn-primary"
                      onClick={() => handleApprove(selectedPlace)}
                    >
                      <FaCheck />
                      Approve
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleReject(selectedPlace.id)}
                    >
                      <FaTimes />
                      Reject
                    </button>
                  </div>
                </div>
                
                <div className="place-info">
                  <div className="info-group">
                    <h3 className="info-label">Category</h3>
                    <p className="info-value">
                      {categories.find(cat => cat.id === selectedPlace.categoryId)?.name || 'Uncategorized'}
                    </p>
                  </div>
                  
                  <div className="info-group">
                    <h3 className="info-label">Location</h3>
                    <p className="info-value">{selectedPlace.location}</p>
                  </div>
                  
                  <div className="info-group">
                    <h3 className="info-label">Description</h3>
                    <p className="info-value">{selectedPlace.description || 'No description provided'}</p>
                  </div>
                  
                  <div className="info-group">
                    <h3 className="info-label">Contact Information</h3>
                    <p className="info-value">{selectedPlace.contact || 'No contact information provided'}</p>
                  </div>
                  
                  <div className="info-group">
                    <h3 className="info-label">Submitted By</h3>
                    <p className="info-value">{selectedPlace.createdBy?.name || 'Anonymous'}</p>
                  </div>
                  
                  <div className="info-group">
                    <h3 className="info-label">Submission Date</h3>
                    <p className="info-value">
                      {selectedPlace.createdAt ? new Date(selectedPlace.createdAt).toLocaleString() : 'Unknown'}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="no-selection">
                <div className="no-selection-icon">
                  <FaEye />
                </div>
                <h3>Select a place to view details</h3>
                <p>Click on any pending place from the list to view its details</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="empty-state card">
          <h2>No Pending Approvals</h2>
          <p>There are no places waiting for approval at this time.</p>
        </div>
      )}
      
      <style jsx>{`
        .pending-approvals-page {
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
        
        .pending-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        
        @media (min-width: 1024px) {
          .pending-grid {
            grid-template-columns: 1fr 2fr;
          }
        }
        
        .card {
          background: white;
          border-radius: 8px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          padding: 20px;
        }
        
        .section-title {
          font-size: 18px;
          font-weight: 600;
          margin: 0 0 16px;
          padding-bottom: 12px;
          border-bottom: 1px solid #eee;
        }
        
        .pending-items {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-height: 600px;
          overflow-y: auto;
        }
        
        .pending-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          border-radius: 6px;
          background: #f9fafb;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .pending-item:hover {
          background: #f3f4f6;
        }
        
        .pending-item.selected {
          background: #dbeafe;
          border-left: 3px solid #3b82f6;
        }
        
        .pending-item-content {
          flex: 1;
        }
        
        .pending-item-title {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 4px;
        }
        
        .pending-item-category {
          font-size: 14px;
          color: #666;
          margin: 0 0 4px;
        }
        
        .pending-item-submitter {
          font-size: 12px;
          color: #666;
          margin: 0;
        }
        
        .pending-item-actions {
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
        
        .approve-btn {
          background: #d1fae5;
          color: #065f46;
        }
        
        .approve-btn:hover {
          background: #a7f3d0;
        }
        
        .reject-btn {
          background: #fee2e2;
          color: #b91c1c;
        }
        
        .reject-btn:hover {
          background: #fecaca;
        }
        
        .place-details {
          height: 100%;
        }
        
        .place-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #eee;
        }
        
        .place-title {
          font-size: 24px;
          font-weight: 600;
          margin: 0;
        }
        
        .place-actions {
          display: flex;
          gap: 12px;
        }
        
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 6px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .btn-primary {
          background: #3b82f6;
          color: white;
          border: 1px solid #3b82f6;
        }
        
        .btn-primary:hover {
          background: #2563eb;
        }
        
        .btn-danger {
          background: #ef4444;
          color: white;
          border: 1px solid #ef4444;
        }
        
        .btn-danger:hover {
          background: #dc2626;
        }
        
        .place-info {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 24px;
        }
        
        @media (min-width: 640px) {
          .place-info {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        .info-group:nth-child(5),
        .info-group:nth-child(6),
        .info-group:nth-child(3) {
          grid-column: 1 / -1;
        }
        
        .info-label {
          font-size: 14px;
          font-weight: 600;
          color: #666;
          margin: 0 0 8px;
        }
        
        .info-value {
          font-size: 16px;
          margin: 0;
        }
        
        .no-selection {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 48px;
          text-align: center;
          color: #666;
        }
        
        .no-selection-icon {
          font-size: 48px;
          margin-bottom: 16px;
          color: #d1d5db;
        }
        
        .no-selection h3 {
          font-size: 18px;
          font-weight: 600;
          margin: 0 0 8px;
          color: #333;
        }
        
        .no-selection p {
          margin: 0;
        }
        
        .empty-state {
          padding: 48px;
          text-align: center;
        }
        
        .empty-state h2 {
          font-size: 20px;
          font-weight: 600;
          margin: 0 0 8px;
        }
        
        .empty-state p {
          margin: 0;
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

export default PendingApprovals;