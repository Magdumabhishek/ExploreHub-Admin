import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { collection, getDocs, query, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';
import {  deleteCategory } from '../redux/slices/categoriesSlice';
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Categories = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector(state => state.categories);
  const { places } = useSelector(state => state.places);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoading(true);
        const categoriesQuery = query(
          collection(db, 'categories'),
          orderBy('name', 'asc')
        );
        
        const categoriesSnapshot = await getDocs(categoriesQuery);
        const categoriesData = categoriesSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
       // dispatch(setCategories(categoriesData));
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching categories:', error);
        setIsLoading(false);
        toast.error('Failed to load categories');
      }
    };

    fetchCategories();
  }, [dispatch]);

  const handleDeleteCategory = async (id) => {
    // Check if category is in use
    const placesUsingCategory = places.filter(place => place.categoryId === id);
    
    if (placesUsingCategory.length > 0) {
      toast.error(`Cannot delete category. It is used by ${placesUsingCategory.length} places.`);
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await deleteDoc(doc(db, 'categories', id));
        dispatch(deleteCategory(id));
        toast.success('Category deleted successfully');
      } catch (error) {
        console.error('Error deleting category:', error);
        toast.error('Failed to delete category');
      }
    }
  };

  const filteredCategories = categories.filter(category => 
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading categories...</p>
      </div>
    );
  }

  return (
    <div className="categories-page">
      <div className="page-header">
        <h1 className="page-title">Categories</h1>
        <Link to="/categories/add" className="btn btn-primary">
          <FaPlus />
          Add New Category
        </Link>
      </div>
      
      <div className="filters-container">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>
      
      {filteredCategories.length > 0 ? (
        <div className="categories-grid">
          {filteredCategories.map(category => (
            <div key={category.id} className="category-card">
              <div className="category-header" style={{ backgroundColor: category.color || '#3b82f6' }}>
                <div className="category-icon">{category.name.charAt(0)}</div>
                <div className="category-actions">
                  <Link to={`/categories/edit/${category.id}`} className="category-action edit-btn" title="Edit">
                    <FaEdit />
                  </Link>
                  <button 
                    className="category-action delete-btn" 
                    title="Delete"
                    onClick={() => handleDeleteCategory(category.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
              <div className="category-body">
                <h3 className="category-name">{category.name}</h3>
                <p className="category-description">{category.description || 'No description'}</p>
                <div className="category-stats">
                  <div className="category-stat">
                    <span className="stat-value">
                      {places.filter(place => place.categoryId === category.id).length}
                    </span>
                    <span className="stat-label">Places</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state card">
          <p>No categories found matching your criteria</p>
          <Link to="/categories/add" className="btn btn-primary">Add Category</Link>
        </div>
      )}
      
      <style jsx>{`
        .categories-page {
          padding-bottom: 2rem;
        }
        
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        
        .page-title {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 600;
        }
        
        .filters-container {
          margin-bottom: 1.5rem;
        }
        
        .search-box {
          position: relative;
          max-width: 400px;
        }
        
        .search-icon {
          position: absolute;
          left: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-light);
        }
        
        .search-input {
          width: 100%;
          padding: 0.75rem 0.75rem 0.75rem 2.5rem;
          border: 1px solid var(--border-color);
          border-radius: 0.375rem;
        }
        
        .search-input:focus {
          outline: none;
          border-color: var(--primary-color);
        }
        
        .categories-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 1.5rem;
        }
        
        @media (min-width: 640px) {
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (min-width: 1024px) {
          .categories-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        
        .category-card {
          background-color: white;
          border-radius: 0.5rem;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        .category-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .category-header {
          padding: 1.25rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: white;
        }
        
        .category-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 1.25rem;
        }
        
        .category-actions {
          display: flex;
          gap: 0.5rem;
        }
        
        .category-action {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.2);
          color: white;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }
        
        .category-action:hover {
          background-color: rgba(255, 255, 255, 0.3);
        }
        
        .category-body {
          padding: 1.25rem;
        }
        
        .category-name {
          margin: 0 0 0.5rem;
          font-size: 1.25rem;
          font-weight: 600;
        }
        
        .category-description {
          margin: 0 0 1rem;
          color: var(--text-light);
          font-size: 0.875rem;
          line-height: 1.5;
        }
        
        .category-stats {
          display: flex;
          gap: 1rem;
        }
        
        .category-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0.5rem 1rem;
          background-color: #f3f4f6;
          border-radius: 0.375rem;
        }
        
        .stat-value {
          font-weight: 600;
          font-size: 1.25rem;
        }
        
        .stat-label {
          font-size: 0.75rem;
          color: var(--text-light);
        }
        
        .empty-state {
          padding: 3rem;
          text-align: center;
        }
        
        .empty-state p {
          margin-bottom: 1rem;
          color: var(--text-light);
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
          border-top-color: var(--primary-color);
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

export default Categories;
