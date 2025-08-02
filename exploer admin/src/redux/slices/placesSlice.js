import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc,
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../../firebase/config';

const initialState = {
  places: [],
  pendingPlaces: [],
  currentPlace: null,
  isLoading: false,
  error: null,
};

// Async Thunks
export const fetchPlaces = createAsyncThunk(
  'places/fetchPlaces',
  async (_, { rejectWithValue }) => {
    try {
      const q = query(
        collection(db, 'places'), 
        where('approved', '==', true)
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate().toISOString()
      }));
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchPendingPlaces = createAsyncThunk(
  'places/fetchPendingPlaces',
  async (_, { rejectWithValue }) => {
    try {
      const q = query(
        collection(db, 'places'),
        where('approved', '==', false),
        orderBy('createdAt', 'desc')
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate().toISOString()
      }));
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchPlaceById = createAsyncThunk(
  'places/fetchPlaceById',
  async (placeId, { rejectWithValue }) => {
    try {
      const docRef = doc(db, 'places', placeId);
      const docSnap = await getDoc(docRef);
      
      if (!docSnap.exists()) {
        return rejectWithValue('Place not found');
      }
      
      return { 
        id: docSnap.id, 
        ...docSnap.data(),
        createdAt: docSnap.data().createdAt?.toDate().toISOString()
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addNewPlace = createAsyncThunk(
  'places/addNewPlace',
  async (placeData, { rejectWithValue, getState }) => {
    try {
      const { user } = getState().auth;
      const docRef = await addDoc(collection(db, 'places'), {
        ...placeData,
        approved: false,
        createdAt: serverTimestamp(),
        createdBy: {
          uid: user.uid,
          name: user.displayName || 'Anonymous'
        },
        updatedAt: serverTimestamp()
      });
      
      return { 
        id: docRef.id, 
        ...placeData,
        createdAt: new Date().toISOString(),
        createdBy: {
          uid: user.uid,
          name: user.displayName || 'Anonymous'
        }
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateExistingPlace = createAsyncThunk(
  'places/updateExistingPlace',
  async ({ id, ...placeData }, { rejectWithValue, getState }) => {
    try {
      const { user } = getState().auth;
      const placeRef = doc(db, 'places', id);
      
      await updateDoc(placeRef, {
        ...placeData,
        updatedAt: serverTimestamp(),
        updatedBy: {
          uid: user.uid,
          name: user.displayName || 'Admin'
        }
      });
      
      return { 
        id, 
        ...placeData,
        updatedAt: new Date().toISOString(),
        updatedBy: {
          uid: user.uid,
          name: user.displayName || 'Admin'
        }
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteExistingPlace = createAsyncThunk(
  'places/deleteExistingPlace',
  async (placeId, { rejectWithValue }) => {
    try {
      await deleteDoc(doc(db, 'places', placeId));
      return placeId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const approvePendingPlace = createAsyncThunk(
  'places/approvePendingPlace',
  async (placeId, { rejectWithValue, getState }) => {
    try {
      const { user } = getState().auth;
      const placeRef = doc(db, 'places', placeId);
      
      await updateDoc(placeRef, {
        approved: true,
        approvedAt: serverTimestamp(),
        approvedBy: {
          uid: user.uid,
          name: user.displayName || 'Admin'
        },
        updatedAt: serverTimestamp()
      });
      
      return placeId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const rejectPendingPlace = createAsyncThunk(
  'places/rejectPendingPlace',
  async (placeId, { rejectWithValue, getState }) => {
    try {
      const { user } = getState().auth;
      const placeRef = doc(db, 'places', placeId);
      
      await updateDoc(placeRef, {
        approved: false,
        rejectedAt: serverTimestamp(),
        rejectedBy: {
          uid: user.uid,
          name: user.displayName || 'Admin'
        },
        status: 'rejected',
        updatedAt: serverTimestamp()
      });
      
      return placeId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const placesSlice = createSlice({
  name: 'places',
  initialState,
  reducers: {
    setCurrentPlace: (state, action) => {
      state.currentPlace = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetPlacesState: () => initialState
  },
  extraReducers: (builder) => {
    builder.addCase(fetchPlaces.fulfilled, (state, action) => {
        state.places = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchPendingPlaces.fulfilled, (state, action) => {
        state.pendingPlaces = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchPlaceById.fulfilled, (state, action) => {
        state.currentPlace = action.payload;
        state.isLoading = false;
      })
      .addCase(addNewPlace.fulfilled, (state, action) => {
        state.pendingPlaces.unshift(action.payload);
        state.isLoading = false;
      })
      .addCase(updateExistingPlace.fulfilled, (state, action) => {
        const index = state.places.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.places[index] = action.payload;
        }
        if (state.currentPlace?.id === action.payload.id) {
          state.currentPlace = action.payload;
        }
        state.isLoading = false;
      })
      .addCase(deleteExistingPlace.fulfilled, (state, action) => {
        state.places = state.places.filter(p => p.id !== action.payload);
        state.pendingPlaces = state.pendingPlaces.filter(p => p.id !== action.payload);
        if (state.currentPlace?.id === action.payload) {
          state.currentPlace = null;
        }
        state.isLoading = false;
      })
      .addCase(approvePendingPlace.fulfilled, (state, action) => {
        const placeIndex = state.pendingPlaces.findIndex(p => p.id === action.payload);
        if (placeIndex !== -1) {
          const approvedPlace = {
            ...state.pendingPlaces[placeIndex],
            approved: true,
            approvedAt: new Date().toISOString()
          };
          state.places.unshift(approvedPlace);
          state.pendingPlaces.splice(placeIndex, 1);
        }
        state.isLoading = false;
      })
      .addCase(rejectPendingPlace.fulfilled, (state, action) => {
        state.pendingPlaces = state.pendingPlaces.filter(p => p.id !== action.payload);
        state.isLoading = false;
      })
      
      // Error cases
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action) => {
          state.error = action.payload;
          state.isLoading = false;
        }
      );
  }
});

export const { 
  setCurrentPlace, 
  clearError,
  resetPlacesState
} = placesSlice.actions;

export default placesSlice.reducer;