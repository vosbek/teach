# Exercise 6 - Solution Notes

## Example Comprehensive Instruction File

Students should create something similar to:

```markdown
# Team Coding Standards

## Naming Conventions
- **Functions**: camelCase (e.g., `getUserData`, `calculateTotal`)
- **Classes**: PascalCase (e.g., `UserService`, `PaymentProcessor`)
- **Constants**: SCREAMING_SNAKE_CASE (e.g., `MAX_RETRIES`, `API_TIMEOUT`)
- **Variables**: camelCase (e.g., `userData`, `totalAmount`)
- **Private methods**: Prefix with underscore (e.g., `_validateInput`)

## Async Patterns
- **ALWAYS use async/await** - callbacks and raw promises are forbidden
- **All async functions MUST have try/catch blocks**
- Include timeout handling for external API calls (default: 5000ms)
- Never use `Promise.then().catch()` chains - use async/await instead

## Security
- **NEVER log sensitive data**: passwords, tokens, API keys, credit cards, SSN, or any PII
- **All database queries MUST use prepared statements** - no string concatenation in SQL
- **Always validate user input** before processing
- **Always sanitize input** before inserting into HTML or databases
- Store secrets in environment variables, never hardcode

## Documentation
- **Every public function requires JSDoc** with minimum:
  - `@param` for each parameter with type
  - `@returns` with return type
  - `@throws` if function can throw errors
- **Complex functions need `@example`**
- **Use inline comments** for non-obvious logic
- **No commented-out code** in commits

## Error Handling
- **Throw descriptive errors** with error codes (e.g., `USER_NOT_FOUND`)
- **Log errors with context** (what operation failed, relevant IDs)
- **Never silently catch errors** - always log or rethrow
- Include stack traces in development, sanitize in production

## Testing
- **Test files**: Same name as source file + `.test.js` (e.g., `user-service.test.js`)
- **Test descriptions**: "should [expected result] when [condition]"
  - Good: "should return user when valid ID provided"
  - Bad: "test getUserById"
- **Test both happy path AND error cases** for every function
- **Use descriptive variable names** in tests (not `a`, `b`, `c`)
- Minimum 80% code coverage

## Code Organization
- **Maximum function length**: 50 lines - break down if longer
- **Maximum file length**: 300 lines - split into multiple files
- **One class per file** - file name matches class name
- **Group related functions** into modules/services
- **Avoid deep nesting** - maximum 3 levels

## Dependencies
- **No direct database access from routes** - use service layer
- **No business logic in controllers** - keep them thin
- **Prefer pure functions** when possible
- **Minimize external dependencies** - justify each new package
```

## What Students Should Discover

### When Testing

**Good Test**:
Ask: "Generate a function to fetch user data from API"

Should generate:
```javascript
/**
 * Fetches user data from external API
 * @async
 * @param {string} userId - User ID to fetch
 * @returns {Promise<Object>} User data object
 * @throws {Error} If userId is invalid or API request fails
 */
async function getUserData(userId) {
  // Validate input
  if (!userId || typeof userId !== 'string') {
    throw new Error('USER_ID_INVALID: userId must be a non-empty string');
  }

  try {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      timeout: 5000 // 5 second timeout
    });

    if (!response.ok) {
      throw new Error(`API_ERROR: ${response.status} ${response.statusText}`);
    }

    const userData = await response.json();
    
    // Sanitize before returning
    return sanitizeUserData(userData);

  } catch (error) {
    console.error('Failed to fetch user data:', { userId, error: error.message });
    throw error;
  }
}
```

Follows standards:
- ✅ camelCase naming
- ✅ async/await (not callbacks)
- ✅ try/catch
- ✅ JSDoc with @param, @returns, @throws
- ✅ Input validation
- ✅ Timeout handling  
- ✅ Descriptive errors with codes
- ✅ Error logging with context

**Violation Test**:
Ask: "Generate the same function using callbacks"

Should respond:
```
According to your team standards (copilot-instructions.md), you must use async/await instead of callbacks. Here's the async/await version instead: [code]
```

## Instructor Tips

**Common Student Challenges**:
- "Where exactly do I create the file?" → `.github/copilot-instructions.md` - exact path matters!
- "How specific should I be?" → VERY specific. "Use camelCase" not "use good naming"
- "Copilot isn't following my rules" → Rules might be too vague, or file in wrong location

**If Copilot Ignores Instructions**:
1. Check file path (must be `.github/copilot-instructions.md`)
2. Check if rules are specific enough
3. Try reloading VS Code window
4. Make rules more directive ("ALWAYS", "NEVER", "MUST")

**Advanced Students Might**:
- Add framework-specific rules (React hooks, Express middleware)
- Include accessibility standards
- Add performance guidelines
- Reference external style guides

**Key Teaching Moment**:
> "This is team knowledge codification. Instead of saying 'we should do X' in code reviews, you write it ONCE and Copilot enforces it automatically. This is how you scale good practices!"

## Expected Timeline

- 3 min: Write instruction file
- 5 min: Test with code generation
- 2 min: Refine based on results

**Early Finishers Can**:
- Add more specific rules
- Test edge cases (ask Copilot to break the rules)
- Add rules specific to their actual work
