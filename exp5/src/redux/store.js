import { configureStore } from '@reduxjs/toolkit';
import rsvpReducer from './slices/rsvpSlice';

const store = configureStore({
    reducer: {
        rsvp: rsvpReducer
    }
});

export default store;
