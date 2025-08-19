import doctorsReducer from '../redux/doctorSlice';
import appointmentsReducer from "./appointmentSlice";
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
reducer : {
    doctors : doctorsReducer,
     appointments: appointmentsReducer
}
});