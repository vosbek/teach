# Exercise 9: Create Reusable Prompt File

**Time**: 5 minutes  
**Difficulty**: Beginner  
**Goal**: Create a `.prompt.md` file for a task your team does repeatedly

## Scenario

Your team modernizes legacy code constantly. You keep asking Copilot to "convert callbacks to async/await" with the same requirements every time. Create a reusable prompt so anyone can type `/migrate-callback` and get consistent results.

## Instructions

### Part 1: Create the Prompt File (2 min)

1. **Create file** at `.github/prompts/migrate-callback.prompt.md`

2. **Write the prompt** using this structure:
   ```markdown
   ---
   description: Brief description
   name: command-name
   ---
   
   Detailed instructions for Copilot...
   
   ## Requirements
   - Specific requirement 1
   - Specific requirement 2
   
   ## Example
   Show before/after code
   ```

3. **Specify requirements**:
   - Use async/await, not callbacks
   - Add try/catch blocks
   - Update function signatures
   - Add JSDoc with @async tag
   - Preserve all error handling logic
   - Include timeout handling if relevant

### Part 2: Use Your Prompt (2 min)

1. **Open** `example-callback-code.js` (provided)
2. **Select the callback-based function**
3. **In Copilot Chat, type**: `/migrate-callback`
4. **Verify**Check if it followed ALL your requirements

### Part 3: Refine (1 min)

1. **If output wasn't perfect**, update your prompt to be more specific
2. **Test again** - prompts are live, changes take effect immediately

## Success Criteria

✅ File created at `.github/prompts/migrate-callback.prompt.md`  
✅ Prompt has YAML frontmatter (name, description)  
✅ Includes specific requirements  
✅ Has before/after example  
✅ Typing `/migrate-callback` executes your prompt  
✅ Output follows all requirements

## Your Prompt File Structure

```markdown
---
description: Convert callback-based code to modern async/await
name: migrate-callback
---

Convert the selected callback-based code to async/await following our team standards.

## Requirements
- Replace callbacks with async/await syntax
- Add try/catch error handling blocks
- Update function signatures to be async
- Preserve all existing error handling logic
- Add JSDoc comment with @async tag, @param, and @returns
- Include timeout handling for network calls (5s default)

## Example Output
```javascript
// BEFORE
function getUser(id, callback) {
  db.query('SELECT * FROM users WHERE id = ?', [id], (err, user) => {
    if (err) return callback(err);
    callback(null, user);
  });
}

// AFTER
/**
 * Get user by ID
 * @async
 * @param {number} id - User ID
 * @returns {Promise<Object>} User object
 */
async function getUser(id) {
  try {
    const user = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    return user;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
}
```

Follow the async/await patterns from our copilot-instructions.md.
```

## Test Code Provided

`example-callback-code.js` contains 3 callback-based functions for you to test your prompt on.

## Reflection Questions

1. How is a prompt file different from just typing in chat?
2. What other repetitive tasks could use prompt files?
3. Will this help new team members?
4. How do prompts + instruction files work together?

---

**Pro Tip**: Build a library of prompt files for common team tasks: `/add-tests`, `/generate-api-endpoint`, `/add-logging`, etc.!
