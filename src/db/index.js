
// This file handles the connection between our Node.js (Express) 
// application and the MongoDB Atlas cloud database using Mongoose.
//
// Mongoose is an ODM (Object Data Modeling) library for MongoDB 
// that provides a simple, schema-based way to model and manage data.
//
// The connection URL (MONGO_URI) is stored securely inside the .env file 
// to avoid exposing sensitive credentials in the code.
// =============================================================

import mongoose from "mongoose"; // Importing Mongoose for MongoDB connection

// -------------------------------------------------------------
// 🧩 connectDB FUNCTION
// -------------------------------------------------------------
// This is an asynchronous function responsible for establishing a 
// connection to the MongoDB database.
//
// It uses mongoose.connect(), which returns a Promise. 
// If the connection is successful → logs "MongoDB Connected".
// If it fails → logs the error and exits the process with code 1 
// to prevent the server from running without a database.
// -------------------------------------------------------------
const connectDB = async () => {
    try {
        /*
            process.env.MONGO_URI → 
            Accesses the MongoDB connection string stored in the .env file.

            Example (.env):
            MONGO_URI = mongodb+srv://<username>:<password>@cluster0.mongodb.net/BaseCampDB

            mongoose.connect() automatically handles:
              - Connection pooling
              - Reconnection attempts
              - Parsing connection strings
        */
        await mongoose.connect(process.env.MONGO_URI);

        // If the connection is successful
        console.log("✅ MongoDB Connected Successfully");
    } 
    catch (error) {
        /*
            If the connection fails, the error is caught here.
            process.exit(1) → Immediately stops the server with an exit code of 1.
            (0 = success, 1 = failure)

            This prevents the server from running in a broken state 
            without a proper database connection.
        */
        console.log("❌ MongoDB Connection Error:", error);
        process.exit(1);
    }
};

// Exporting the connectDB function so it can be imported and 
// used inside index.js (before starting the server)
export default connectDB;


// =============================================================
// 🧠 HOW THIS WORKS IN YOUR PROJECT
// -------------------------------------------------------------
// 1️⃣ The .env file contains your MongoDB Atlas URI:
//
//     MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/BaseCampDB
//
// 2️⃣ You import and call this function in index.js before 
//     starting the Express server:
//
//     import connectDB from "./db/db.js";
//
//     connectDB()
//       .then(() => {
//         app.listen(port, () => console.log(`Server running on port ${port}`));
//       })
//       .catch((err) => console.error("DB connection failed:", err));
//
// 3️⃣ When you run your app, Mongoose connects to Atlas,
//     and you’ll see:
//         ✅ MongoDB Connected Successfully
//
