// src/counterSlice.js
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
  // Add the extra reducer to handle the async action
  extraReducers: (builder) => {
    builder
      .addCase(incrementAsync.fulfilled, (state, action: PayloadAction<number>) => {
        state.value += action.payload;
      })
      .addCase(incrementAsync.pending, (state) => {
        // Optional: Handle pending state if needed
      })
      .addCase(incrementAsync.rejected, (state, action) => {
        // Optional: Handle rejected state if needed
      }).addCase(decrementAsync.fulfilled, (state, action: PayloadAction<number>) => {
        state.value -= action.payload;
      })
      .addCase(decrementAsync.pending, (state) => {
        // Optional: Handle pending state if needed
      })
      .addCase(decrementAsync.rejected, (state, action) => {
        // Optional: Handle rejected state if needed
      });
  },
});

// Create an async thunk for incrementing the counter
export const incrementAsync = createAsyncThunk<number, number>(
  'counter/incrementAsync',
  async (amount) => {
    const response = await new Promise<number>((resolve) =>
      setTimeout(() => resolve(amount), 1000)
    );
    return response;
  }
);

// Create an async thunk for decrementing the counter
export const decrementAsync = createAsyncThunk<number, number>(
  'counter/decrementAsync',
  async (amount) => {
    const response = await new Promise<number>((resolve) =>
      setTimeout(() => resolve(amount), 1000)
    );
    return response;
  }
);

export const { increment, decrement, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;