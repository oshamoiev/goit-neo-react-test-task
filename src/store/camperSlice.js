import { createSelector } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import { getCampers } from './camperOps.js';

const camperSlice = createSlice({
  name: 'camper',
  initialState: {
    items: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCampers.fulfilled, (state, action) => {
      state.items = action.payload;
    });
  },
});

const reducer = camperSlice.reducer;
export default reducer;

const selectCampers = (state) => state.camper.items;
const selectLocation = (state) => state.search.location;

export const selectSearchedCampers = createSelector([selectCampers, selectLocation], (items, location) => {
  const locationQuery = location.toLowerCase().trim();

  if (!locationQuery) return items;

  return items.filter((camper) => camper.location.toLowerCase().includes(locationQuery));
});
