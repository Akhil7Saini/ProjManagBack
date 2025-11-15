// Importing required modules and utilities
// User → Mongoose model used to interact with the Users collection
// ApiResponse → helper class to send consistent API responses
// ApiError → custom error class for clean error handling
// asyncHandler → wrapper to automatically catch async errors
// emailVerificationMailgenContent + sendEmail → used to generate and send email verification emails
import { User } from "../models/user.models.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";
import { emailVerificationMailgenContent, sendEmail } from "../utils/mail.js";


// ============================================================================
// 🔐 Function: generateAccessAndRefreshToken()
// Purpose: Generate new JWT Access + Refresh tokens for a user
// Why we need this:
//  - accessToken → short-term authentication token
//  - refreshToken → long-term token to generate new access tokens
// ============================================================================
const generateAccessAndRefreshToken = async (userId) => {
    try {
        // Find the user by ID
        const user = await User.findById(userId);

        // Generate tokens using methods defined in the User model
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        // Save the refresh token inside the user document
        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false }); // skip validations

        // Return both tokens
        return { accessToken, refreshToken };
    } catch (error) {
        throw new ApiError(500, "Something went wrong while generating Access Token");
    }
};



// ============================================================================
// 📝 Controller: registeredUser()
// Purpose: Handles user registration process
// What this function does:
//  1. Extracts user data from request body
//  2. Checks if username/email already exists (prevent duplicates)
//  3. Creates the new user
//  4. Generates a temporary email verification token
//  5. Saves the verification token in DB
//  6. Sends email verification link via Mailgen + Nodemailer
//  7. Returns sanitized user object in the response
// ============================================================================
const registeredUser = asyncHandler(async (req, res) => {

    // Extract required fields from the request body
    const { email, username, password, role } = req.body;

    // Check if user already exists with same email or username
    const existedUser = await User.findOne({
        $or: [{ username }, { email }],
    });

    if (existedUser) {
        throw new ApiError(409, "User with email or username already exists");
    }

    // Create the user (not verified yet)
    const user = await User.create({
        email,
        password,
        username,
        isEmailVerified: false,
    });

    // Generate temporary token used for email verification
    // unHashedToken → sent to user
    // hashedToken → stored in DB for security
    // tokenExpiry → sets expiry time
    const { unHashedToken, hashedToken, tokenExpiry } = user.generateTemporaryToken();

    // Save token & expiry inside user document
    user.emailVerificationToken = hashedToken;
    user.emailVerificationExpiry = tokenExpiry;

    // Save user again (skip validations)
    await user.save({ validateBeforeSave: false });

    // Send email verification link to the user
    await sendEmail({
        email: user?.email,
        subject: "Please verify your email",
        mailgenContent: emailVerificationMailgenContent(
            user.username,

            // Email verification URL (FIX: ap1 → api)
            `${req.protocol}://${req.get("host")}/api/v1/users/verify-email/${unHashedToken}`
        ),
    });

    // Fetch the sanitized user (remove sensitive fields)
    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken -emailVerificationToken -emailVerificationExpiry"
    );

    // Safety check
    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while registering the user");
    }

    // Send success response
    return res.status(201).json(
        new ApiResponse(
            200,
            { user: createdUser },
            "User registered successfully and verification email has been sent to your email"
        )
    );
});


const login = asyncHandler(async (req, re) => {
    const {email, password, username} = req.body

    if(!username || !email){
        throw new ApiError(400, "Username or Email is required")
    }

    const user = await User.findOne({ email });

    if(!user){
        throw new ApiError(400, "User does not exist");
    }

    const isPasswordValid = await user.isPasswordCorrect(password);

    if(!isPasswordValid){
        throw new ApiError(400, "InValid credentials");
    }

    const {accessToken, refreshToken} = await generateAccessAndRefreshToken(user._id,);

    const loggedInUser = await User.findById(user._id).select(
        "-password -refreshToken -emailVerificationToken -emailVerificationExpiry"
    );

    const options = {
        httpOnly: true,
        secure: true
    }


    return res
        .status(200)
        .cookie("accesToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new ApiResponse(
                200,
                {
                    user: loggedInUser,
                    accessToken,
                    refreshToken,
                },
                "User logged-in successfully"
            ),
        )
});


// Exporting controller
export { registeredUser, login };
