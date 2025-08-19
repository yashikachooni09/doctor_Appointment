import { createSlice } from "@reduxjs/toolkit";
import { doctors as staticDoctors } from "../assets";

const doctorSlice = createSlice({
  name: "doctors",
  initialState: {
    allDoctor: staticDoctors,
    filteredDoctor: staticDoctors,
  },
  reducers: {
    filterBySpeciality: (state, action) => {
      const speciality = action.payload;
      state.filteredDoctor = speciality
        ? state.allDoctor.filter(doc => doc.speciality === speciality)
        : state.allDoctor;
    }
  }
});

export const { filterBySpeciality } = doctorSlice.actions;
export default doctorSlice.reducer;
