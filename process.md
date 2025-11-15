# Project Workflow


## 1. Setup the project

#### i. Initialize Prettier – Add and configure Prettier to ensure consistent code formatting across all team members.

#### ii. Initialize Git – Set up version control using Git:
- a. Run git init to initialize a new repository.
- b. Run git add . to stage all files. 
- c. Run git commit -m "Initial commit" to save the first commit.

#### iii. Add Nodemon – Install and configure Nodemon in the project directory to automatically restart the server whenever code changes are detected.


#### vi. Dotenv (Hide secrets) - Add Dotenv – Install and configure dotenv in the project directory. It loads environment variables from the .env file into process.env.
##### Storing configuration in environment variables (separate from the codebase) follows the Twelve-Factor App principle, which promotes cleaner, more secure, and easily configurable applications.


## 2. Added index.js & app.js
  - Index.js - The main entry point; starts the server on the defined port.
  - App.js - Initializes the Express app, loads middleware, and sets up routes. 


## 3. Project Structure Overview

#### i. public
##### The public folder stores static assets that are directly accessible to the client (browser).These files don’t require authentication or backend processing.

- images/ – Contains image files such as user profile pictures, product images, and icons.

- - .gitkeep – A placeholder file used to ensure Git tracks the folder even when it’s empty.

## ii. src/

#### The src folder contains the main source code for the backend application. It organizes files by functionality and follows a clean separation of concerns.

- a. controllers/

  - Handles the main business logic of the application.

  - Each controller file corresponds to a specific module and defines how requests and responses are processed.

  - Examples:

  - auth.controllers.js – Handles user authentication (login, signup, token generation).

  - project.controllers.js – Manages project creation, updates, and retrieval.

  - task.controllers.js – Handles task-related operations.

  - healthcheck.controllers.js – Provides endpoints to check API health.

- b. db/

  - Manages database configuration and connections.

  - Examples:

  - index.js – Sets up and exports the database connection (e.g., MongoDB with Mongoose).

  - .gitkeep – Ensures Git tracks the folder even if empty.

- c. middlewares/

  - Contains reusable middleware functions that execute before route handlers.

  - Used for authentication, validation, and file uploads.

  - Examples:

  - auth.middleware.js – Verifies authentication using tokens.

  - multer.middleware.js – Handles image/file uploads.

  - validator.middleware.js – Validates incoming request data.

- d. models/

  - Defines the data schema and structure for the database collections.

  - Examples:

  - user.models.js – Defines the user schema.

  - project.models.js – Defines the project schema.

  - task.models.js, note.models.js, subtask.models.js, projectmember.models.js – Define other related data models.

- e. routes/

  - Defines all API endpoints and maps them to the respective controller functions.

  - Examples:

  - auth.routes.js – Routes for signup, login, logout, etc.

  - project.routes.js – Routes for creating, updating, and fetching projects.

  - healthcheck.routes.js – Route for checking API health status.

- f. utils/

  - Contains helper functions and reusable logic used across multiple modules.

  - Examples:

  - api-error.js – Handles API error formatting.

  - api-response.js – Standardizes API success/failure responses.

  - async-handler.js – Simplifies async error handling.

  - constants.js – Stores reusable constants.

  - mail.js – Handles email-related functionality.

- g. validators/

  - Contains logic for validating request data before reaching controllers.

  - Ensures that only valid and clean data is processed by the backend.

  - Examples:

  - index.js – Exports all validators.

  - .gitkeep – Keeps the folder tracked in Git.


## 4. Root Files

#### These files sit at the root of the project and serve as the entry point or configuration layer for the backend.

#### Files:

- ##### **app.js** – Initializes the Express app, loads middleware, and sets up routes.
- ##### **index.js** – The main entry point; starts the server on the defined port.
- ##### **package.json** – Contains project dependencies, scripts, and metadata.
- ##### **PRD.md** – Documentation or project requirement details.


