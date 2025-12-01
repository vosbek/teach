/**
 * Legacy Payment Processing System
 * WARNING: Last updated 5 years ago, minimal documentation
 * Author: Unknown (original dev left company)
 */

// ============================================
// Function 1: START HERE
// ============================================
function processPayment(orderId, amount, cardNumber, cvv, expiry) {
  // Validate amount
  if (amount <= 0 || amount > 999999) {
    return { success: false, error: 'INVALID_AMOUNT' };
  }

  // Check card number length
  if (cardNumber.length < 13 || cardNumber.length > 19) {
    return { success: false, error: 'INVALID_CARD' };
  }

  // Verify CVV
  if (cvv.length !== 3 && cvv.length !== 4) {
    return { success: false, error: 'INVALID_CVV' };
  }

  // Parse expiry (format: MM/YY)
  const parts = expiry.split('/');
  if (parts.length !== 2) {
    return { success: false, error: 'INVALID_EXPIRY' };
  }

  const month = parseInt(parts[0]);
  const year = parseInt('20' + parts[1]);
  const now = new Date();
  const expiryDate = new Date(year, month - 1);

  if (expiryDate < now) {
    return { success: false, error: 'CARD_EXPIRED' };
  }

  // Calculate processing fee (2.9% + $0.30)
  const fee = amount * 0.029 + 0.30;
  const total = amount + fee;

  // Attempt to charge card (simulated)
  const transactionId = 'TXN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  
  // Log transaction (WARNING: Logs sensitive data!)
  console.log(`Processing payment: OrderID=${orderId}, Card=${cardNumber}, Amount=$${amount}, Fee=$${fee}`);

  // Store in database (hardcoded connection string)
  const dbResult = saveToDatabase({
    transactionId,
    orderId,
    cardNumber: cardNumber.slice(-4), // Store last 4 digits only
    amount,
    fee,
    status: 'COMPLETED',
    timestamp: new Date().toISOString()
  });

  if (!dbResult.success) {
    return { success: false, error: 'DATABASE_ERROR' };
  }

  return {
    success: true,
    transactionId,
    amount,
    fee,
    total
  };
}

// ============================================
// Function 2: REVIEW THIS NEXT
// ============================================
function refundPayment(transactionId, reason, callback) {
  // Look up original transaction
  retrieveTransaction(transactionId, function(err, transaction) {
    if (err) {
      return callback(err, null);
    }

    if (!transaction) {
      return callback(new Error('TRANSACTION_NOT_FOUND'), null);
    }

    if (transaction.status === 'REFUNDED') {
      return callback(new Error('ALREADY_REFUNDED'), null);
    }

    // Calculate refund amount (original amount + fee)
    const refundAmount = transaction.amount + transaction.fee;

    // Process refund with payment gateway
    processGatewayRefund(transaction.cardNumber, refundAmount, function(err, gatewayResponse) {
      if (err) {
        // Log error but don't save to database
        console.error('Gateway refund failed:', err);
        return callback(err, null);
      }

      // Update transaction status
      updateTransactionStatus(transactionId, 'REFUNDED', function(err) {
        if (err) {
          // Refund succeeded but database update failed - DATA INCONSISTENCY!
          console.error('Critical: Refund processed but DB update failed for ' + transactionId);
          return callback(err, null);
        }

        // Send refund notification email
        sendEmail(transaction.customerEmail, 'Refund Processed', 
          'Your refund of $' + refundAmount + ' has been processed. Reason: ' + reason);

        callback(null, {
          success: true,
          refundAmount,
          transactionId,
          gatewayRefId: gatewayResponse.refundId
        });
      });
    });
  });
}

// ============================================
// Function 3: FINAL ONE TO ANALYZE
// ============================================
function generatePaymentReport(startDate, endDate) {
  const payments = [];
  let totalRevenue = 0;
  let totalFees = 0;
  let successCount = 0;
  let failureCount = 0;

  // Query database for all transactions in date range
  const transactions = queryDatabase(
    'SELECT * FROM transactions WHERE timestamp >= "' + startDate + '" AND timestamp <= "' + endDate + '"'
  );

  // Process each transaction
  for (let i = 0; i < transactions.length; i++) {
    const txn = transactions[i];
    
    payments.push({
      id: txn.transactionId,
      date: txn.timestamp,
      amount: txn.amount,
      fee: txn.fee,
      status: txn.status
    });

    if (txn.status === 'COMPLETED') {
      totalRevenue += txn.amount;
      totalFees += txn.fee;
      successCount++;
    } else {
      failureCount++;
    }
  }

  // Calculate metrics
  const successRate = (successCount / (successCount + failureCount)) * 100;
  const avgTransactionValue = totalRevenue / successCount;

  const report = {
    period: { start: startDate, end: endDate },
    summary: {
      totalTransactions: successCount + failureCount,
      successCount,
      failureCount,
      successRate: successRate.toFixed(2) + '%',
      totalRevenue: '$' + totalRevenue.toFixed(2),
      totalFees: '$' + totalFees.toFixed(2),
      avgTransactionValue: '$' + avgTransactionValue.toFixed(2)
    },
    payments
  };

  // Generate CSV export
  let csv = 'Transaction ID,Date,Amount,Fee,Status\n';
  for (let i = 0; i < payments.length; i++) {
    const p = payments[i];
    csv += p.id + ',' + p.date + ',' + p.amount + ',' + p.fee + ',' + p.status + '\n';
  }

  report.csvExport = csv;

  return report;
}

// ============================================
// Helper functions (don't analyze these)
// ============================================
function saveToDatabase(data) {
  // Simulated database save
  return { success: true };
}

function retrieveTransaction(id, callback) {
  // Simulated async database lookup
  setTimeout(() => {
    callback(null, {
      transactionId: id,
      cardNumber: '****1234',
      amount: 99.99,
      fee: 3.20,
      status: 'COMPLETED',
      customerEmail: 'customer@example.com'
    });
  }, 100);
}

function processGatewayRefund(cardNumber, amount, callback) {
  // Simulated payment gateway call
  setTimeout(() => {
    callback(null, { refundId: 'REF_' + Date.now() });
  }, 200);
}

function updateTransactionStatus(id, status, callback) {
  // Simulated database update
  setTimeout(() => {
    callback(null);
  }, 50);
}

function sendEmail(to, subject, body) {
  // Simulated email sending
  console.log(`Email sent to ${to}: ${subject}`);
}

function queryDatabase(sql) {
  // Simulated database query - returns mock data
  return [
    { transactionId: 'TXN_001', timestamp: '2025-01-01T10:00:00Z', amount: 50.00, fee: 1.75, status: 'COMPLETED' },
    { transactionId: 'TXN_002', timestamp: '2025-01-02T14:30:00Z', amount: 125.50, fee: 3.94, status: 'COMPLETED' },
    { transactionId: 'TXN_003', timestamp: '2025-01-03T09:15:00Z', amount: 75.00, fee: 2.48, status: 'FAILED' }
  ];
}
