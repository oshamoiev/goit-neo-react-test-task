import { createAsyncThunk } from '@reduxjs/toolkit';

import { fetchCampers } from '../services/camperApi';
import { resetItems } from './camperSlice';
import { clearFilters } from './searchSlice';

const ITEMS_PER_PAGE = 4;

const getCampers = createAsyncThunk(
  'campers/getCampers',
  async ({ filters = {}, page = 1 } = {}, thunkAPI) => {
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
      const { items, total } = await fetchCampers({ ...params, page, limit: ITEMS_PER_PAGE });
      return { items, total, page };
    } catch (error) {
      const status = error.response?.status;
      return thunkAPI.rejectWithValue(status === 404 ? 'notFound' : error.message);
    }
  },
);

const resetAndFetch = () => (dispatch) => {
  dispatch(clearFilters());
  dispatch(resetItems());
  dispatch(getCampers());
};

const loadMore = () => (dispatch, getState) => {
  const { camper, search } = getState();
  dispatch(getCampers({ filters: search.filters, page: camper.page + 1 }));
};

export { getCampers, ITEMS_PER_PAGE, loadMore, resetAndFetch };
