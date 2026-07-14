import { configureStore } from '@reduxjs/toolkit';

import camperReducer from './camperSlice';

const store = configureStore({
  reducer: {
    camper: camperReducer,
  },
});

export default store;
