import { createSelector, createSlice } from '@reduxjs/toolkit';

import { getCampers } from './camperOps.js';

const initialState = {
  items: [],
  page: 1,
  total: 0,
  isLoading: false,
  error: null,
};

const camperSlice = createSlice({
  name: 'camper',
  initialState,
  reducers: {
    resetItems: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCampers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getCampers.fulfilled, (state, action) => {
        state.isLoading = false;
        const { items, total, page } = action.payload;
        state.items = page === 1 ? items : [...state.items, ...items];
        state.total = total;
        state.page = page;
      })
      .addCase(getCampers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.items = [];
        state.total = 0;
      });
  },
});

export const { resetItems } = camperSlice.actions;

const reducer = camperSlice.reducer;
export default reducer;

export const selectIsLoading = (state) => state.camper.isLoading;
export const selectError = (state) => state.camper.error;
export const selectNotFound = (state) => state.camper.error === 'notFound';
export const selectPage = (state) => state.camper.page;
export const selectTotal = (state) => state.camper.total;

const selectItems = (state) => state.camper.items;
const selectLocation = (state) => state.search.location;

export const selectSearchedCampers = createSelector(
  [selectItems, selectLocation],
  (items, location) => {
    const locationQuery = location.toLowerCase().trim();
    if (!locationQuery) return items;
    return items.filter((c) => c.location.toLowerCase().includes(locationQuery));
  },
);

export const selectHasMore = createSelector(
  [selectItems, selectTotal],
  (items, total) => items.length < total,
);
