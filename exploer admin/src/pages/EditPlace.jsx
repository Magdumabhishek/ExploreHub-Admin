import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase/config';
import { updateExistingPlace, fetchPlaceById } from '../redux/slices/placesSlice';
import { FaMapMarkedAlt, FaUpload, FaSave, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';

const EditPlace = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { categories } = useSelector(state => state.categories);
  const { currentPlace, isLoading } = useSelector(state => state.places);
  const { user } = useSelector(state => state.auth);
  
  const [formData, setFormData] = useState({
    name: '',
    categoryId: '',
    location: '',
    description: '',
    contact: '',
    website: '',
    rating: '',
    features: [],
    isPopular: false
  });
  
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const loadPlaceData = async () => {
      try {
        // Fetch place data using Redux thunk
        await dispatch(fetchPlaceById(id)).unwrap();
      } catch (error) {
        toast.error(error.message || 'Failed to load place data');
        navigate('/places');
      }
    };

    loadPlaceData();
  }, [id, dispatch, navigate]);

  useEffect(() => {
    if (currentPlace && currentPlace.id === id) {
      setFormData({
        name: currentPlace.name || '',
        categoryId: currentPlace.categoryId || '',
        location: currentPlace.location || '',
        description: currentPlace.description || '',
        contact: currentPlace.contact || '',
        website: currentPlace.website || '',
        rating: currentPlace.rating || '',
        features: currentPlace.features || [],
        isPopular: currentPlace.isPopular || false
      });
      
      if (currentPlace.imageUrl) {
        setImagePreview(currentPlace.imageUrl);
      }
    }
  }, [currentPlace, id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      
      if (errors.image) {
        setErrors(prev => ({
          ...prev,
          image: null
        }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.categoryId) {
      newErrors.categoryId = 'Category is required';
    }
    
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (formData.rating && (isNaN(formData.rating) || formData.rating < 1 || formData.rating > 5)) {
      newErrors.rating = 'Rating must be a number between 1 and 5';
    }
    
    if (!imagePreview) {
      newErrors.image = 'Image is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }
    
    try {
      // Upload new image if changed
      let imageUrl = currentPlace.imageUrl;
      if (imageFile) {
        const storageRef = ref(storage, `places/${Date.now()}_${imageFile.name}`);
        const uploadResult = await uploadBytes(storageRef, imageFile);
        imageUrl = await getDownloadURL(uploadResult.ref);
      }
      
      // Prepare updated place data
      const placeData = {
        ...formData,
        imageUrl,
        updatedAt: new Date().toISOString(),
        updatedBy: user.uid
      };
      
      // Dispatch the update action
      await dispatch(updateExistingPlace({ id, ...placeData })).unwrap();
      
      toast.success('Place updated successfully');
      navigate('/places');
    } catch (error) {
      console.error('Error updating place:', error);
      toast.error(error.message || 'Failed to update place');
    }
  };

  if (isLoading || !currentPlace || currentPlace.id !== id) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading place data...</p>
      </div>
    );
  }

  return (
    <div className="edit-place-page">
      <div className="page-header">
        <h1 className="page-title">Edit Place: {currentPlace.name}</h1>
      </div>
      
      <div className="card">
        <form onSubmit={handleSubmit} className="place-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name" className="form-label">Place Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                className={`form-control ${errors.name ? 'error' : ''}`}
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter place name"
              />
              {errors.name && <div className="error-message">{errors.name}</div>}
            </div>
            
            <div className="form-group">
              <label htmlFor="categoryId" className="form-label">Category *</label>
              <select
                id="categoryId"
                name="categoryId"
                className={`form-control ${errors.categoryId ? 'error' : ''}`}
                value={formData.categoryId}
                onChange={handleChange}
              >
                <option value="">Select a category</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.categoryId && <div className="error-message">{errors.categoryId}</div>}
            </div>
            
            <div className="form-group">
              <label htmlFor="location" className="form-label">Location *</label>
              <input
                type="text"
                id="location"
                name="location"
                className={`form-control ${errors.location ? 'error' : ''}`}
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter location"
              />
              {errors.location && <div className="error-message">{errors.location}</div>}
            </div>
            
            <div className="form-group">
              <label htmlFor="rating" className="form-label">Rating (1-5)</label>
              <input
                type="number"
                id="rating"
                name="rating"
                min="1"
                max="5"
                step="0.1"
                className={`form-control ${errors.rating ? 'error' : ''}`}
                value={formData.rating}
                onChange={handleChange}
                placeholder="Enter rating"
              />
              {errors.rating && <div className="error-message">{errors.rating}</div>}
            </div>
            
            <div className="form-group full-width">
              <label htmlFor="description" className="form-label">Description *</label>
              <textarea
                id="description"
                name="description"
                rows="4"
                className={`form-control ${errors.description ? 'error' : ''}`}
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter description"
              ></textarea>
              {errors.description && <div className="error-message">{errors.description}</div>}
            </div>
            
            <div className="form-group">
              <label htmlFor="contact" className="form-label">Contact Information</label>
              <input
                type="text"
                id="contact"
                name="contact"
                className="form-control"
                value={formData.contact}
                onChange={handleChange}
                placeholder="Enter contact information"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="website" className="form-label">Website</label>
              <input
                type="url"
                id="website"
                name="website"
                className="form-control"
                value={formData.website}
                onChange={handleChange}
                placeholder="Enter website URL"
              />
            </div>
            
            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="isPopular"
                  checked={formData.isPopular}
                  onChange={handleChange}
                />
                <span>Mark as Popular Destination</span>
              </label>
            </div>
            
            <div className="form-group image-upload-group full-width">
              <label className="form-label">Place Image *</label>
              <div className={`image-upload-container ${errors.image ? 'error' : ''}`}>
                <div className="image-upload-area">
                  {imagePreview ? (
                    <div className="image-preview-container">
                      <img src={imagePreview} alt="Preview" className="image-preview" />
                      <button 
                        type="button" 
                        className="remove-image-btn"
                        onClick={() => {
                          setImageFile(null);
                          setImagePreview(currentPlace.imageUrl || null);
                        }}
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ) : (
                    <label htmlFor="image" className="upload-label">
                      <FaUpload className="upload-icon" />
                      <span>Click or drag to upload image</span>
                      <input
                        type="file"
                        id="image"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="file-input"
                      />
                    </label>
                  )}
                </div>
              </div>
              {errors.image && <div className="error-message">{errors.image}</div>}
            </div>
          </div>
          
          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-outline"
              onClick={() => navigate('/places')}
              disabled={isLoading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="spinner-small"></div>
                  <span>Updating...</span>
                </>
              ) : (
                <>
                  <FaSave />
                  <span>Update Place</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
      
      <style jsx>{`
        .edit-place-page {
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .page-header {
          margin-bottom: 24px;
        }
        
        .page-title {
          font-size: 24px;
          font-weight: 600;
          margin: 0;
          color: #333;
        }
        
        .card {
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          padding: 24px;
        }
        
        .place-form {
          width: 100%;
        }
        
        .form-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 20px;
        }
        
        @media (min-width: 768px) {
          .form-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        .form-group {
          margin-bottom: 16px;
        }
        
        .form-group.full-width {
          grid-column: 1 / -1;
        }
        
        .form-label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: #444;
        }
        
        .form-control {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 14px;
          transition: border-color 0.2s;
        }
        
        .form-control:focus {
          outline: none;
          border-color: #4a90e2;
        }
        
        .form-control.error {
          border-color: #e74c3c;
        }
        
        .error-message {
          color: #e74c3c;
          font-size: 13px;
          margin-top: 5px;
        }
        
        textarea.form-control {
          min-height: 100px;
          resize: vertical;
        }
        
        .checkbox-group {
          display: flex;
          align-items: center;
        }
        
        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-size: 14px;
        }
        
        .checkbox-label input {
          margin: 0;
        }
        
        .image-upload-group {
          margin-top: 16px;
        }
        
        .image-upload-container {
          border: 2px dashed #ddd;
          border-radius: 8px;
          overflow: hidden;
          transition: border-color 0.2s;
        }
        
        .image-upload-container:hover {
          border-color: #4a90e2;
        }
        
        .image-upload-container.error {
          border-color: #e74c3c;
        }
        
        .image-upload-area {
          min-height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f9f9f9;
        }
        
        .upload-label {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          min-height: 200px;
          cursor: pointer;
          padding: 20px;
          text-align: center;
          color: #888;
        }
        
        .upload-icon {
          font-size: 32px;
          margin-bottom: 12px;
          color: #aaa;
        }
        
        .file-input {
          display: none;
        }
        
        .image-preview-container {
          position: relative;
          width: 100%;
          height: 100%;
        }
        
        .image-preview {
          width: 100%;
          height: auto;
          max-height: 400px;
          object-fit: contain;
        }
        
        .remove-image-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background-color: rgba(0, 0, 0, 0.5);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
        }
        
        .remove-image-btn:hover {
          background-color: rgba(0, 0, 0, 0.7);
        }
        
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 16px;
          margin-top: 32px;
          padding-top: 24px;
          border-top: 1px solid #eee;
        }
        
        .btn {
          padding: 10px 20px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s;
        }
        
        .btn-outline {
          background: transparent;
          border: 1px solid #ddd;
          color: #555;
        }
        
        .btn-outline:hover {
          background: #f5f5f5;
        }
        
        .btn-primary {
          background: #4a90e2;
          border: 1px solid #4a90e2;
          color: white;
        }
        
        .btn-primary:hover {
          background: #3a7bc8;
        }
        
        .btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        
        .spinner-small {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 1s linear infinite;
        }
        
        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 0;
        }
        
        .loading-spinner {
          width: 40px;
          height: 40px;
          border: 3px solid rgba(0, 0, 0, 0.1);
          border-radius: 50%;
          border-top-color: #4a90e2;
          animation: spin 1s ease-in-out infinite;
          margin-bottom: 1rem;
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

export default EditPlace;