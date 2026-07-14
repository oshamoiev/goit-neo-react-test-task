import { createAsyncThunk } from '@reduxjs/toolkit';

import { fetchCampers } from '../services/camperApi';

const getCampers = createAsyncThunk('campers/getCampers', async (_, thunkAPI) => {
  try {
    return await fetchCampers();
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

export { getCampers };