## 5. Setting up the Postman
#### Postman is a popular API development and testing tool. It allows developers, testers, and data engineers to:

 - Send requests to APIs.
  - View responses.
  - Debug, automate, and document APIs.

#### You can think of it as a GUI client for sending HTTP requests and analyzing how a server responds.

##### API (Application Programming Interface) is a way for two software systems to communicate.
###### For example:
- ###### You send a request → to a server (API endpoint)
- ###### Server processes it → sends back a response


## 6. Added CORS package 
#### CORS (Cross-Origin Resource Sharing) is a browser security mechanism that controls which web apps (origins) are allowed to access resources (like APIs) hosted on a different domain.

#### CORS (Cross-Origin Resource Sharing) is a browser security mechanism that controls which web apps (origins) are allowed to access resources (like APIs) hosted on a different domain.

### Breakdown of Your CORS Configuration

- #### **origin** - Specifies which domains are allowed to make requests to your API. 
  - #### You’re using:- <br> <br> origin: process.env.CORS_ORIGIN.split(",") || "http://localhost:5173", <br> <br> Meaning: you read allowed origins from your .env file (comma-separated list).

- #### **credentials: true** - This tells the browser to allow cookies, authorization headers, or TLS client certificates to be sent along with requests.

  - #### Used when: <br> <br> Your API uses sessions or JWT tokens stored in cookies. <br> <br> You want secure, authenticated communication.

  - #### **Important**: <br> When credentials: true, you must specify exact origins (no wildcards *).

  - #### **methods -** Specifies which HTTP methods are allowed for cross-origin requests. <br> <br> You included: <br> methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"] <br><br> This covers all common REST API methods. <br> (OPTIONS is used for preflight CORS checks — more on that below.)



- #### **allowedHeaders -** Defines which custom headers are allowed in requests from the frontend.

   - #### You included: <br> allowedHeaders: ["Content-Type", "Authorization"] <br><br> Meaning: <br> -> Allow requests that send JSON content (Content-Type: application/json). <br> -> Allow requests that include Authorization tokens (like Bearer JWT). <br><br> If the frontend tries to send any header not in this list, the browser will block it.


## 7. How to Work on Responses that comes from Server  

<img src="Project_Management_Backend/1Screenshot.png">

#### When the server send the response to the client, we can have 2 scenerios
#### 1. Response
- ###### We create an apiResponse.js file in "Utils" Folder, which contains a class - ApiResponse
- ###### This class standardizes all successful API responses.
- ###### Instead of sending raw JSON, we wrap it in a consistent structure.
- ###### Helps maintain a uniform API format across the whole backend.

   
#### 2. Error
- ###### This class is used to handle all error responses in a standardized format.

- ###### It extends the built-in 'Error' class so that it behaves like a native JavaScript error.

- ###### You can throw this error inside try/catch blocks or Express route handlers.


## 8. Add int Constant.js

##### A constants file (often named constants.js, constants.ts, or placed inside a /constants folder) is a centralized file that stores fixed values — values that do not change during the runtime of your application. <br> <br> Added the file in "Utils" Folder <br> <br> The file conatin User Roles like: <br> - Admin <br> - Project_Admin <br> - Members

#### These are things like: <br> <br> - API route names <br> - Error messages <br> - Environment-based settings <br> - User roles or permission levels <br> - Configuration keys <br> - HTTP status codes, etc.



## 9. Connecting to DataBase (MongoDB Atlas)

#### Install "mongoose" package <br> <br>Setup MongoDB Atlas and get the connection link <br> <br> "MONGO_URI = mongodb+srv://username:password@cluster0.mongodb.net/BaseCampDB" <br> Replace username and password with your MongoDB Atlas credentials.

#### Create a file named "index.js" in db folder to set up the connect 


## 10. Set up of the project

#### i. Controllers Folder — “The Logic of the Code” <br> Controllers handle what happens when a request reaches your API.
 - #### Controllers are files where we write the core business logic for handling requests and responses.
 - #### Each controller function defines what should happen when a specific API endpoint is hit.
 - #### This helps keep your code organized — routes define where to go, controllers define what to do.


