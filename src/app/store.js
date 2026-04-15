import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import cabReducer from '../features/cab/cabSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cab: cabReducer,
  },
});
