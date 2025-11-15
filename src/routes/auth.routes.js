// Importing the Router from Express
// Router allows us to create modular and clean route handlers in a separate file
import { Router } from "express";

// Importing the controller function that handles user registration
// registeredUser contains all business logic for creating a new user
import { registeredUser, login } from "../controllers/auth.controllers.js";

import { validate } from "../middlewares/validator.middleware.js";
import { userLoginValidator, userRegisterValidator } from "../validators/index.js";


// Creating a new router instance
// All authentication-related routes will be added to this router object
const router = Router();


// Route: POST /register
// Purpose: To register a new user
// When a POST request hits "/register", the registeredUser controller will execute
router.route("/register").post(userRegisterValidator(), validate, registeredUser);
router.route("/login").post(userLoginValidator(), validate, login);


// Exporting the router so it can be used inside app.js
// This allows us to mount it under: /api/v1/auth
export default router;
