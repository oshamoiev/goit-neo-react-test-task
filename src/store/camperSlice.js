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

export const selectCampers = (state) => state.camper.items;
