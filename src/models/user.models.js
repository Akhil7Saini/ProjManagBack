// ============================================================================
// USER MODEL (user.model.js)
// Defines how user data is stored in MongoDB using Mongoose schemas.
// Includes password hashing, JWT token generation, and security token utilities.
// ============================================================================

// Importing mongoose to define schema and interact with MongoDB
import mongoose, { Schema } from "mongoose";

// Importing bcrypt → used for hashing passwords before saving to DB
import bcrypt from "bcrypt";

// Importing JWT → used for creating access and refresh tokens
import jwt from "jsonwebtoken";

// Importing crypto → used for generating temporary secure tokens
// (like forgot-password token, email verification token)
import crypto from "crypto";


// ============================================================================
// USER SCHEMA (Structure of how user data is stored inside MongoDB)
// ============================================================================
const userSchema = new Schema(
    {
        // ---------------------------------------------------------
        // AVATAR: Stores user's profile picture details
        // url → Cloud image URL
        // localPath → Server-stored path (if stored locally)
        // ---------------------------------------------------------
        avatar:{
            type:{
                url: String,
                localPath: String,
            },
            default:{
                url: `https://placehold.co/200x200`,  // Default placeholder
                localPath: "",
            }
        },

        // ---------------------------------------------------------
        // USERNAME: Unique identifier chosen by user
        // Required, unique, auto-lowercased, trimmed, indexed
        // ---------------------------------------------------------
        username:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true,
        },

        // ---------------------------------------------------------
        // EMAIL: Used for login + communication
        // Must be unique and properly formatted
        // ---------------------------------------------------------
        email:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        // ---------------------------------------------------------
        // FULL NAME
        // Optional but cleaned using trim()
        // ---------------------------------------------------------
        fullName:{
            type: String,
            trim: true,
        },

        // ---------------------------------------------------------
        // PASSWORD
        // Stored as hashed value (NOT plain text)
        // Hashed before saving using bcrypt in a pre-save hook
        // ---------------------------------------------------------
        password:{
            type: String,
            required: [true, "Password is required"]
        },

        // ---------------------------------------------------------
        // EMAIL VERIFICATION FLAG
        // Helps check whether user confirmed their email or not
        // ---------------------------------------------------------
        isEmailVerified:{
            type: Boolean,
            default: false
        },

        // ---------------------------------------------------------
        // REFRESH TOKEN STORAGE
        // Used for issuing new access tokens without logging in again
        // Stored in DB for extra security and verification
        // ---------------------------------------------------------
        refreshToken:{
            type: String
        },

        // ---------------------------------------------------------
        // FORGOT PASSWORD TOKENS
        // Stores hashed reset-token and expiry timestamp
        // Used for secure password reset workflow
        // ---------------------------------------------------------
        forgotPasswordToken:{
            type: String
        },
        forgotPasswordExpiry:{
            type: Date
        },

        // ---------------------------------------------------------
        // EMAIL VERIFICATION TOKENS
        // Used when a new user signs up and needs to verify email
        // ---------------------------------------------------------
        emailVerificationToken:{
            type: String
        },
        emailVerificationExpiry:{
            type: Date
        },
    },
    {
        // Automatically adds createdAt & updatedAt timestamps
        timestamps: true,
    },
);


// ============================================================================
// PRE-SAVE HOOK: HASH PASSWORD BEFORE SAVING
// ============================================================================
// This middleware runs **before saving** a document.
// If password is new/modified → hash it using bcrypt.
// Prevents storing plain text passwords → increases security.
userSchema.pre("save", async function(next){
    // If password is NOT modified, skip hashing
    if(!this.isModified("password")) return next();

    // Hash password with salt rounds = 10
    this.password = await bcrypt.hash(this.password, 10);
});


// ============================================================================
// METHOD: CHECK IF ENTERED PASSWORD MATCHES HASHED PASSWORD
// ============================================================================
// Used during login to verify user's password.
userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password);
};


// ============================================================================
// METHOD: GENERATE ACCESS TOKEN
// ============================================================================
// Access Token contains short-lived data:
//   → _id, username, email
//   → expires quickly (like 15 min / 1 hour)
// Stored in browser memory or HTTP-only cookie.
// Used for authorization in every request.
userSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            username: this.username
        },
        process.env.ACCESS_TOKEN_SECRET,           // Secret key
        {expiresIn: process.env.ACCESS_TOKEN_EXPIRY} // Expiry time
    );
};


// ============================================================================
// METHOD: GENERATE REFRESH TOKEN
// ============================================================================
// Refresh Token:
//   → Long-lived (days/months)
//   → Contains only user ID
//   → Stored in DB + HTTP-only cookies
//   → Used to generate new Access Tokens
//
// Helps keep the user logged in even after Access Token expires.
userSchema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            _id: this._id
        },
        process.env.REFRESH_TOKEN_SECRET,
        {expiresIn: process.env.REFRESH_TOKEN_EXPIRY}
    );
};


// ============================================================================
// METHOD: GENERATE TEMPORARY TOKEN (For Forgot Password / Email Verification)
// ============================================================================
// 1. Generate random un-hashed token
// 2. Hash it using sha256 → save hashed version in DB
// 3. Send un-hashed token to user via email
// 4. Token expires after 20 minutes
//
// Why hashed?
//   → Even if DB leaks, reset tokens stay secure.
userSchema.methods.generateTemporaryToken = function() {
    // Random token sent to user
    const unHashedToken = crypto.randomBytes(20).toString("hex");

    // Hashed version stored in DB
    const hashedToken = crypto
                        .createHash("sha256")
                        .update(unHashedToken)
                        .digest("hex");

    // Set expiry (20 minutes)
    const tokenExpiry = Date.now() + (20*60*1000);

    return {unHashedToken, hashedToken, tokenExpiry};
};


// ============================================================================
// CREATE & EXPORT USER MODEL
// ============================================================================
// Model allows performing CRUD operations like:
//   User.create()
//   User.find()
//   User.findById()
//   User.updateOne()
//   User.deleteMany()
export const User = mongoose.model("User", userSchema);
