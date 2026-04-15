import { createSlice } from '@reduxjs/toolkit';
import { users } from '../../data/mockData';

const persistedUser = JSON.parse(localStorage.getItem('cabhub-user') || 'null');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: persistedUser,
    isAuthenticated: Boolean(persistedUser),
    error: null,
  },
  reducers: {
    login(state, action) {
      const { email, password } = action.payload;
      const matchedUser = users.find(
        (user) => user.email === email && user.password === password,
      );

      if (matchedUser) {
        state.user = matchedUser;
        state.isAuthenticated = true;
        state.error = null;
        localStorage.setItem('cabhub-user', JSON.stringify(matchedUser));
      } else {
        state.error = 'Invalid credentials. Use one of the demo accounts.';
      }
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem('cabhub-user');
    },
    clearError(state) {
      state.error = null;
    },
  },
});

export const { login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
