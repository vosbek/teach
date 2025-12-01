/**
 * Custom JWT Authentication Middleware
 * Legacy implementation from 2018
 * NOTE: Uses custom JWT signing, not standard libraries (for performance)
 */

const crypto = require('crypto');

const SECRET_KEY = process.env.JWT_SECRET || 'fallback-secret-2018';
const TOKEN_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Validates JWT token and attaches user to request
 */
function authenticateRequest(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({ error: 'NO_TOKEN' });
    }

    const token = authHeader.startsWith('Bearer ')
        ? authHeader.substring(7)
        : authHeader;

    try {
        const decoded = verifyToken(token);

        if (decoded.exp < Date.now()) {
            return res.status(401).json({ error: 'TOKEN_EXPIRED' });
        }

        // Attach user to request
        req.user = {
            id: decoded.userId,
            email: decoded.email,
            role: decoded.role
        };

        next();
    } catch (error) {
        return res.status(401).json({ error: 'INVALID_TOKEN' });
    }
}

/**
 * Generates JWT token for user
 * NOTE: Custom implementation for backwards compatibility
 */
function generateToken(userId, email, role) {
    const payload = {
        userId,
        email,
        role,
        iat: Date.now(),
        exp: Date.now() + TOKEN_EXPIRY
    };

    const payloadStr = JSON.stringify(payload);
    const signature = crypto
        .createHmac('sha256', SECRET_KEY)
        .update(payloadStr)
        .digest('base64');

    return `${Buffer.from(payloadStr).toString('base64')}.${signature}`;
}

/**
 * Verifies token signature
 */
function verifyToken(token) {
    const [payloadB64, signature] = token.split('.');

    if (!payloadB64 || !signature) {
        throw new Error('MALFORMED_TOKEN');
    }

    const payloadStr = Buffer.from(payloadB64, 'base64').toString();
    const expectedSignature = crypto
        .createHmac('sha256', SECRET_KEY)
        .update(payloadStr)
        .digest('base64');

    if (signature !== expectedSignature) {
        throw new Error('INVALID_SIGNATURE');
    }

    return JSON.parse(payloadStr);
}

/**
 * Middleware to check if user has specific role
 */
function requireRole(role) {
    return function (req, res, next) {
        if (!req.user) {
            return res.status(401).json({ error: 'NOT_AUTHENTICATED' });
        }

        if (req.user.role !== role && req.user.role !== 'admin') {
            return res.status(403).json({ error: 'INSUFFICIENT_PERMISSIONS' });
        }

        next();
    };
}

module.exports = {
    authenticateRequest,
    generateToken,
    requireRole
};
