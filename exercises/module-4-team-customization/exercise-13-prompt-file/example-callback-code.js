/**
 * Example callback-based code for testing your prompt file
 * Use these functions to test /migrate-callback
 */

const database = require('./fake-db');
const emailService = require('./fake-email');

// ============================================
// Function 1: Database Query with Callback
// ============================================
function fetchUserOrders(userId, callback) {
    database.query(
        'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
        [userId],
        function (error, orders) {
            if (error) {
                return callback(error, null);
            }

            // Fetch order items for each order
            let completed = 0;
            const results = [];

            orders.forEach(function (order) {
                database.query(
                    'SELECT * FROM order_items WHERE order_id = ?',
                    [order.id],
                    function (err, items) {
                        if (err) {
                            return callback(err, null);
                        }

                        results.push({ ...order, items });
                        completed++;

                        if (completed === orders.length) {
                            callback(null, results);
                        }
                    }
                );
            });

            if (orders.length === 0) {
                callback(null, []);
            }
        }
    );
}

// ============================================
// Function 2: API Call with Nested Callbacks
// ============================================
function processOrder(orderId, callback) {
    // Get order details
    database.findById('orders', orderId, function (err, order) {
        if (err) {
            return callback(err);
        }

        if (!order) {
            return callback(new Error('ORDER_NOT_FOUND'));
        }

        // Validate inventory
        checkInventory(order.items, function (err, available) {
            if (err) {
                return callback(err);
            }

            if (!available) {
                return callback(new Error('INSUFFICIENT_INVENTORY'));
            }

            // Process payment
            processPayment(order.total, order.paymentMethod, function (err, payment) {
                if (err) {
                    return callback(err);
                }

                // Send confirmation email
                emailService.send(order.customerEmail, 'Order Confirmed', function (err) {
                    if (err) {
                        console.error('Failed to send email:', err);
                        // Don't fail order if email fails
                    }

                    callback(null, { orderId, status: 'completed', paymentId: payment.id });
                });
            });
        });
    });
}

// ============================================
// Function 3: File Operations with Callbacks
// ============================================
function generateReport(reportId, callback) {
    const fs = require('fs');
    const path = require('path');

    // Fetch report data
    database.getReportData(reportId, function (error, data) {
        if (error) {
            return callback(error);
        }

        // Generate CSV
        const csvContent = convertToCSV(data);
        const filename = `report-${reportId}-${Date.now()}.csv`;
        const filepath = path.join(__dirname, 'reports', filename);

        // Write file
        fs.writeFile(filepath, csvContent, function (err) {
            if (err) {
                return callback(err);
            }

            // Upload to cloud storage
            uploadToS3(filepath, function (err, url) {
                if (err) {
                    return callback(err);
                }

                // Delete local file
                fs.unlink(filepath, function (err) {
                    if (err) {
                        console.error('Failed to delete temp file:', err);
                    }

                    callback(null, { reportId, url, filename });
                });
            });
        });
    });
}

// Stub helper functions
function checkInventory(items, callback) {
    setTimeout(() => callback(null, true), 100);
}

function processPayment(amount, method, callback) {
    setTimeout(() => callback(null, { id: 'PAY_' + Date.now(), amount }), 150);
}

function convertToCSV(data) {
    return 'mock,csv,data\n1,2,3';
}

function uploadToS3(filepath, callback) {
    setTimeout(() => callback(null, 'https://s3.example.com/file'), 200);
}

module.exports = {
    fetchUserOrders,
    processOrder,
    generateReport
};
