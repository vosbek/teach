# Exercise 4 - Solution Notes

## Expected Agent Behavior

### Agent Sessions Steps (Typical)
Agent should break down the task into ~5-8 steps:
1. Analyzing callback patterns in the file
2. Converting `loginUser` to async/await
3. Converting `verifyToken` to async/await
4. Converting `resetPassword` to async/await
5. Converting helper functions to async/await
6. Adding try/catch error handling
7. (After feedback) Adding JSDoc comments
8. Final verification

### Expected Refactored Code

`loginUser` should become:
```javascript
/**
 * Logs in a user with username and password
 * @async
 * @param {string} username - User's username
 * @param {string} password - User's password
 * @returns {Promise<Object>} Login result with token and user info
 */
async function loginUser(username, password) {
  try {
    const user = await findUserByUsername(username);
    if (!user) {
      throw new Error('USER_NOT_FOUND');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('INVALID_PASSWORD');
    }

    const token = await generateToken(user.id, user.username);
    
    // Log and update (don't fail login if these fail)
    try {
      await logLoginEvent(user.id);
      await updateLastLogin(user.id);
    } catch (err) {
      console.error('Non-critical error:', err);
    }

    return {
      success: true,
      token,
      user: { id: user.id, username: user.username }
    };
  } catch (error) {
    throw error;
  }
}
```

All helpers should become async:
```javascript
async function findUserByUsername(username) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = database.users.find(u => u.username === username);
      resolve(user || null);
    }, 50);
  });
}
```

## Key Teaching Points

**When Student Pauses Mid-Work**:
- Should see partial conversions
- Some functions done, some still callbacks
- Can review Agent's approach before continuing

**When Student Gives Feedback**:
- Agent should acknowledge and incorporate JSDoc
- All async functions should get proper documentation
- Shows Agent is interactive, not fire-and-forget

**Agent Sessions View Should Show**:
- Current step ("Converting loginUser...")
- Files modified (callback-hell-auth.js)
- Progress indication
- Complete log after finish

## Instructor Tips

**Common Student Observations**:
- "Agent is working while I watch!" ✅ Yes, that's the power
- "Can I stop it anytime?" → Yes, pause button
- "What if it makes a mistake?" → Pause, give feedback, resume or undo

**If Agent Sessions Don't Appear**:
- Check: Is Agent Sessions view open? (Command Palette → "Show Agent Sessions")
- Check: Are they actually in Agent mode? (not Ask or Plan)
- Fallback: Show screenshot of what it should look like

**Advanced Students Might Notice**:
- Agent converted nested callbacks to sequential awaits (good!)
- Error handling improved (try/catch vs callback errors)
- Non-critical errors (logging) don't fail main operation

**Key Teaching Moment**:
> "Agent mode = delegate and monitor. You're  not blindly trusting - you're watching progress, giving feedback, staying in control. This is collaborative AI development!"

## Timeline

- 2 min: Agent working, student observing
- 1 min: Pause, review
- 1 min: Give feedback
- 2 min: Agent incorporates feedback, completes
- 1 min: Final review

Total: 7 minutes (on track!)
