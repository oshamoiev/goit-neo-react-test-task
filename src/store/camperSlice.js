import { createSelector } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import { getCampers } from './camperOps.js';

const ITEMS_PER_PAGE = 4;

const camperSlice = createSlice({
  name: 'camper',
  initialState: {
    items: [],
    visibleCount: ITEMS_PER_PAGE,
  },
  reducers: {
    showMore: (state) => {
      state.visibleCount += ITEMS_PER_PAGE;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getCampers.fulfilled, (state, action) => {
      state.items = action.payload;
      state.visibleCount = ITEMS_PER_PAGE;
    });
  },
});

export const { showMore } = camperSlice.actions;

const reducer = camperSlice.reducer;
export default reducer;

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
