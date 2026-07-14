import { configureStore } from '@reduxjs/toolkit';

import camperReducer from './camperSlice';
import searchReducer from './searchSlice.js';

const store = configureStore({
  reducer: {
    camper: camperReducer,
    search: searchReducer,
  },
});

export default store;
