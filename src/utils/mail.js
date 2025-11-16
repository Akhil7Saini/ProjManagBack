// Importing dependencies
// mailgen → to easily generate beautiful email templates
// nodemailer → to send emails from Node.js using SMTP
import mailgen from "mailgen";
import nodemailer from "nodemailer";

// ============================================================================
// 📧 Function: sendEmail()
// Purpose: Used to prepare and send emails like verification and reset emails
// ============================================================================
const sendEmail = async (options) => {

    // 1️⃣ Create a mail generator instance
    // Mailgen helps design email content with themes and product branding
    const mailGenerator = new mailgen({
        theme: "default", // mail template theme
        product: {
            name: "Task Manager", // name displayed in email footer
            link: "https://taskmanagerlink.com" // website link displayed in email footer
        }
    });

    // 2️⃣ Generate the actual email content
    // Converts the Mailgen content (body, intro, button, outro) into readable formats
    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent); // plain text version
    const emailHtml  = mailGenerator.generate(options.mailgenContent);   // HTML version (typo: should be generate(), not generatePlaintext)

    // 3️⃣ Create a transporter using nodemailer
    // Defines SMTP configuration for sending emails (Mailtrap is used for testing)
    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,   // your Mailtrap host from .env
        port: process.env.MAILTRAP_SMTP_PORT,   // Mailtrap port
        auth: {
            user: process.env.MAILTRAP_SMTP_USER, // SMTP username
            pass: process.env.MAILTRAP_SMTP_PASS  // SMTP password
        }
    });

    // 4️⃣ Define the email details
    // Who it’s from, who it’s going to, subject, and content
    const mail = {
        from: "mail.taskmanager@example.com", // sender address
        to: options.email,                    // recipient email address
        subject: options.subject,             // email subject line
        text: emailTextual,                   // plain text version of email
        html: emailHtml                       // HTML version of email
    };

    // 5️⃣ Try sending the email
    // If it fails, catch the error and show a message in console
    try {
        await transporter.sendMail(mail);
    } catch (error) {
        console.error("Email Service Failed Silently. Make sure you have provided your MAILTRAP credentials in the .env file");
        console.error("Error: ", error);
    }
};

// ============================================================================
// 📩 Function: emailVerificationMailgenContent()
// Purpose: Creates an email template for verifying a user’s email address
// ============================================================================
const emailVerificationMailgenContent = (username, verificationUrl) => {
    return {
        body: {
            name: username, // recipient’s name displayed in email
            intro: "Welcome to our Website! We're excited to have you onboard", // greeting text
            action: {
                instructions: "To verify your email please click on the following button",
                button: {
                    color: "#22BC66", // color of button
                    text: "Verify your email", // text inside button
                    link: verificationUrl // link for email verification
                }
            },
            outro: "Need help, or have questions? Just reply to the email, we'd love to help"
        }
    };
};

// ============================================================================
// 🔑 Function: forgotPasswordMailgenContent()
// Purpose: Creates an email template for sending password reset links
// ============================================================================
const forgotPasswordMailgenContent = (username, passwordResetUrl) => {
    return {
        body: {
            name: username, // recipient’s name displayed in email
            intro: "We got a request to reset the password of your account", // info message
            action: {
                instructions: "To reset your password click on the following button",
                button: {
                    color: "#22BC66", // button color
                    text: "Reset password", // button text
                    link: passwordResetUrl // link for resetting password
                }
            },
            outro: "Need help, or have questions? Just reply to the email, we'd love to help"
        }
    };
};

// ============================================================================
// ✅ Exporting all functions
// These functions are used by other parts of the backend (like controllers)
// to generate and send verification or password reset emails
// ============================================================================
export {
    emailVerificationMailgenContent,
    forgotPasswordMailgenContent,
    sendEmail
};
