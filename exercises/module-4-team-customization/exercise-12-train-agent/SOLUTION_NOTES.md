# Exercise 8 - Solution Notes

## Expected Training Flow

### Phase 1: Untrained Agent Review

Agent should give **generic** feedback on payment-processor.js:
- "Consider adding input validation"
- "Error handling could be improved"
- "Add unit tests"
- Generic best practices

### Phase 2: Training Commands

**Command 1**: `@workspace Analyze our authentication system...`

Agent should discover:
- Custom JWT implementation (not using jsonwebtoken library)
- HMAC-SHA256 signing with SECRET_KEY
- 24-hour expiry
- Role-based access control (admin, customer roles)
- Tokens stored in Authorization header

**Command 2**: `@workspace Study payment-processor.js...`

Agent should learn:
- Stripe integration with 3-retry exponential backoff
- Retry delays: 1s, 2s, 4s
- Webhook handling WITHOUT authentication (Stripe signature only)
- Amount conversion to cents
- Payment logging for all attempts

**Command 3**: `@workspace Learn how inventory tracking works...`

Agent should understand:
- Optimistic locking with version numbers
- Three-phase process: reserve → commit (on payment success) OR release (on failure)
- Low stock alerts at <10 units
- Reserved quantity tracking prevents overselling

### Phase 3: Trained Agent Review

Agent should now give **project-specific** feedback:

**Example trained feedback**:
> "Reviewing payment-processor.js in context of your architecture:
>
> **Critical Security Issue**:
> Your `handleWebhook` function (line 57) processes payments without authentication. While Stripe webhooks are signature-verified, this bypasses your custom JWT middleware in auth-middleware.js. If an attacker discovers the webhook endpoint and forges a Stripe signature, they could trigger unauthorized payment confirmations.
>
> **Integration Gap with Inventory**:
> After `processPayment` succeeds, you log the payment but don't call `commitReservation` from stock-manager.js. Based on your inventory system's reserve->commit pattern, successful payments should automatically commit reserved stock. Currently, stock remains reserved forever.
>
> **Inconsistency with Auth Pattern**:
> Your auth system (auth-middleware.js) uses 24-hour JWT expiry, but payment processing has no session timeout. Long-running payment intents could outlive the user's session.
>
> **Retry Logic Enhancement**:
> Your 3-retry exponential backoff is good, but doesn't handle Stripe rate limiting (429 errors) differently from payment failures. Consider separate retry logic for rate limits.
>
> **Suggested Code**:
> ```javascript
> // After line 32 (payment success)
> if (metadata.reservationId) {
>   await commitReservation(metadata.productId, metadata.quantity);
> }
> ```"

## Key Differences: Before vs After

| Aspect | Before Training | After Training |
|--------|----------------|----------------|
| Feedback Type | Generic best practices | Project-specific issues |
| Context | "Add error handling" | "handleWebhook bypasses your JWT auth" |
| Integration | Doesn't know other files | References auth-middleware.js, stock-manager.js |
| Architecture | Generic patterns | Understands YOUR 3-phase payment+inventory flow |
| Specificity | Line-level only | Cross-file dependencies |

## Instructor Tips

**Common Student Observations**:
- "The second review is WAY more detailed!" ✅ Exactly - that's trained context
- "It referenced files I didn't even show it" → Yes, `@workspace` scanned everything
- "It understood our specific retry logic" → It learned your patterns

**If Agent Doesn't Improve**:
- Check: Did they actually use `@workspace`? (Not just file:)
- Check: Did they switch to their CUSTOM agent? (Not default Copilot)
- Try: More specific training prompts

 with file names

**Advanced Students Might Notice**:
- Agent connects patterns across files (auth + payment + inventory)
- Agent learns domain-specific terminology ("reserved quantity", "optimistic locking")
- Agent can suggest improvements that fit YOUR architecture

**Key Teaching Moment**:
> "Generic AI knows coding. Trained AI knows YOUR codebase. Spend 10 minutes training once, get project-aware help forever!"

## Expected Timeline

- 2 min: Untrained review (baseline)
- 3 min: Training with @workspace (3 commands)
- 2 min: Trained review + comparison

**Early Finishers Can**:
- Train on more aspects (email service, database schema)
- Ask: "How would you add feature X to this architecture?"
- Compare: How different agents respond to same codebase
