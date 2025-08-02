import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import placesReducer from './slices/placesSlice';
import categoriesReducer from './slices/categoriesSlice';
import uiReducer from './slices/uiSlice';
import insightsReducer from './slices/insightSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    places: placesReducer,
    categories: categoriesReducer,
    ui: uiReducer,
    insights:insightsReducer
  },devTools:true
});
