import { createSlice } from '@reduxjs/toolkit';
import { ThemeState } from '../../types';
import { loadThemeFromStorage, saveThemeToStorage } from '../../utils/localStorage';

const initialState: ThemeState = {
  mode: loadThemeFromStorage(),
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      saveThemeToStorage(state.mode);
    },
    setTheme: (state, action) => {
      state.mode = action.payload;
      saveThemeToStorage(state.mode);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
