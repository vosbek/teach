/**
 * Legacy Authentication Module
 * WARNING: Written in 2015, uses callback pattern throughout
 * TODO: Modernize to async/await
 */

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'legacy-secret-key-2015'; // TODO: Move to environment variable

// Simulated database
const database = {
    users: [
        { id: 1, username: 'admin', password: '$2b$10$K8Q6zVqZ5ZqWXqQ6zVqZ6.K8Q6zVqZ5ZqWXqQ6zVqZ6K8Q6zVqZ6' } // hashed "admin123"
    ]
};

// ============================================
// Function 1: User Login (Nested Callbacks)
// ============================================
function loginUser(username, password, callback) {
    // Find user by username
    findUserByUsername(username, function (err, user) {
        if (err) {
            return callback(err, null);
        }

        if (!user) {
            return callback(new Error('USER_NOT_FOUND'), null);
        }

        // Compare password
        bcrypt.compare(password, user.password, function (err, isMatch) {
            if (err) {
                return callback(err, null);
            }

            if (!isMatch) {
                return callback(new Error('INVALID_PASSWORD'), null);
            }

            // Generate JWT token
            generateToken(user.id, user.username, function (err, token) {
                if (err) {
                    return callback(err, null);
                }

                // Log login event
                logLoginEvent(user.id, function (err) {
                    if (err) {
                        console.error('Failed to log login event:', err);
                        // Don't fail login if logging fails
                    }

                    // Update last login timestamp
                    updateLastLogin(user.id, function (err) {
                        if (err) {
                            console.error('Failed to update last login:', err);
                            // Don't fail login if update fails
                        }

                        callback(null, {
                            success: true,
                            token: token,
                            user: {
                                id: user.id,
                                username: user.username
                            }
                        });
                    });
                });
            });
        });
    });
}

// ============================================
// Function 2: Token Verification (Nested Callbacks)
// ============================================
function verifyToken(token, callback) {
    jwt.verify(token, SECRET_KEY, function (err, decoded) {
        if (err) {
            if (err.name === 'TokenExpiredError') {
                return callback(new Error('TOKEN_EXPIRED'), null);
            }
            return callback(new Error('INVALID_TOKEN'), null);
        }

        // Check if user still exists
        findUserById(decoded.userId, function (err, user) {
            if (err) {
                return callback(err, null);
            }

            if (!user) {
                return callback(new Error('USER_NOT_FOUND'), null);
            }

            // Check if user is active
            checkUserStatus(user.id, function (err, isActive) {
                if (err) {
                    return callback(err, null);
                }

                if (!isActive) {
                    return callback(new Error('USER_INACTIVE'), null);
                }

                callback(null, {
                    valid: true,
                    user: {
                        id: user.id,
                        username: user.username
                    }
                });
            });
        });
    });
}

// ============================================
// Function 3: Password Reset (Triple-Nested Callbacks)
// ============================================
function resetPassword(username, newPassword, callback) {
    // Find user
    findUserByUsername(username, function (err, user) {
        if (err) {
            return callback(err);
        }

        if (!user) {
            return callback(new Error('USER_NOT_FOUND'));
        }

        // Hash new password
        bcrypt.hash(newPassword, 10, function (err, hashedPassword) {
            if (err) {
                return callback(err);
            }

            // Update password in database
            updateUserPassword(user.id, hashedPassword, function (err) {
                if (err) {
                    return callback(err);
                }

                // Invalidate all existing tokens for this user
                invalidateUserTokens(user.id, function (err) {
                    if (err) {
                        console.error('Failed to invalidate tokens:', err);
                        // Continue anyway
                    }

                    // Send password reset confirmation email
                    sendPasswordResetEmail(user.username, function (err) {
                        if (err) {
                            console.error('Failed to send email:', err);
                            // Don't fail reset if email fails
                        }

                        callback(null, { success: true });
                    });
                });
            });
        });
    });
}

// ============================================
// Helper Functions (Also use callbacks)
// ============================================
function findUserByUsername(username, callback) {
    setTimeout(() => {
        const user = database.users.find(u => u.username === username);
        callback(null, user || null);
    }, 50);
}

function findUserById(id, callback) {
    setTimeout(() => {
        const user = database.users.find(u => u.id === id);
        callback(null, user || null);
    }, 50);
}

function generateToken(userId, username, callback) {
    const payload = { userId, username };
    jwt.sign(payload, SECRET_KEY, { expiresIn: '24h' }, function (err, token) {
        if (err) {
            return callback(err, null);
        }
        callback(null, token);
    });
}

function logLoginEvent(userId, callback) {
    setTimeout(() => {
        console.log(`[AUDIT] User ${userId} logged in at ${new Date().toISOString()}`);
        callback(null);
    }, 10);
}

function updateLastLogin(userId, callback) {
    setTimeout(() => {
        console.log(`[DB] Updated last login for user ${userId}`);
        callback(null);
    }, 20);
}

function checkUserStatus(userId, callback) {
    setTimeout(() => {
        // Simulated check - all users active
        callback(null, true);
    }, 30);
}

function updateUserPassword(userId, hashedPassword, callback) {
    setTimeout(() => {
        console.log(`[DB] Password updated for user ${userId}`);
        callback(null);
    }, 50);
}

function invalidateUserTokens(userId, callback) {
    setTimeout(() => {
        console.log(`[AUTH] Invalidated all tokens for user ${userId}`);
        callback(null);
    }, 30);
}

function sendPasswordResetEmail(username, callback) {
    setTimeout(() => {
        console.log(`[EMAIL] Password reset confirmation sent to ${username}`);
        callback(null);
    }, 100);
}

module.exports = {
    loginUser,
    verifyToken,
    resetPassword
};
