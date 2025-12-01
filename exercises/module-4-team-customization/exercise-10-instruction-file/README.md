# Exercise 6: Create Instruction File

**Time**: 10 minutes  
**Difficulty**: Intermediate  
**Goal**: Create `.github/copilot-instructions.md` to enforce team coding standards

## Scenario

Your team has "legacy code syndrome": every developer writes in their own style. Code reviews are battles over naming conventions, error handling, and documentation. You need ONE source of truth for standards that Copilot will automatically enforce.

## Instructions

### Part 1: Create the Instruction File (3 min)

1. **Create the file** at this EXACT path:
   ```
   .github/copilot-instructions.md
   ```
   (Must be in `.github/` folder, must be named exactly `copilot-instructions.md`)

2. **Write team standards** covering these areas:

   **Naming Conventions**:
   - How should functions be named?
   - Classes?
   - Constants?
   - Variables?

   **Async Patterns**:
   - async/await vs callbacks vs promises?
   - How to handle errors in async code?

   **Security**:
   - What should never be logged?
   - Database query safety?
   - Input validation requirements?

   **Documentation**:
   - When is JSDoc required?
   - What tags to include?
   - Examples needed?

   **Testing**:
   - Test file naming?
   - Test description format?
   - What must be tested?

### Part 2: Test Your Instructions (5 min)

1. **Create a new file** `test-generation.js`

2. **In Copilot Chat**, ask:
   ```
   Generate a function that fetches user data from an external API and saves it to the database
   ```

3. **Check if Copilot followed your standards**:
   - ✅ Correct naming convention?
   - ✅ Used async/await (not callbacks)?
   - ✅ Has try/catch error handling?
   - ✅ Includes JSDoc?
   - ✅ Validates input?
   - ✅ Uses prepared statements for SQL?

4. **Try to violate your standards**:
   ```
   Generate the same function but using callbacks
   ```
   Does Copilot refuse or remind you of your standards?

### Part 3: Refine (2 min)

1. **If Copilot didn't follow a rule**, make it MORE SPECIFIC in the instructions file

2. **Save and test again** - Copilot reads the file on every request

## Success Criteria

✅ File created at `.github/copilot-instructions.md`  
✅ Covers all 5 areas (naming, async, security, docs, testing)  
✅ Rules are SPECIFIC ("use camelCase" not "use good naming")  
✅ Copilot-generated code follows your standards  
✅ Copilot warns when you try to violate standards

## Example Standard (DO NOT COPY - write your own!)

```markdown
# Team Coding Standards

## Naming
- Functions: camelCase (getUserData, not get_user_data)
- Classes: PascalCase (UserService, not userService)
- Constants: SCREAMING_SNAKE_CASE (MAX_RETRIES, not maxRetries)

## Async
- ALWAYS use async/await, NEVER use callbacks
- All async functions must have try/catch
- Include timeout handling for external APIs

## Security  
- NEVER log passwords, tokens, credit cards, or PII
- All SQL queries MUST use prepared statements (no string concatenation)
- ALWAYS validate and sanitize user input

## Documentation
- Every PUBLIC function requires JSDoc with @param and @returns
- Complex functions need @example
- Private functions should have inline comments

## Testing
- Test files: same name as source + .test.js (user-service.test.js)
- Test names: "should [expected behavior] when [condition]"
- Test both happy path AND error cases
```

## Reflection Questions

1. How specific did you need to be for Copilot to follow rules?
2. What happens if your standards contradict each other?
3. Will this reduce code review time?
4. What other standards would help your real team?

---

**Pro Tip**: This file is version controlled with your code. Every developer who clones the repo gets the same Copilot standards automatically!
