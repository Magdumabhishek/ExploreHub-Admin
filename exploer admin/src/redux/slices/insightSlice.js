import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { db } from '../../firebase/config'; // assuming you have firebase initialized
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';

// Async Thunks for CRUD operations
export const fetchInsights = createAsyncThunk(
  'insights/fetchInsights',
  async (_, { rejectWithValue }) => {
    try {
      const querySnapshot = await getDocs(collection(db, 'insights'));
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addInsight = createAsyncThunk(
  'insights/addInsight',
  async (insightData, { rejectWithValue }) => {
    try {
      const docRef = await addDoc(collection(db, 'insights'), insightData);
      return { id: docRef.id, ...insightData };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateInsight = createAsyncThunk(
  'insights/updateInsight',
  async ({ id, updatedData }, { rejectWithValue }) => {
    try {
      await updateDoc(doc(db, 'insights', id), updatedData);
      return { id, ...updatedData };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteInsight = createAsyncThunk(
  'insights/deleteInsight',
  async (id, { rejectWithValue }) => {
    try {
      await deleteDoc(doc(db, 'insights', id));
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const insightsSlice = createSlice({
  name: 'insights',
  initialState: {
    insights: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null
  },
  reducers: {
    // You can add synchronous reducers here if needed
  },
  extraReducers: (builder) => {
    builder
      // Fetch Insights
      .addCase(fetchInsights.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchInsights.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.insights = action.payload;
      })
      .addCase(fetchInsights.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      
      // Add Insight
      .addCase(addInsight.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(addInsight.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.insights.push(action.payload);
      })
      .addCase(addInsight.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      
      // Update Insight
      .addCase(updateInsight.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateInsight.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const index = state.insights.findIndex(insight => insight.id === action.payload.id);
        if (index !== -1) {
          state.insights[index] = action.payload;
        }
      })
      .addCase(updateInsight.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      
      // Delete Insight
      .addCase(deleteInsight.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteInsight.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.insights = state.insights.filter(insight => insight.id !== action.payload);
      })
      .addCase(deleteInsight.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  }
});

export default insightsSlice.reducer;