import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FaListAlt, FaSave } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { createCategory } from '../redux/slices/categoriesSlice'; // Import the async thunk

const AddCategory = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: '#3b82f6'
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field if it exists
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.color) {
      newErrors.color = 'Color is required';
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
    
    setIsSubmitting(true);
    
    try {
      console.log(formData,"f data");
      // Dispatch the createCategory async thunk
      await dispatch(createCategory(formData)).unwrap();
      
      toast.success('Category added successfully');
      navigate('/categories');
    } catch (error) {
      console.error('Error adding category:', error);
      toast.error(error.message || 'Failed to add category');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-category-page">
      <div className="page-header">
        <h1 className="page-title">Add New Category</h1>
      </div>
      
      <div className="card">
        <form onSubmit={handleSubmit} className="category-form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">Category Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              className={`form-control ${errors.name ? 'error' : ''}`}
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter category name"
            />
            {errors.name && <div className="error-message">{errors.name}</div>}
          </div>
          
          <div className="form-group">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              id="description"
              name="description"
              rows="3"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter category description"
            ></textarea>
          </div>
          
          <div className="form-group">
            <label htmlFor="color" className="form-label">Category Color *</label>
            <div className="color-picker-container">
              <input
                type="color"
                id="color"
                name="color"
                className={`color-picker ${errors.color ? 'error' : ''}`}
                value={formData.color}
                onChange={handleChange}
              />
              <input
                type="text"
                className={`color-text-input ${errors.color ? 'error' : ''}`}
                value={formData.color}
                onChange={(e) => {
                  // Ensure value is a valid hex color
                  const value = e.target.value;
                  if (/^#[0-9A-F]{0,6}$/i.test(value)) {
                    handleChange({ target: { name: 'color', value } });
                  }
                }}
              />
            </div>
            {errors.color && <div className="error-message">{errors.color}</div>}
          </div>
          
          <div className="category-preview">
            <h3 className="preview-title">Preview</h3>
            <div className="preview-container">
              <div className="category-card-preview" style={{ backgroundColor: formData.color }}>
                <div className="category-icon-preview">
                  {formData.name ? formData.name.charAt(0).toUpperCase() : 'C'}
                </div>
                <div className="category-name-preview">
                  {formData.name || 'Category Name'}
                </div>
              </div>
            </div>
          </div>
          
          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-outline"
              onClick={() => navigate('/categories')}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="spinner-small"></div>
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <FaSave />
                  <span>Save Category</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
      
      <style jsx>{`
        .add-category-page {
          padding-bottom: 2rem;
        }
        
        .page-header {
          margin-bottom: 1.5rem;
        }
        
        .page-title {
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0;
        }
        
        .category-form {
          max-width: 600px;
          margin: 0 auto;
        }
        
        .form-group {
          margin-bottom: 1.5rem;
        }
        
        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }
        
        .form-control {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid var(--border-color);
          border-radius: 0.375rem;
          transition: border-color 0.2s ease;
        }
        
        .form-control:focus {
          outline: none;
          border-color: var(--primary-color);
        }
        
        .form-control.error {
          border-color: var(--danger-color);
        }
        
        .error-message {
          color: var(--danger-color);
          font-size: 0.875rem;
          margin-top: 0.25rem;
        }
        
        .color-picker-container {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .color-picker {
          width: 50px;
          height: 50px;
          padding: 0;
          border: none;
          border-radius: 0.375rem;
          cursor: pointer;
        }
        
        .color-picker::-webkit-color-swatch-wrapper {
          padding: 0;
        }
        
        .color-picker::-webkit-color-swatch {
          border: none;
          border-radius: 0.375rem;
        }
        
        .color-text-input {
          padding: 0.75rem;
          border: 1px solid var(--border-color);
          border-radius: 0.375rem;
          width: 100px;
          font-family: monospace;
        }
        
        .color-text-input:focus {
          outline: none;
          border-color: var(--primary-color);
        }
        
        .color-text-input.error {
          border-color: var(--danger-color);
        }
        
        .category-preview {
          margin-top: 2rem;
          margin-bottom: 2rem;
        }
        
        .preview-title {
          font-size: 1rem;
          font-weight: 500;
          margin-bottom: 1rem;
        }
        
        .preview-container {
          display: flex;
          justify-content: center;
        }
        
        .category-card-preview {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          border-radius: 0.5rem;
          color: white;
          width: 100%;
          max-width: 300px;
        }
        
        .category-icon-preview {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 1.25rem;
        }
        
        .category-name-preview {
          font-size: 1.25rem;
          font-weight: 600;
        }
        
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-color);
        }
        
        .spinner-small {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 1s ease-in-out infinite;
          margin-right: 0.5rem;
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

export default AddCategory;