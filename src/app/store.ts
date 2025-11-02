import { configureStore } from "@reduxjs/toolkit";
import { weatherApi } from "../api/weatherApi";
import favoritesReducer from "../features/favorites/favoritesSlice";
import preferencesReducer from "../features/preferences/preferencesSlice";

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    preferences: preferencesReducer,
    [weatherApi.reducerPath]: weatherApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(weatherApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
