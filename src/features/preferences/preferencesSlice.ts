import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type PreferencesState = {
  units: 'metric' | 'imperial';
};

const initialState: PreferencesState = {
  units: 'metric',
};

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    setUnits(state, action: PayloadAction<'metric' | 'imperial'>) {
      state.units = action.payload;
    },
  },
});

export const { setUnits } = preferencesSlice.actions;
export default preferencesSlice.reducer;
