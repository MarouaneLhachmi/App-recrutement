import { configureStore } from '@reduxjs/toolkit';
import candidatesReducer from './candidatesSlice';

export const store = configureStore({
  reducer: {
    candidates: candidatesReducer,
  },
});

// Infer RootState and AppDispatch types from the store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
