/**
 * Input Validators
 * Legacy validation rules
 */

function validateEmail(email) {
    if (!email) {
        return { valid: false, error: 'Email is required' };
    }

    // Simple email regex (not RFC compliant, but good enough for most cases)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return { valid: false, error: 'Invalid email format' };
    }

    // Check for common typos
    const commonTypos = ['gmial.com', 'yaho.com', 'hotmial.com'];
    const domain = email.split('@')[1];
    if (commonTypos.includes(domain)) {
        return { valid: false, error: `Did you mean ${domain.replace('mial', 'mail').replace('yaho', 'yahoo')}?` };
    }

    return { valid: true };
}

function validatePassword(password) {
    if (!password) {
        return { valid: false, error: 'Password is required' };
    }

    // Minimum 8 characters
    if (password.length < 8) {
        return { valid: false, error: 'Password must be at least 8 characters' };
    }

    // Must contain at least one number
    if (!/\d/.test(password)) {
        return { valid: false, error: 'Password must contain at least one number' };
    }

    // Must contain at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
        return { valid: false, error: 'Password must contain at least one uppercase letter' };
    }

    // Must contain at least one lowercase letter
    if (!/[a-z]/.test(password)) {
        return { valid: false, error: 'Password must contain at least one lowercase letter' };
    }

    // Check for common passwords (simplified check)
    const commonPasswords = ['Password123', 'Qwerty123', 'Welcome123', 'Admin123'];
    if (commonPasswords.includes(password)) {
        return { valid: false, error: 'Password is too common' };
    }

    return { valid: true };
}

function validateUsername(username) {
    if (!username) {
        return { valid: false, error: 'Username is required' };
    }

    // Length check (3-20 characters)
    if (username.length < 3 || username.length > 20) {
        return { valid: false, error: 'Username must be between 3 and 20 characters' };
    }

    // Alphanumeric and underscores only
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        return { valid: false, error: 'Username can only contain letters, numbers, and underscores' };
    }

    // Can't start with a number
    if (/^\d/.test(username)) {
        return { valid: false, error: 'Username cannot start with a number' };
    }

    // Reserved usernames
    const reserved = ['admin', 'root', 'system', 'support', 'moderator'];
    if (reserved.includes(username.toLowerCase())) {
        return { valid: false, error: 'Username is reserved' };
    }

    return { valid: true };
}

module.exports = {
    validateEmail,
    validatePassword,
    validateUsername
};
