/**
 * Email Service
 * Sends transactional emails to users
 */

// Simulated email sending (in real app, would use SendGrid, AWS SES, etc.)
async function sendWelcomeEmail(email, username) {
    console.log(`[EMAIL] Sending welcome email to ${email}`);

    const emailContent = {
        to: email,
        subject: 'Welcome to Our Platform!',
        body: `
      Hi ${username},

      Welcome to our e-commerce platform! We're excited to have you.

      Here's what you can do next:
      - Complete your profile
      - Browse our products
      - Set up payment methods

      If you have any questions, reply to this email.

      Best regards,
      The Team
    `
    };

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 100));

    console.log(`[EMAIL] Welcome email sent successfully to ${email}`);
    return { success: true, messageId: 'msg_' + Date.now() };
}

async function sendPasswordResetEmail(email, resetToken) {
    console.log(`[EMAIL] Sending password reset email to ${email}`);

    const resetLink = `https://example.com/reset-password?token=${resetToken}`;

    const emailContent = {
        to: email,
        subject: 'Password Reset Request',
        body: `
      Someone requested a password reset for your account.

      Click here to reset: ${resetLink}

      This link expires in 1 hour.

      If you didn't request this, ignore this email.
    `
    };

    await new Promise(resolve => setTimeout(resolve, 100));

    console.log(`[EMAIL] Password reset email sent to ${email}`);
    return { success: true, messageId: 'msg_' + Date.now() };
}

async function sendVerificationEmail(email, verificationToken) {
    console.log(`[EMAIL] Sending verification email to ${email}`);

    const verifyLink = `https://example.com/verify?token=${verificationToken}`;

    const emailContent = {
        to: email,
        subject: 'Verify Your Email Address',
        body: `
      Please verify your email address by clicking the link below:

      ${verifyLink}

      This helps us ensure account security.
    `
    };

    await new Promise(resolve => setTimeout(resolve, 100));

    console.log(`[EMAIL] Verification email sent to ${email}`);
    return { success: true, messageId: 'msg_' + Date.now() };
}

module.exports = {
    sendWelcomeEmail,
    sendPasswordResetEmail,
    sendVerificationEmail
};
