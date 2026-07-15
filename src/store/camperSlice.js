import { createSelector } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import { getCampers } from './camperOps.js';

const ITEMS_PER_PAGE = 4;

const camperSlice = createSlice({
  name: 'camper',
  initialState: {
    items: [],
    visibleCount: ITEMS_PER_PAGE,
    isLoading: false,
    error: null,
  },
  reducers: {
    showMore: (state) => {
      state.visibleCount += ITEMS_PER_PAGE;
    },
    resetItems: (state) => {
      state.items = [];
      state.error = null;
      state.visibleCount = ITEMS_PER_PAGE;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCampers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getCampers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
        state.visibleCount = ITEMS_PER_PAGE;
      })
      .addCase(getCampers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.items = [];
      });
  },
});

export const { showMore, resetItems } = camperSlice.actions;

const reducer = camperSlice.reducer;
export default reducer;

export const selectIsLoading = (state) => state.camper.isLoading;
export const selectError = (state) => state.camper.error;
export const selectNotFound = (state) => state.camper.error === 'notFound';
const selectItems = (state) => state.camper.items;
const selectLocation = (state) => state.search.location;
const selectVisibleCount = (state) => state.camper.visibleCount;

const selectSearchedCampers = createSelector([selectItems, selectLocation], (items, location) => {
  const locationQuery = location.toLowerCase().trim();

  if (!locationQuery) return items;

  return items.filter((camper) => camper.location.toLowerCase().includes(locationQuery));
});

export const selectSearchedPaginatedCampers = createSelector(
  [selectSearchedCampers, selectVisibleCount],
  (filtered, visibleCount) => filtered.slice(0, visibleCount),
);

export const selectHasMore = createSelector(
  [selectSearchedCampers, selectVisibleCount],
  (filtered, visibleCount) => visibleCount < filtered.length,
);
