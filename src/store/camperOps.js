import { createAsyncThunk } from '@reduxjs/toolkit';

import { fetchCampers } from '../services/camperApi';

const getCampers = createAsyncThunk('campers/getCampers', async (filters = {}, thunkAPI) => {
  try {
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
    return await fetchCampers(params);
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

export { getCampers };
