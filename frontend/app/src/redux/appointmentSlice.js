// redux/appointmentsSlice.js
import { createSlice } from "@reduxjs/toolkit";

// 🔸 Initial State
const initialState = {
  all: [],       // All appointments (for Admin Panel or Doctor Panel)
  user: [],      // Logged-in user's appointments (My Appointments Page)
  loading: false,
  error: null
};

// 🔸 Create Slice
const appointmentsSlice = createSlice({
  name: "appointments",
  initialState,
  reducers: {

    // 1️⃣ When API call starts (for loading state)
    fetchStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    // 2️⃣ On successful fetch of all appointments (Admin)
    fetchAllSuccess: (state, action) => {
      state.all = action.payload;  // payload = array of all appointments
      state.loading = false;
    },

    // 3️⃣ On successful fetch of logged-in user's appointments
    fetchUserSuccess: (state, action) => {
      state.user = action.payload; // payload = array of user's appointments
      state.loading = false;
    },

    // 4️⃣ If fetching fails
    fetchFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload; // payload = error message
    },

    // 5️⃣ Add appointment after successful booking
    addAppointment: (state, action) => {
      state.all.push(action.payload);   // Add to all appointments
      state.user.push(action.payload);  // Also add to user appointments
    },

    // 6️⃣ (Optional) Delete appointment
    deleteAppointment: (state, action) => {
      const id = action.payload;
      state.user = state.user.filter(app => app._id !== id);
      state.all = state.all.filter(app => app._id !== id);
    },

    // 7️⃣ (Optional) Clear state on logout
    clearAppointments: (state) => {
      state.user = [];
      state.all = [];
      state.loading = false;
      state.error = null;
    }
  }
});

// 🔸 Export Actions
export const {
  fetchStart,
  fetchAllSuccess,
  fetchUserSuccess,
  fetchFailure,
  addAppointment,
  deleteAppointment,
  clearAppointments
} = appointmentsSlice.actions;

// 🔸 Export Reducer
export default appointmentsSlice.reducer;
