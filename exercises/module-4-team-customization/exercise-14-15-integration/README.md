# Exercise 10 & 11 - Quick Integration Exercises

These two exercises are rapid hands-on practice showing integration of all customization features.

---

## Exercise 10: Customization Library (2 min)

### Instructions

1. **Browse** the GitHub Copilot Customization Library:
   - Open: https://docs.github.com/en/copilot/tutorials/customization-library
   - OR in VS Code: Command Palette → "Copilot: Browse Customization Library"

2. **Install ONE pre-built agent** (choose one):
   - Security Reviewer
   - Test Generator
   - Code Documenter
   - Performance Analyzer
   - Accessibility Checker

3. **Test the library agent**:
   - Switch to it in chat dropdown
   - Use it on the `messy-function.js` provided
   - Compare to your custom agent from Exercise 7

### Success Criteria
✅ Browsed Customization Library  
✅ Installed one pre-built agent  
✅ Agent appears in dropdown  
✅ Tested on provided code

### Reflection
- How does library agent compare to yours?
- When would you use library vs custom?
- What other library agents could help your team?

---

## Exercise 11: Refactor with Everything Integrated (1 min)

### Instructions

This exercise tests if ALL your customization works together:

1. **Open** `messy-function.js` (provided - 80-line mess)

2. **Ensure active**:
   - ✅ Your instruction file from Exercise 6
   - ✅ Your custom agent from Exercise 7 selected in dropdown
   - ✅ Your prompt file from Exercise 9 ready

3. **Execute integrated workflow**:
   - Ask custom agent: "Review this function"
   - Note the issues
   - Select the function
   - Type: `/migrate-callback` (your prompt from Ex 9)
   - Verify output follows instruction file standards

4. **Verify all three work together**:
   - Agent review references YOUR standards (instruction file)
   - Prompt executes consistently
   - Output matches team conventions

### Success Criteria
✅ Custom agent reviews with project-specific feedback  
✅ Prompt file executes successfully  
✅ Output follows instruction file standards  
✅ All three systems working in harmony

### What This Demonstrates
You've built a **complete customization stack**:
- **Instruction files**: Passive, always-on standards
- **Custom agents**: Active, specialized reviewers
- **Prompt files**: Reusable task automation

Together = Powerful team AI

---

## Starter Code: messy-function.js

```javascript
// Messy legacy function for testing integration
function ProcessOrderAndSendConfirmation(orderid, callback) {
  var db = require('./database');
  var stripe = require('./payments');
  var mailer = require('./email');
  
  // Get order
  db.findOrder(orderid, function(err, order) {
    if(err) return callback(err);
    if(!order) return callback(new Error('not found'));
    
    // Check inventory
    db.getInventory(order.productId, function(e, qty) {
      if(e) return callback(e);
      if(qty < order.quantity) {
        return callback(new Error('out of stock'));
      }
      
      // Charge card
      stripe.charge(order.total, order.cardNumber, function(error, charge) {
        if(error) {
          console.log('charge failed');
          return callback(error);
        }
        
        // Reduce inventory
        db.updateInventory(order.productId, qty - order.quantity, function(err2) {
          if(err2) {
            console.log('inventory update failed but payment went through!');
            // THIS IS A BUG - payment succeeded but inventory not updated
            return callback(err2);
          }
          
          // Send email
          mailer.send(order.customerEmail, 'Order confirmed #' + orderid, function(e) {
            if(e) {
              console.log('email failed');
              // Don't fail order if email fails
            }
            
            // Update order status
            db.updateStatus(orderid, 'COMPLETED', function(err) {
              if(err) return callback(err);
              
              callback(null, {success: true, orderId: orderid, chargeId: charge.id});
            });
          });
        });
      });
    });
  });
}
```

**Issues in this function** (your custom agent should find):
- Callback hell (5 levels deep!)
- var instead of const/let
- Inconsistent error handling
- Critical bug: payment succeeds but inventory update can fail
- Poor error messages ("not found", "out of stock")
- No input validation
- Logging sensitive data (card number implied)
- No retry logic for network calls
- No timeout handling
- Function name doesn't follow camelCase
- No JSDoc

**After /migrate-callback + instruction file** should become:
- async/await throughout
- camelCase name
- try/catch blocks
- JSDoc with full documentation
- Proper error handling
- Still needs manual fix for payment/inventory transaction!

---

## Solution Notes

These are integration exercises - less about perfect code, more about **seeing the systems work together**.

**Key Teaching Points**:
- Customization Library saves time (don't reinvent)
- Custom agents + instruction files + prompts = complete solution
- Each layer has a purpose: standards, review, automation
- Team benefits compound over time

**Timeline**: Total 3 minutes for both exercises
