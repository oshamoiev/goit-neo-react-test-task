import { createAsyncThunk } from '@reduxjs/toolkit';

import { fetchCampers } from '../services/camperApi';

const getCampers = createAsyncThunk('campers/getCampers', async (filters = {}, thunkAPI) => {
  try {
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
    return await fetchCampers(params);
  } catch (error) {
    const status = error.response?.status;
    return thunkAPI.rejectWithValue(status === 404 ? 'notFound' : error.message);
  }
});

export { getCampers };
