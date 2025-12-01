/**
 * User Registration Route
 * Handles POST /api/register
 */

const { validateEmail, validatePassword, validateUsername } = require('../middleware/validators');
const UserService = require('../services/user-service');

async function registerUser(req, res) {
    try {
        const { username, email, password } = req.body;

        // Validate input
        const emailValid = validateEmail(email);
        if (!emailValid.valid) {
            return res.status(400).json({ error: emailValid.error });
        }

        const passwordValid = validatePassword(password);
        if (!passwordValid.valid) {
            return res.status(400).json({ error: passwordValid.error });
        }

        const usernameValid = validateUsername(username);
        if (!usernameValid.valid) {
            return res.status(400).json({ error: usernameValid.error });
        }

        // Create user
        const user = await UserService.createUser({
            username,
            email,
            password
        });

        // Return success (user object doesn't include password)
        res.status(201).json({
            success: true,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                createdAt: user.createdAt
            }
        });

    } catch (error) {
        // Log error
        console.error('Registration error:', error);

        // Return generic error (don't expose internals)
        if (error.code === 'DUPLICATE_USER') {
            return res.status(409).json({ error: 'User already exists' });
        }

        res.status(500).json({ error: 'Registration failed' });
    }
}

module.exports = { registerUser };
