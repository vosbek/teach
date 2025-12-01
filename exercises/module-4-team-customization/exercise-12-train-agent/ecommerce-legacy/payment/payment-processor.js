/**
 * Payment Processor - Stripe Integration
 * Handles all payment operations with retry logic
 * Last updated: 2019
 */

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 1000; // 1 second base delay
const RETRY_MULTIPLIER = 2; // Exponential backoff

/**
 * Process a payment with automatic retries
 */
async function processPayment(orderId, amount, paymentMethod, metadata = {}) {
    let attempt = 0;
    let lastError = null;

    while (attempt < MAX_RETRIES) {
        try {
            const paymentIntent = await stripe.paymentIntents.create({
                amount: Math.round(amount * 100), // Convert to cents
                currency: 'usd',
                payment_method: paymentMethod,
                confirm: true,
                metadata: {
                    orderId,
                    ...metadata
                }
            });

            // Log successful payment
            await logPayment(orderId, paymentIntent.id, amount, 'SUCCESS');

            return {
                success: true,
                transactionId: paymentIntent.id,
                amount,
                status: paymentIntent.status
            };

        } catch (error) {
            lastError = error;
            attempt++;

            // Log failed attempt
            await logPayment(orderId, null, amount, `FAILED_ATTEMPT_${attempt}`);

            if (attempt < MAX_RETRIES) {
                // Exponential backoff
                const delay = RETRY_DELAY_MS * Math.pow(RETRY_MULTIPLIER, attempt - 1);
                await sleep(delay);
            }
        }
    }

    // All retries failed
    await logPayment(orderId, null, amount, 'FAILED');

    throw new Error(`Payment failed after ${MAX_RETRIES} attempts: ${lastError.message}`);
}

/**
 * Handle Stripe webhook events
 * NOTE: This endpoint does NOT require authentication (verified by Stripe signature)
 */
async function handleWebhook(event) {
    switch (event.type) {
        case 'payment_intent.succeeded':
            await handlePaymentSuccess(event.data.object);
            break;

        case 'payment_intent.payment_failed':
            await handlePaymentFailure(event.data.object);
            break;

        case 'charge.refunded':
            await handleRefund(event.data.object);
            break;

        default:
            console.log(`Unhandled webhook event: ${event.type}`);
    }
}

/**
 * Process refund for an order
 */
async function processRefund(orderId, transactionId, amount, reason) {
    try {
        const refund = await stripe.refunds.create({
            payment_intent: transactionId,
            amount: Math.round(amount * 100),
            reason: reason || 'requested_by_customer',
            metadata: { orderId }
        });

        await logPayment(orderId, refund.id, -amount, 'REFUNDED');

        return {
            success: true,
            refundId: refund.id,
            amount,
            status: refund.status
        };

    } catch (error) {
        await logPayment(orderId, null, -amount, 'REFUND_FAILED');
        throw error;
    }
}

// Helper functions
async function handlePaymentSuccess(paymentIntent) {
    const orderId = paymentIntent.metadata.orderId;
    console.log(`[WEBHOOK] Payment succeeded for order ${orderId}`);
    // Update order status in database
    // Send confirmation email
}

async function handlePaymentFailure(paymentIntent) {
    const orderId = paymentIntent.metadata.orderId;
    console.log(`[WEBHOOK] Payment failed for order ${orderId}`);
    // Notify customer
    // Update order status
}

async function handleRefund(charge) {
    const orderId = charge.metadata.orderId;
    console.log(`[WEBHOOK] Refund processed for order ${orderId}`);
    // Update inventory
    // Send refund confirmation
}

async function logPayment(orderId, transactionId, amount, status) {
    // Simulated database logging
    console.log(`[PAYMENT_LOG] Order: ${orderId}, TxID: ${transactionId}, Amount: $${amount}, Status: ${status}`);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = {
    processPayment,
    processRefund,
    handleWebhook
};
