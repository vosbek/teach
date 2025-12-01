/**
 * Task 2: Quick Documentation (Use GPT-4o for speed)
 * 
 * This function needs comprehensive API documentation.
 * Test GPT's speed at generating docs.
 */

function processPaymentWithRetry(orderId, amount, paymentMethod, options = {}) {
    const maxRetries = options.maxRetries || 3;
    const retryDelay = options.retryDelay || 1000;
    const timeout = options.timeout || 5000;

    let attempt = 0;
    let lastError;

    while (attempt < maxRetries) {
        try {
            const result = stripe.charges.create({
                amount: Math.round(amount * 100),
                currency: options.currency || 'usd',
                source: paymentMethod,
                metadata: { orderId }
            });

            logPayment(orderId, result.id, amount, 'SUCCESS');
            return { success: true, transactionId: result.id, amount };

        } catch (error) {
            lastError = error;
            attempt++;
            logPayment(orderId, null, amount, `RETRY_${attempt}`);

            if (attempt < maxRetries) {
                sleep(retryDelay * Math.pow(2, attempt - 1));
            }
        }
    }

    logPayment(orderId, null, amount, 'FAILED');
    throw new Error(`Payment failed after ${maxRetries} attempts: ${lastError.message}`);
}

// TASK: Use GPT-4o to generate comprehensive API documentation
// Should be fast! GPT excels at documentation generation.
