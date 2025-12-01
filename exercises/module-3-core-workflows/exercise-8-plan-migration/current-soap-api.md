# Current SOAP API Specification

## Order Management Service (SOAP/WSDL)

**Endpoint**: `https://api.legacy.com/orders?wsdl`  
**Protocol**: SOAP 1.1/1.2  
**Authentication**: WS-Security with username token  
**Data Format**: XML

### Operations

#### 1. createOrder
**Input**: OrderData (XML)
```xml
<orderData>
  <customerId>123</customerId>
  <items>
    <item>
      <productId>P001</productId>
      <quantity>2</quantity>
      <price>29.99</price>
    </item>
  </items>
  <shippingAddress>...</shippingAddress>
  <billingAddress>...</billingAddress>
</orderData>
```
**Output**: OrderID + timestamp

#### 2. getOrder
**Input**: orderId (string)
**Output**: Complete order object with items, customer, addresses, status

#### 3. updateOrderStatus
**Input**: orderId, status enum (PENDING | CONFIRMED | SHIPPED | DELIVERED | CANCELLED)
**Output**: Success boolean + updated order

#### 4. cancelOrder
**Input**: orderId, reason (optional)
**Output**: Success boolean + cancellation info

#### 5. listOrders
**Input**: customerId, page (int), pageSize (int)
**Output**: Array of order summaries + total count

#### 6. getOrderHistory
**Input**: orderId
**Output**: Array of status changes with timestamps and users

#### 7. addOrderItem
**Input**: orderId, itemData
**Output**: Updated order with new item

#### 8. removeOrderItem
**Input**: orderId, itemId
**Output**: Updated order without item

#### 9. calculateOrderTotal
**Input**: orderId
**Output**: Subtotal, tax, shipping, total

#### 10. submitOrderPayment
**Input**: orderId, paymentInfo (cardNumber, CVV, expiry)
**Output**: Payment confirmation + transaction ID

### Current Clients

- **Web Application**: 40% of traffic
- **Mobile Apps** (iOS/Android): 35% of traffic
- **Partner Integrations**: 20% of traffic (5 partners)
- **Internal Admin Tools**: 5% of traffic

### Known Issues

- WSDL parsing is complex for new clients
- XML payloads are large (slow on mobile)
- No built-in versioning
- Difficult to extend with new fields
- Poor error messages (SOAP faults are cryptic)

### Requirements for Migration

- Zero downtime during migration
- Both SOAP and REST must coexist for 6+ months
- Existing clients can't break
- New features should be REST-only
- Must maintain audit logs through migration