#### ii. Routes Folder — “The API Paths” <br> Routes define the paths (URLs) that clients (like Postman or your frontend) will call to trigger controller logic.

- #### Routes define the endpoint URLs and map them to the controller functions that handle them.
- #### They keep the main app.js clean by separating route logic into smaller modules.



## 11. Writing code to check health for the Server & Application

#### A Health Check (or “heartbeat”) endpoint is a simple API route that tells you whether your server and application are running properly. <br> It’s like a “ping” to confirm your backend is alive and responding correctly.

#### a. **healthcheck.controller.js** - 

- #### Contains the logic for the health check route.
- #### It returns a 200 (OK) HTTP status with a message that confirms the server is operational.
- #### Wrapped in asyncHandler to handle any async errors gracefully.


#### b. **healthcheck.routes.js** - 

- #### Defines the route endpoint (/api/v1/healthcheck).
- #### Connects the URL to the healthCheck controller function.


#### c. **asyncHandler** - <br> asyncHandler is a higher-order function — a function that takes another function as input and returns a new one. <br><br> It is used to handle errors automatically in async (Promise-based) route handlers without having to write repetitive try...catch blocks in every controller. <br><br>


#### d. **App.js** - <br> <br> Loads all route files and connects them to the Express application. <br><br>



## 12. Creating a user schema for database (in models folder named user.model.js)
#### This file is used to define how user information will be stored and managed in your database. <br> It acts as a blueprint (schema) and controller (model) for your users.

#### We created a secure, structured, and reusable Mongoose model for handling users. <br> It defines all essential user data (email, password, avatar, tokens), automatically hashes passwords before saving, and provides a method to verify passwords during login.

#### i. **Imports**
- #### mongoose → used to define schema and create MongoDB models.
- #### bcrypt → used to securely hash user passwords.

#### ii. **Schema Creation**
- #### Created a userSchema using new Schema({...}, { timestamps: true }).
- #### timestamps: true automatically adds createdAt and updatedAt fields.

#### iii. **Schema Fields**
- #### avatar → stores user profile image URL and local path (default placeholder image if none provided).
- #### username → required, unique, lowercase, trimmed, and indexed for fast search.
- #### email → required, unique, lowercase, trimmed — used for login and communication.
- #### fullName → optional user’s full display name.
- #### password → required field; stores hashed password (secured using bcrypt).
- #### isEmailVerified → boolean flag showing if email is verified (default false).
- #### refreshToken → stores token used for session renewal (JWT refresh).
- #### forgotPassword & forgotPasswordExpiry → store reset password token and its expiration time.
- #### emailVerificationToken & emailVerificationExpiry → used for email verification links and expiry.

####  iv. **Pre-Save Hook**
- #### Runs automatically before saving a user document.
- #### If password is new/changed → hashes it using bcrypt (10 salt rounds).
- #### Ensures no plain-text passwords are stored in the database.

#### v. **Custom Schema Method**
- #### isPasswordCorrect() → compares entered password with hashed password.
- #### Used during login to validate user credentials.

####  vi. JWT Authentication (VERY IMPORTANT) <br> We added three JWT-related methods to handle the full authentication cycle:

- #### a. **generateAccessToken()** - <br> Creates a short-lived token containing:

  - #### _id
  - #### email
  - #### username

#### Signed using ACCESS_TOKEN_SECRET <br> Uses ACCESS_TOKEN_EXPIRY (like 15m / 1h) <br> Sent with every authenticated request (Authorization: Bearer "token") <br><br> Purpose: <br> Allows protected routes to verify who the user is and whether the request is allowed.

- #### b. **generateRefreshToken()** - <br> Creates a long-lived token, containing only:

  - #### _id

#### Signed using REFRESH_TOKEN_SECRET <br> Uses REFRESH_TOKEN_EXPIRY (like 7 days / 30 days) <br> Stored in the database + sent as an HttpOnly cookie <br> <br> Purpose: <br> Used to issue a new access token without requiring login again when the access token expires.

