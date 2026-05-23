 import mongoose from "mongoose";

const dbConnection = async () => {
  try {

    await mongoose.connect(process.env.MONGO_URI || "mongodb+srv://Pratiksha:qoSQXKO8nzaEDMGf@cluster0.phjmwei.mongodb.net/?appName=Cluster0" );

    console.log("Database connected successfully");

  } catch (error) {

    console.log("Database connection error");
    console.log("Server running on port 5000");

    console.log(error);

  }
};

export default dbConnection;
