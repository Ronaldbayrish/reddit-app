import { createSlice } from "@reduxjs/toolkit";

// Set default theme
const initialTheme = 'light';

// Define the initial state for the slice
const initialState = {
  mode: initialTheme, // 'dark' or 'light'
};

const themeSlice = createSlice({
  name: 'theme',
  initialState, // use the variable we defined above
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', state.mode);
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