- #### c. **generateTemporaryToken()** - <br> Creates secure random tokens used for:

  - #### Password reset
  - #### Email verification<
  
- - #### Generates:

- - - #### unHashedToken → sent to user email
- - - #### uhashedToken → stored in database (for security)
- - - #### utokenExpiry → short expiry (20 minutes)

#### Purpose: Provides secure one-time tokens for sensitive operations.


#### **vii. Model Creation** <br> mongoose.model("User", userSchema)

- #### mongoose.model("User", userSchema) → converts schema into a User model.
- #### Used to interact with MongoDB (create, read, update, delete users).

#### Converts schema into a User model, enabling:



- #### User.create()
- #### User.find()
- #### User.findOne()
- #### User.updateOne()
- #### User.deleteOne()
#### and many more

#### viii. **Export** <br> export const User <br> Allows the User model to be imported anywhere in your project — controllers, middleware, authentication logic, etc.





## 13. Setting Up Email Utility (Mail Service) — mail.js

This section explains how the backend sends verification emails, password reset emails, and other notification emails to users using Mailgen and Nodemailer.

Email functionality is an important part of modern backend systems, especially for:

Email verification

Password reset

Account notifications

Alerts and confirmations

We created a reusable email utility inside the utils folder to handle all email-related logic.

i. Imports Used

mailgen → generates beautiful HTML emails using templates.

nodemailer → sends emails through SMTP (Mailtrap in development).

Mailgen handles the email design, while Nodemailer handles the delivery.

ii. sendEmail() Function

This is the main function responsible for:

1. Preparing the Email

Creates a Mailgen instance (template + branding).

Generates the email content in:

Plain text version (emailTextual)

HTML version (emailHtml) → for email clients that support rich formatting

2. Creating Transporter

Uses Nodemailer’s SMTP configuration to connect to Mailtrap:

MAILTRAP_SMTP_HOST

MAILTRAP_SMTP_PORT

MAILTRAP_SMTP_USER

MAILTRAP_SMTP_PASS

These values are loaded from the .env file to keep credentials secure.

3. Sending the Email

Sends the email using:

from → sender

to → recipient

subject → email subject

text → plain text version

html → HTML version

All parameters come from options, making the function flexible and reusable for any future email type.

4. Error Handling

A try/catch block ensures the server does not crash if email sending fails.
Instead, it logs a warning message silently.

iii. emailVerificationMailgenContent()

This function prepares the Mailgen template for email verification.

It includes:

Username

Welcome message

Email verification button

Verification link

Helpful support message

The output is a Mailgen-compatible object, consumed by sendEmail().

This enables the backend to send a verification email during signup.

iv. forgotPasswordMailgenContent()

This function prepares the template for password reset emails.

It includes:

Username

Reset instructions

Reset password button

Secure password reset link

Support message

The email link expires after a few minutes (based on your temporary token expiry).

This supports a complete forgot-password workflow.

v. Exported Utilities

The file exports:

sendEmail → main function to send any email

emailVerificationMailgenContent → template for verifying emails

forgotPasswordMailgenContent → template for password reset emails

These can now be used in:

signup controllers

forgot password controllers

email verification controllers

admin notifications




## 14. User Registration Logic (registerUser Controller + Token Generation)

This part explains how the user registration API works inside the backend.
It handles creating a new user, generating verification tokens, sending verification emails, and returning a safe response to the client.

The registration flow is secure, scalable, and based on industry-standard authentication practices.

i. generateAccessAndRefreshToken() Utility

This helper function is responsible for generating the JWT access token and refresh token for a given user.

Purpose

accessToken → short-lived token used on every request

refreshToken → long-lived token stored in DB and used to issue new access tokens

What it does

Finds the user by their userId.

Calls model methods:

user.generateAccessToken()

user.generateRefreshToken()

Stores the refresh token in the user’s database record.

