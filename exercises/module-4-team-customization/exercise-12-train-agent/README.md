# Exercise 8: Train Agent on Your Legacy Code

**Time**: 7 minutes  
**Difficulty**: Intermediate  
**Goal**: Use `@workspace` to train your custom agent to become an expert in THIS specific codebase

## Scenario

Your custom agent from Exercise 7 is smart about legacy code patterns in general. But it doesn't know YOUR codebase yet - the architecture, the specific conventions, the quirks. Time to teach it.

You're working with a legacy e-commerce system with unusual patterns. Train your agent so it can give project-specific advice.

## Files Provided

This exercise includes a legacy e-commerce codebase:
```
ecommerce-legacy/
├── auth/
│   └── auth-middleware.js      (Custom JWT implementation)
├── payment/
│   └── payment-processor.js    (Stripe wrapper with retries)
├── inventory/
│   └── stock-manager.js        (Real-time inventory tracking)
├── email/
│   └── notification-service.js (SendGrid integration)
└── database/
    └── schema.sql              (PostgreSQL schema)
```

## Instructions

### Part 1: Initial Agent Review (2 min)

1. **Switch to your custom agent** (from Exercise 7)
2. **Ask it to review** `payment/payment-processor.js` WITHOUT training
3. **Note the feedback**: Is it generic or specific to your project?

### Part 2: Train on Architecture (3 min)

1. **Teach about authentication**:
   ```
   @workspace Analyze our authentication system. Learn how we use JWT tokens, where they're validated, and our session management approach.
   ```
   Wait for agent to read and summarize

2. **Teach about payment flow**:
   ```
   @workspace Study payment-processor.js. Understand our retry logic, error handling, and Stripe integration patterns.
   ```
   Wait for response

3. **Teach about inventory**:
   ```
   @workspace Learn how our inventory tracking works. Show me how stock is updated and what prevents overselling.
   ```
   Wait for response

### Part 3: Test Trained Agent (2 min)

1. **Ask the trained agent to review** `payment/payment-processor.js` again
   ```
   Review this payment processor for issues, considering our architecture
   ```

2. **Compare**: Is the feedback now MORE specific?
   - Does it reference YOUR JWT implementation?
   - Does it understand YOUR retry logic?
   - Does it know YOUR database schema?

3. **Try project-specific questions**:
   ```
   How should I add a refund feature given our current payment architecture?
   ```

## Success Criteria

✅ You trained agent on 3+ aspects of the codebase  
✅ Agent summarized its understanding of each area  
✅ Second review is MORE specific than first  
✅ Agent references YOUR codebase patterns, not generic ones  
✅ Agent can answer architecture questions specific to THIS project

## What Good Training Looks Like

**Before Training**:
> "This payment processor has callback-based code. Consider converting to async/await. Error handling could be improved."

**After Training**:
> "Based on your payment architecture that uses Stripe with 3-retry exponential backoff (lines 45-67), I notice the retry logic doesn't handle webhook failures. Also, your JWT token validation in auth-middleware.js expects payments to be authenticated, but this processor skips auth for webhook callbacks - potential security issue."

## Reflection Questions

1. How many `@workspace` commands did you use?
2. What did agent learn that surprised you?
3. Would this help onboarding new developers?
4. What else should you train it on?

---

**Pro Tip**: Train your agent once, save time forever. Every review will be project-aware!
