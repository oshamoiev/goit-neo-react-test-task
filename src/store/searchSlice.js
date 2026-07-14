import { createSlice } from '@reduxjs/toolkit';

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    location: '',
    filters: {
      form: '',
      engine: '',
      transmission: '',
    },
  },
  reducers: {
    setLocation: (state, action) => {
      state.location = action.payload;
    },
    setFilter: (state, action) => {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    clearFilters: (state) => {
      state.location = '';
      state.filters = { form: '', engine: '', transmission: '' };
    },
  },
});

export const { setLocation, setFilter, clearFilters } = searchSlice.actions;

export const selectLocation = (state) => state.search.location;
export const selectFilters = (state) => state.search.filters;

export default searchSlice.reducer;
