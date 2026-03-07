import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  rsvps: [
    { id: 1, name: 'John Doe', uid: '24bcs001', email: 'john@example.com', department: 'Computer Science', contact: '1234567890', attending: true },
    { id: 2, name: 'Jane Smith', uid: '24bcs002', email: 'jane@example.com', department: 'Information Technology', contact: '9876543210', attending: true },
    { id: 3, name: 'Bob Johnson', uid: '24bcs003', email: 'bob@example.com', department: 'Computer Science', contact: '5555555555', attending: false },
    { id: 4, name: 'Alice Brown', uid: '24bcs004', email: 'alice@example.com', department: 'Electronics', contact: '4444444444', attending: true },
    { id: 5, name: 'Charlie Wilson', uid: '24bcs005', email: 'charlie@example.com', department: 'Information Technology', contact: '3333333333', attending: false },
  ]
};

const rsvpSlice = createSlice({
  name: 'rsvp',
  initialState,
  reducers: {
    addRsvp: (state, action) => {
      state.rsvps.push(action.payload);
    },
    removeRsvp: (state, action) => {
      state.rsvps = state.rsvps.filter(rsvp => rsvp.id !== action.payload);
    },
    updateRsvp: (state, action) => {
      const index = state.rsvps.findIndex(rsvp => rsvp.id === action.payload.id);
      if (index !== -1) {
        state.rsvps[index] = { ...state.rsvps[index], ...action.payload };
      }
    },
    clearAllRsvps: (state) => {
      state.rsvps = [];
    },
    toggleAttendance: (state, action) => {
      const rsvp = state.rsvps.find(r => r.id === action.payload);
      if (rsvp) {
        rsvp.attending = !rsvp.attending;
      }
    }
  }
});

export const { addRsvp, removeRsvp, updateRsvp, clearAllRsvps, toggleAttendance } = rsvpSlice.actions;
export default rsvpSlice.reducer;