Saves the user without re-validating schema fields.

Returns both tokens to the controller.

Why this is needed

Keeps login sessions persistent.

Makes sure the refresh token is stored securely for session validation.

Separates token logic from controller logic for cleaner code.

ii. registerUser() Controller — User Signup Flow

This controller handles new user registration with email verification support.

It follows a step-by-step process to ensure:

Data validation

Unique user creation

Security via hashing and tokens

Verification link delivery by email

Clean API response

iii. Step-by-Step Signup Workflow
1. Extract fields from request body

Receives:

email

username

password

These are validated and used to create the user account.

2. Check if the user already exists

Searches the DB for duplicate:

email

username

If found → throws 409 Conflict error.

3. Create the new user

Creates the Mongoose user document with:

email

username

password

isEmailVerified: false

Password is automatically hashed due to your pre-save hook.

4. Generate Email Verification Token

Uses the model’s generateTemporaryToken() to create:

unHashedToken → sent to the user via email

hashedToken → stored securely in DB

tokenExpiry → expires in 20 minutes

This prevents unauthorized email verification attempts.

5. Store verification token in the database

The user document is updated with:

emailVerificationToken

emailVerificationExpiry

Saved again without triggering validation.

6. Send verification email

Calls sendEmail() with template from emailVerificationMailgenContent(), which sends a beautiful email containing:

welcome message

verify-email button

secure verification link

Verification URL looks like:

/api/v1/users/verify-email/<unHashedToken>

7. Remove sensitive fields

Before sending response:

password

refreshToken

verificationToken fields

are removed from the returned user object.

8. Send success response

Returns 201 Created with a standard ApiResponse containing:

created user

success message

info about verification email sent

iv. Why This Registration Flow is Important
✔ Secure

No plain password stored

No token stored unhashed

Verification flow prevents fake accounts

✔ Scalable

Token logic separated from controller

Reusable email utility

DB-driven verification system

✔ Modern Authentication Standard

This pattern is used by:

Google

GitHub

Notion

Trello

Most modern SaaS apps

✔ Interview-Ready

You can confidently explain:

JWT

Email verification mechanism

Secure token storage

Signup process flow

Temporary token usage




## 15. Setting Up Authentication Routes (auth.routes.js)

This section explains how the authentication routes are created and integrated into the Express application.
Routes act as entry points (URLs) that the frontend or Postman hits to trigger controller functions.

For authentication, the first route we add is the User Registration Route.

i. Creating auth.routes.js in the routes folder

A new file named auth.routes.js is created inside the /routes directory to manage all authentication-related endpoints such as signup, login, logout, token refresh, etc.

Inside the file:

✔ Importing Required Modules

Router from Express → used to create a modular route handler

registeredUser controller → handles registration logic

✔ Defining the Registration Route
router.route("/register").post(registeredUser);


This defines:

Endpoint: /register

Method: POST

Controller: registeredUser

This means when a client sends a POST request to:

POST /api/v1/auth/register


→ the registeredUser controller will run the signup logic.

✔ Export Router

export default router;
Allows the route definitions to be imported into app.js.

ii. Importing Routes in app.js

The auth.routes.js file is imported into the main application so Express knows these routes exist.

import authRouter from "./routes/auth.routes.js";
app.use("/api/v1/auth", authRouter);

✔ Why do we use /api/v1/auth?

/api → indicates this is part of the backend API

/v1 → API versioning (important for future updates)

/auth → all authentication routes grouped under one section

Now all auth routes follow this structure:

Feature	Final URL
Register	/api/v1/auth/register
Login (future)	/api/v1/auth/login
Logout (future)	/api/v1/auth/logout
Refresh Token	/api/v1/auth/refresh-token

This keeps your API clean, organized, and scalable.

iii. Why Authentication Routes Are Separated?

Keeping authentication routes in a dedicated file (auth.routes.js) provides:

✔ Clean File Structure

Auth logic stays separate from other route files like projects, tasks, health check, etc.