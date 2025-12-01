# Exercise 9 - Solution Notes

## Example Complete Prompt File

Students should create something like:

```markdown
---
description: Convert callback-based code to modern async/await
name: migrate-callback
---

Convert the selected callback-based code to async/await following our team standards.

## Requirements
- Replace ALL callbacks with async/await syntax
- Add try/catch error handling blocks around async operations
- Update function signatures to be async
- Preserve ALL existing error handling logic (no errors should be silently dropped)
- Add JSDoc comment with:
  - @async tag
  - @param for each parameter with type
  - @returns with return type
  - @throws if function can throw
- Include timeout handling for network/external calls (default: 5000ms)
- Use descriptive variable names (await result, not await r)

## Example Transformation

### Before (Callback Pattern)
```javascript
function fetchUser(userId, callback) {
  db.query('SELECT * FROM users WHERE id = ?', [userId], (err, user) => {
    if (err) {
      return callback(err, null);
    }
    if (!user) {
      return callback(new Error('USER_NOT_FOUND'), null);
    }
    callback(null, user);
  });
}
```

### After (Async/Await Pattern)
```javascript
/**
 * Fetches user from database by ID
 * @async
 * @param {number} userId - User ID to fetch
 * @returns {Promise<Object>} User object
 * @throws {Error} If user not found or database error
 */
async function fetchUser(userId) {
  try {
    const user = await db.query('SELECT * FROM users WHERE id = ?', [userId]);
    
    if (!user) {
      throw new Error('USER_NOT_FOUND');
    }
    
    return user;
  } catch (error) {
    console.error(`Error fetching user ${userId}:`, error.message);
    throw error;
  }
}
```

## Common Patterns to Handle

### Nested Callbacks → Sequential Awaits
```javascript
// Before
func1((err, data1) => {
  func2(data1, (err, data2) => {
    func3(data2, (err, data3) => {
      callback(null, data3);
    });
  });
});

// After
const data1 = await func1();
const data2 = await func2(data1);
const data3 = await func3(data2);
return data3;
```

### Parallel Callbacks → Promise.all
```javascript
// Before
let completed = 0;
items.forEach(item => {
  process(item, (err) => {
    completed++;
    if (completed === items.length) callback();
  });
});

// After
await Promise.all(items.map(item => process(item)));
```

Follow the async/await patterns from copilot-instructions.md.
```

## Expected Output When Used

When student selects `fetchUserOrders` and types `/migrate-callback`, should get:

```javascript
/**
 * Fetches all orders for a user with their items
 * @async
 * @param {number} userId - User ID
 * @returns {Promise<Array>} Array of orders with items
 * @throws {Error} If database query fails
 */
async function fetchUserOrders(userId) {
  try {
    const orders = await database.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    if (orders.length === 0) {
      return [];
    }

    // Fetch items for all orders in parallel
    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const items = await database.query(
          'SELECT * FROM order_items WHERE order_id = ?',
          [order.id]
        );
        return { ...order, items };
      })
    );

    return ordersWithItems;
  } catch (error) {
    console.error(`Error fetching orders for user ${userId}:`, error.message);
    throw error;
  }
}
```

Key improvements:
- ✅ async/await throughout
- ✅ try/catch error handling
- ✅ JSDoc with all tags
- ✅ Promise.all for parallel operations (more efficient!)
- ✅ Descriptive variable names
- ✅ Error logging with context

## Instructor Tips

**Common Student Questions**:
- "Where exactly do I create the file?" → `.github/prompts/your-name.prompt.md`
- "Do I need the `---` lines?" → YES, that's YAML frontmatter (required)
- "How do I use it?" → Type `/` then the name from frontmatter

**If Prompt Doesn't Appear**:
1. Check file location (must be `.github/prompts/`)
2. Check YAML frontmatter is valid (---  at start and end)
3. Check `name:` field matches what they're typing
4. Try reloading VS Code window

**Advanced Students Might**:
- Create multiple prompts (/add-tests, /add-logging, /generate-api)
- Include error handling specific to their tech stack
- Add framework-specific patterns (React, Express, etc.)

**Key Teaching Moment**:
> "Prompt files = team's reusable playbook. Instead of typing the same instructions 100 times, write it once, everyone uses `/command`. This is knowledge scaling!"

## Expected Timeline

- 2 min: Write prompt file
- 2 min: Test on provided code
- 1 min: Refine if needed

**Early Finishers Can**:
- Create additional prompts (/add-tests, /refactor-class)
- Test prompt on all 3 provided functions
- Combine with instruction file from Exercise 6

## Team Benefit

After this exercise, team has:
- Reusable `/migrate-callback` command
- Consistent async/await conversions
- Less typing, more consistency
- New devs use same patterns
