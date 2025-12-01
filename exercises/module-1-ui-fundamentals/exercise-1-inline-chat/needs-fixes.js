/**
 * Legacy functions that need improvements
 * Use inline chat (Ctrl+I / Cmd+I) to fix each one
 */

// ============================================
// Function 1: calculateTax
// Issues: No input validation, no docs
// Task: Add JSDoc and input validation
// ============================================
function calculateTax(amount, rate) {
    return amount * rate;
}

// ============================================
// Function 2: processRefund
// Issues: No error handling
// Task: Add try/catch error handling
// ============================================
function processRefund(orderId, amount) {
    const order = database.findOrder(orderId);
    const payment = stripe.refund(order.paymentId, amount);
    database.updateOrderStatus(orderId, 'REFUNDED');
    email.sendRefundConfirmation(order.customerEmail, amount);
    return { success: true, refundId: payment.id };
}

// ============================================
// Function 3: formatAddress
// Issues: Crashes on null/undefined inputs
// Task: Handle null/undefined gracefully
// ============================================
function formatAddress(address) {
    return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}

// Fake dependencies (don't edit these)
const database = {
    findOrder: (id) => ({ id, paymentId: 'pay_123', customerEmail: 'user@example.com' }),
    updateOrderStatus: (id, status) => console.log(`Order ${id} → ${status}`)
};

const stripe = {
    refund: (paymentId, amount) => ({ id: 'ref_' + Date.now(), amount })
};

const email = {
    sendRefundConfirmation: (to, amount) => console.log(`Email sent to ${to}: Refund $${amount}`)
};

module.exports = { calculateTax, processRefund, formatAddress };
