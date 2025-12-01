/**
 * Task 1: Complex Refactoring (Use Claude 3.5 Sonnet)
 * 
 * This is a god class with multiple responsibilities.
 * Needs SOLID refactoring, dependency injection, separation of concerns.
 */

class UserManager {
    constructor() {
        this.users = [];
        this.db = require('./database');
        this.mailer = require('./email-service');
        this.stripe = require('stripe')(process.env.STRIPE_KEY);
        this.logger = console;
    }

    // Handles authentication, user creation, email, payment, logging
    async createUserWithSubscription(userData, paymentMethod) {
        // Validate
        if (!userData.email || !userData.password) {
            this.logger.error('Missing email or password');
            throw new Error('Invalid data');
        }

        // Check if exists
        const existing = this.users.find(u => u.email === userData.email);
        if (existing) {
            this.logger.warn('User already exists:', userData.email);
            throw new Error('User exists');
        }

        // Hash password
        const bcrypt = require('bcrypt');
        const hashedPassword = await bcrypt.hash(userData.password, 10);

        // Create user in DB
        const user = await this.db.insert('users', {
            email: userData.email,
            password: hashedPassword,
            createdAt: new Date()
        });

        this.users.push(user);
        this.logger.info('User created:', user.id);

        // Charge for subscription
        try {
            const charge = await this.stripe.charges.create({
                amount: 2999, // $29.99
                currency: 'usd',
                source: paymentMethod,
                description: 'Monthly subscription'
            });

            // Save payment
            await this.db.insert('payments', {
                userId: user.id,
                chargeId: charge.id,
                amount: 2999
            });

            this.logger.info('Payment processed:', charge.id);
        } catch (error) {
            this.logger.error('Payment failed:', error);
            // User created but payment failed - data inconsistency!
            throw error;
        }

        // Send welcome email
        try {
            await this.mailer.send({
                to: user.email,
                subject: 'Welcome!',
                body: 'Thanks for subscribing'
            });
            this.logger.info('Welcome email sent');
        } catch (error) {
            this.logger.error('Email failed:', error);
            // Don't fail if email fails
        }

        return user;
    }

    async updateUser(userId, updates) {
        const user = this.users.find(u => u.id === userId);
        if (!user) {
            this.logger.error('User not found:', userId);
            throw new Error('Not found');
        }

        await this.db.update('users', userId, updates);
        Object.assign(user, updates);
        this.logger.info('User updated:', userId);
        return user;
    }

    async deleteUser(userId) {
        const user = this.users.find(u => u.id === userId);
        if (!user) throw new Error('Not found');

        // Cancel subscription
        const payment = await this.db.findOne('payments', { userId });
        if (payment) {
            await this.stripe.refunds.create({ charge: payment.chargeId });
            this.logger.info('Subscription cancelled');
        }

        // Delete from DB
        await this.db.delete('users', userId);
        this.users = this.users.filter(u => u.id !== userId);
        this.logger.info('User deleted:', userId);
    }
}

module.exports = UserManager;

// PROBLEMS:
// - God class: does auth, DB, payment, email, logging
// - Violates Single Responsibility Principle
// - Hard-coded dependencies (can't unit test)
// - No dependency injection
// - Mixed sync/async operations
// - Data inconsistency risk (user created, payment fails)
// - Error handling inconsistent
// - No interfaces/abstractions

// TASK: Use Claude to refactor following SOLID principles
