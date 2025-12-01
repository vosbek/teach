/**
 * Real-Time Stock Manager
 * Prevents overselling through optimistic locking
 */

// Simulated database
const inventory = {
    items: [
        { productId: 'P001', sku: 'SHIRT-RED-M', quantity: 100, reserved: 0, version: 1 },
        { productId: 'P002', sku: 'PANTS-BLUE-32', quantity: 50, reserved: 5, version: 1 },
        { productId: 'P003', sku: 'SHOES-BLACK-10', quantity: 25, reserved: 2, version: 1 }
    ]
};

/**
 * Reserve stock for an order (optimistic locking)
 */
async function reserveStock(productId, quantity) {
    const item = inventory.items.find(i => i.productId === productId);

    if (!item) {
        throw new Error('PRODUCT_NOT_FOUND');
    }

    const available = item.quantity - item.reserved;

    if (available < quantity) {
        throw new Error(`INSUFFICIENT_STOCK: Only ${available} available`);
    }

    // Optimistic locking - increment version
    const oldVersion = item.version;
    item.reserved += quantity;
    item.version += 1;

    // Simulate database update with version check
    // In real DB: UPDATE inventory SET reserved = reserved + ?, version = version + 1 WHERE id = ? AND version = ?
    console.log(`[INVENTORY] Reserved ${quantity} units of ${productId} (version ${oldVersion} → ${item.version})`);

    return {
        productId,
        reservedQuantity: quantity,
        availableAfterReservation: item.quantity - item.reserved
    };
}

/**
 * Commit reserved stock (after successful payment)
 */
async function commitReservation(productId, quantity) {
    const item = inventory.items.find(i => i.productId === productId);

    if (!item) {
        throw new Error('PRODUCT_NOT_FOUND');
    }

    item.quantity -= quantity;
    item.reserved -= quantity;
    item.version += 1;

    console.log(`[INVENTORY] Committed ${quantity} units of ${productId}. New quantity: ${item.quantity}`);

    // Auto-reorder if low stock
    if (item.quantity < 10) {
        console.log(`[INVENTORY] LOW STOCK ALERT: ${productId} has only ${item.quantity} units`);
        // Trigger reorder process
    }

    return { productId, newQuantity: item.quantity };
}

/**
 * Release reserved stock (if order cancelled/failed)
 */
async function releaseReservation(productId, quantity) {
    const item = inventory.items.find(i => i.productId === productId);

    if (!item) {
        throw new Error('PRODUCT_NOT_FOUND');
    }

    item.reserved -= quantity;
    item.version += 1;

    console.log(`[INVENTORY] Released ${quantity} reserved units of ${productId}`);

    return { productId, availableNow: item.quantity - item.reserved };
}

/**
 * Get current stock levels
 */
async function getStockLevel(productId) {
    const item = inventory.items.find(i => i.productId === productId);

    if (!item) {
        throw new Error('PRODUCT_NOT_FOUND');
    }

    return {
        productId,
        totalQuantity: item.quantity,
        reserved: item.reserved,
        available: item.quantity - item.reserved
    };
}

module.exports = {
    reserveStock,
    commitReservation,
    releaseReservation,
    getStockLevel
};
