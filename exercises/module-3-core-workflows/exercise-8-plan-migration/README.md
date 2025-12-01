# Exercise 5: Plan Mode for Strategy

**Time**: 7 minutes  
**Difficulty**: Intermediate  
**Goal**: Use Plan mode to create a migration strategy BEFORE coding

## Scenario

Your company uses a 10-year-old SOAP API for order management. Management has decided to modernize to REST. Before writing ANY code, you need a solid migration plan. Use Plan mode to think through the strategy.

## Background: Current SOAP API

The legacy system has 10 SOAP endpoints:
- `createOrder(orderData)` - Creates new order
- `getOrder(orderId)` - Retrieves order details
- `updateOrderStatus(orderId, status)` - Updates order status
- `cancelOrder(orderId)` - Cancels an order
- `listOrders(customerId, pagination)` - Lists customer orders
- `getOrderHistory(orderId)` - Gets order history/audit log
- `addOrderItem(orderId, item)` - Adds item to existing order
- `removeOrderItem(orderId, itemId)` - Removes item
- `calculateOrderTotal(orderId)` - Recalculates order total
- `submitOrderPayment(orderId, paymentInfo)` - Processes payment

All use XML, WSDL definitions, and have 100+ existing clients.

## Instructions

### Part 1: Start the Planning (2 min)

1. **Switch to Plan mode** in Copilot Chat

2. **Give Plan the objective**:
   ```
   Plan: Migrate our SOAP order management API to REST. We have 10 SOAP endpoints (listed above) and 100+ existing clients. Need a migration strategy that minimizes risk and allows gradual transition.
 ```

3. **Answer Plan's clarifying questions**:
   - Plan will ask about timeline, backward compatibility, versioning, etc.
   - Answer thoughtfully (imagine this is a real project!)

### Part 2: Review Generated Plan (2 min)

1. **Read the plan carefully**:
   - What phases does it suggest?
   - What's the testing strategy?
   - How does it handle backward compatibility?
   - What are the identified risks?

2. **Take notes on**:
   - Total number of phases
   - Estimated timeline
   - Key dependencies
   - Risk mitigation strategies

### Part 3: Iterate on the Plan (2 min)

1. **Ask Plan to add more detail**:
   ```
   Add a detailed rollback procedure in case REST adoption is slower than expected
   ```

2. **Or request specific changes**:
   ```
   Include a strategy for monitoring and metrics during migration
   ```

3. **Review the updated plan**: Does it address your concerns?

### Part 4: Final Assessment (1 min)

Answer in your notes:
1. **Would you trust this plan enough to start implementation?**
2. **What's the biggest risk identified?**
3. **What's still missing from the plan?**
4. **How does this compare to "just start coding"?**

## Success Criteria

✅ You used Plan mode (not Ask or Agent)  
✅ You answered Plan's clarifying questions  
✅ You reviewed the initial plan  
✅ You iterated (asked for additions/changes)  
✅ You identified at least 3 implementation risks

## What to Look For in the Plan

A good plan should include:
- **Phases**: Step-by-step migration approach
- **Backward Compatibility**: How SOAP clients keep working
- **Testing**: How to validate each phase
- **Rollback**: What if something goes wrong
- **Timeline**: Realistic estimates
- **Dependencies**: What needs to happen first
- **Risks**: What could go wrong
- **Metrics**: How to measure success

## Reflection Questions

1. How long would this migration take without a plan?
2. What would happen if you just started converting to REST immediately?
3. When else would you use Plan mode?
4. How is Plan mode different from asking a senior developer?

---

**Real-World Tip**: ALWAYS use Plan mode for risky migrations. 30 minutes of planning saves weeks of rework!
