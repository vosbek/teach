# Exercise 2 - Solution Notes

## What Students Should Discover

### Complete Flow Map

**Entry Point → Exit Point**:
1. **routes/register.js** - HTTP POST /api/register received
2. **middleware/validators.js** - Email, password, username validated
3. **services/user-service.js** - Business logic (check duplicates, hash password)
4. **models/user-model.js** - Database create operation
5. **utils/email-service.js** - Welcome email sent (async, non-blocking)

### Key Discoveries Using @workspace

**Query: `@workspace "How does user registration work?"`**

Copilot should identify:
- All 5 files involved
- The flow: route → validators → service → model
- Side effect: Email sending
- Password hashing location (user-service.js, line ~29)

### Key Discoveries Using #file

**Query: `#file:validators.js "What validations are performed?"`**

Copilot should explain:
- Email validation (regex, common typo detection)
- Password validation (8+ chars, must have uppercase, lowercase, number)
- Username validation (3-20 chars, alphanumeric + underscore, reserved names)

**Query: `#file:user-service.js "Where is createUser called from?"`**

Copilot should trace backwards to:
- routes/register.js line 28

**Query: `@workspace "Show me all files that import user-model.js"`**

Copilot should find:
- services/user-service.js

### Architecture Insights

**Layered Architecture** (students should identify):
1. **Route Layer**: HTTP interface (register.js)
2. **Middleware Layer**: Input validation (validators.js)
3. **Service Layer**: Business logic (user-service.js)
4. **Model Layer**: Database operations (user-model.js)
5. **Utility Layer**: External services (email-service.js)

**Good Design Patterns Found**:
✅ Separation of concerns (each layer has one responsibility)
✅ Password hashing in service layer (security)
✅ User object returned without password
✅ Email sending is async, doesn't block registration
✅ Specific error codes (DUPLICATE_USER)

**Issues to Identify**:
❌ No email verification before account activation
❌ No rate limiting (spam registrations possible)
❌ Analytics logging is synchronous console.log (should be queued)
❌ Reserved username list is hardcoded (should be in database/config)
❌ Common password check is too simple (use library like zxcvbn)

### Expected Student Notes

Students should create a flow diagram like:

```
User submits form
  ↓
[routes/register.js]
  ↓ validates input with
[middleware/validators.js]
  ↓ calls
[services/user-service.js]
  ├→ checks duplicates via user-model.findByEmail()
  ├→ hashes password with bcrypt
  ├→ creates user via user-model.create()
  └→ sends email via email-service.sendWelcomeEmail() [async]
  ↓
Returns user object (without password)
```

## Instructor Tips

**If students struggle**:
- Start with: `@workspace "List all files in this project"`
- Then: `@workspace "How do these files work together?"`
- Guide them: "Now pick one file and ask about it specifically"

**Common observations**:
- "The code is well organized!" ✅ Yes, this is layered architecture
- "Where's the database?" → It's simulated (in-memory array)
- "Why is email async?" → Don't want email failure to block registration

**Advanced students might notice**:
- No transaction support (if email check passes but user create fails, inconsistent state)
- bcrypt SALT_ROUNDS = 10 (configurable, good practice)
- Validators return objects with `valid` and `error` fields (consistent interface)
- Error handling uses custom error codes

**Teaching moment**:
> "@workspace gives you the 10,000-foot view. #file: gives you the ground-level detail. Use them together to understand any legacy codebase!

"

## Expected Timeline

- 2 min: @workspace overview + reading Copilot's explanation
- 2 min: #file queries on specific files
- 1 min: Drawing flow diagram in notes

Students finishing early can:
- Ask: `@workspace "What security issues exist?"`
- Trace: `#file:user-service.js "What happens if email sending fails?"`
- Explore: `@workspace "How would I add email verification?"`
