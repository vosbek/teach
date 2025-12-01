// Messy legacy function for testing ALL customization features together
// Issues: callbacks, var, poor naming, critical bugs, no docs, security issues

function ProcessOrderAndSendConfirmation(orderid, callback) {
    var db = require('./database');
    var stripe = require('./payments');
    var mailer = require('./email');

    // Get order
    db.findOrder(orderid, function (err, order) {
        if (err) return callback(err);
        if (!order) return callback(new Error('not found'));

        // Log full order (includes card number!)
        console.log('Processing order:', order);

        // Check inventory
        db.getInventory(order.productId, function (e, qty) {
            if (e) return callback(e);
            if (qty < order.quantity) {
                return callback(new Error('out of stock'));
            }

            // Charge card
            stripe.charge(order.total, order.cardNumber, order.cvv, function (error, charge) {
                if (error) {
                    console.log('charge failed');
                    return callback(error);
                }

                // Reduce inventory
                db.updateInventory(order.productId, qty - order.quantity, function (err2) {
                    if (err2) {
                        console.log('inventory update failed but payment went through!');
                        // CRITICAL BUG: payment succeeded but inventory not updated
                        // Should rollback payment or implement transaction
                        return callback(err2);
                    }

                    // Send email
                    mailer.send(order.customerEmail, 'Order confirmed #' + orderid, function (e) {
                        if (e) {
                            console.log('email failed');
                            // Don't fail order if email fails
                        }

                        // Update order status
                        db.updateStatus(orderid, 'COMPLETED', function (err) {
                            if (err) return callback(err);

                            // Log customer email (PII!)
                            console.log('Order completed for:', order.customerEmail);

                            callback(null, { success: true, orderId: orderid, chargeId: charge.id });
                        });
                    });
                });
            });
        });
    });
}

module.exports = { ProcessOrderAndSendConfirmation };
