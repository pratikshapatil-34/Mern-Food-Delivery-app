import ErrorHandler from "../error/error.js";
import { Reservation } from "../models/reservationSchema.js";

export const sendReservation = async (req, res, next) => {

  const { First_name, Last_name, email, phone, time, date } = req.body;

  if (!First_name || !Last_name || !email || !phone || !time || !date) {
    return next(new ErrorHandler("Please fill all fields", 400));
  }

  try {

    await Reservation.create({
      First_name,
      Last_name,
      email,
      phone,
      time,
      date,
    });

    return res.status(200).json({
      success: true,
      message: "Reservation created successfully",
    });

  } catch (error) {

    return next(new ErrorHandler(error.message, 500));

  }
};