import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
  First_name: {
    type: String,
    required: true,
  },

  Last_name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  phone: {
    type: String,
    required: true,
  },

  time: {
    type: String,
    required: true,
  },

  date: {
    type: String,
    required: true,
  },
});

export const Reservation = mongoose.model(
  "Reservation",
  reservationSchema
);