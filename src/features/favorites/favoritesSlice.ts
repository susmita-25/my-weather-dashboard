import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';


type FavoriteCity = {
  id: string; // e.g., "Mumbai,IN" or lat-lon
  name: string;
  lat?: number;
  lon?: number;
};

const LS_KEY = 'weather_favorites_v1';
const initialState: FavoriteCity[] = JSON.parse(localStorage.getItem(LS_KEY) || '[]');

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite(state, action: PayloadAction<FavoriteCity>) {
      const exists = state.find((c) => c.id === action.payload.id);
      if (!exists) state.push(action.payload);
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    },
    removeFavorite(state, action: PayloadAction<string>) {
      const index = state.findIndex((c) => c.id === action.payload);
      if (index !== -1) {
        state.splice(index, 1);
        localStorage.setItem(LS_KEY, JSON.stringify(state));
      }
    },
    setFavorites(state, action: PayloadAction<FavoriteCity[]>) {
      state.length = 0;
      state.push(...action.payload);
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    },

  },
});

export const { addFavorite, removeFavorite, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;