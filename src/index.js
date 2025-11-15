// Importing the 'dotenv' package
// dotenv allows us to load environment variables from a .env file into process.env
// This helps keep sensitive data (like API keys, DB passwords, etc.) outside the code
import dotenv from "dotenv";

// Importing the 'express' package
// Express is a popular, minimal and flexible Node.js web framework used to build APIs and web servers
import app from "./app.js";



import connectDB from "./db/index.js"

// Load environment variables from the .env file located at the specified path
// dotenv.config() reads the .env file and assigns variables to process.env
dotenv.config({
    path: "./.env", // Path to the .env file (optional, defaults to "./.env")
});


// Define the port number on which the server will listen
// process.env.PORT retrieves the PORT value from the .env file (environment variables) first
// If it's not defined, it defaults to 3000
const port = process.env.PORT || 3000;

// Define a route for the home page ("/")
// When a GET request is made to the root URL ("/"), this callback function runs and sends a response "Hello World!" to the client
// req = request object, res = response object
// app.get('/', (req, res) => {
//   res.send('Hello World!'); // Send "Hello World!" as the HTTP response
// });



// Start the server and make it listen for requests on the defined port
// app.listen() makes the app start listening for incoming HTTP requests on the specified port
// Once the server starts, the callback runs and logs a message
connectDB()
  .then( () =>{
    app.listen(port, () => {
      console.log(`Example app listening on port http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:- ", err);
    process.exit(1);
  });