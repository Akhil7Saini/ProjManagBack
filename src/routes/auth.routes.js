// Importing the Router from Express
// Router allows us to create modular and clean route handlers in a separate file
import { Router } from "express";

// Importing the controller function that handles user registration
// registeredUser contains all business logic for creating a new user
import { changeCurrentPassword,
  forgotPasswordRequest,
  getCurrentUser,
  login,
  logoutUser,
  refreshAccessToken,
  registeredUser,
  resendEmailVerification,
  resetForgotPassword,
  verifyEmail, } from "../controllers/auth.controllers.js";

import { validate } from "../middlewares/validator.middleware.js";
import { userChangeCurrentPasswordValidator,
  userForgotPasswordValidator,
  userLoginValidator,
  userRegisterValidator,
  userResetForgotPasswordValidator, } from "../validators/index.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";


// Creating a new router instance
// All authentication-related routes will be added to this router object
const router = Router();


// Route: POST /register
// Purpose: To register a new user
// When a POST request hits "/register", the registeredUser controller will execute
router.route("/register").post(userRegisterValidator(), validate, registeredUser);

router.route("/login").post(userLoginValidator(), validate, login);

router.route("/verify-email/:verificationToken").get(verifyEmail);

router.route("/refresh-token").post(refreshAccessToken);

router
  .route("/forgot-password")
  .post(userForgotPasswordValidator(), validate, forgotPasswordRequest);

router
  .route("/reset-password/:resetToken")
  .post(userResetForgotPasswordValidator(), validate, resetForgotPassword);




// ---------------
// secure routes


router.route("/logout").post(verifyJWT, logoutUser);

router.route("/current-user").post(verifyJWT, getCurrentUser);

router
  .route("/change-password")
  .post(
    verifyJWT,
    userChangeCurrentPasswordValidator(),
    validate,
    changeCurrentPassword,
);

router
  .route("/resend-email-verification")
  .post(verifyJWT, resendEmailVerification);


// Exporting the router so it can be used inside app.js
// This allows us to mount it under: /api/v1/auth
export default router;
