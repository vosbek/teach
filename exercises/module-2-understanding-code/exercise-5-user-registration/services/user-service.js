/**
 * User Service
 * Business logic for user operations
 */

const UserModel = require('../models/user-model');
const EmailService = require('../utils/email-service');
const bcrypt = require('bcrypt'); // Password hashing library

const SALT_ROUNDS = 10; // bcrypt salt rounds

async function createUser(userData) {
    const { username, email, password } = userData;

    // Check if user already exists
    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) {
        const error = new Error('User already exists');
        error.code = 'DUPLICATE_USER';
        throw error;
    }

    // Check if username is taken
    const existingUsername = await UserModel.findByUsername(username);
    if (existingUsername) {
        const error = new Error('Username already taken');
        error.code = 'DUPLICATE_USER';
        throw error;
    }

    // Hash password before storing
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Create user in database
    const user = await UserModel.create({
        username,
        email,
        password: hashedPassword,
        createdAt: new Date().toISOString(),
        lastLogin: null,
        emailVerified: false
    });

    // Send welcome email (async, don't wait for it)
    EmailService.sendWelcomeEmail(email, username).catch(err => {
        console.error('Failed to send welcome email:', err);
        // Don't throw - email failure shouldn't block registration
    });

    // Log analytics event
    logUserRegistration(user.id, email);

    return user;
}

async function getUserById(userId) {
    return await UserModel.findById(userId);
}

async function updateUser(userId, updates) {
    // Don't allow password updates through this function
    if (updates.password) {
        delete updates.password;
    }

    return await UserModel.update(userId, updates);
}

// Analytics logging (fire and forget)
function logUserRegistration(userId, email) {
    // In real app, this would send to analytics service
    console.log(`[ANALYTICS] New user registered: ${userId} (${email})`);
}

module.exports = {
    createUser,
    getUserById,
    updateUser
};
