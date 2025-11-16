// Importing the 'express' package
// Express is a popular, minimal and flexible Node.js web framework used to build APIs and web servers
import express from "express";

import cors from "cors"


import cookieParser from "cookie-parser";

// Create an Express application
// 'app' is an instance of Express that will handle HTTP requests and responses
const app = express();


// Basci Configuration

/*
    - This middleware is used to parse incoming JSON data from the request body.
    - It automatically converts raw JSON payloads (sent by the client) into JavaScript objects, which you can then access using req.body.
    - The 'limit' option restricts the maximum size of incoming JSON data (16kb in this case),preventing large payload attacks or accidental large data submissions. 
*/
app.use(express.json({limit:"16kb"}));

/*    
    - This middleware is used to parse data that is sent via HTML forms (i.e.,           application/x-www-form-urlencoded format).
    - When data is submitted through a form, browsers automatically encode it before sending — like this:
    -->       name=akhil&email=akhil@example.com
    - express.urlencoded() decodes that encoded data back into a readable JavaScript object, so your server can access it easily through req.body.
    When 'extended' is true, it allows nested objects in the URL-encoded data (uses the qs library).
    - When 'extended' is false, only simple key-value pairs can be parsed.
    - The 'limit' option again restricts the maximum body size for security and performance. 
*/
app.use(express.urlencoded({extended: true, limit: "16kb"}));


/*
- Serves static files (like images, CSS, JS files) directly from the specified folder ("public").
- This means any file inside the 'public' directory can be accessed directly through the browser.
  Example:
    A file located at public/images/logo.png
    can be accessed at http://localhost:5000/images/logo.png
- This helps serve static resources efficiently without writing extra routes.
*/
app.use(express.static("public"));



// Cors configuration
app.use(
    cors({
        origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"]
    }),
);


app.use(cookieParser())



import healtCheckRouter from "./routes/healthcheck.routes.js";
app.use("/api/v1/healthcheck", healtCheckRouter);



import authRouter from "./routes/auth.routes.js";
app.use("/api/v1/auth", authRouter);



app.get("/", (req, res) => {
    res.send("Welcome to BaseCamp Project Manager");
})

export default app;