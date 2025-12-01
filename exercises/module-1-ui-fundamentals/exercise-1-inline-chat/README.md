# Exercise 15: Inline Chat Practice

**Time**: 4 minutes  
**Difficulty**: Beginner  
**Goal**: Master inline chat (Ctrl+I / Cmd+I) for quick code edits

## Scenario

You have legacy functions that need small tweaks: add error handling, add docs, fix bugs. Instead of opening the chat panel for each, use inline chat for rapid edits.

## Files Provided

- `needs-fixes.js` - Three functions that need improvements

## Instructions

### Part 1: Learn Inline Chat (1 min)

1. **Open** `needs-fixes.js`
2. **Select** the first function (`calculateTax`)
3. **Press** Ctrl+I (Windows/Linux) or Cmd+I (Mac)
   - Inline chat should appear right in the editor
4. **Type**: "Add input validation"
5. **Press** Enter
6. **Review and accept** the changes (Accept/Reject buttons)

### Part 2: Practice Quick Edits (3 min)

For each function in `needs-fixes.js`:

**Function 1: `calculateTax`**
- Select function
- Ctrl+I / Cmd+I
- Prompt: "Add JSDoc comments and input validation"
- Accept changes

**Function 2: `processRefund`**
- Select function  
- Ctrl+I / Cmd+I
- Prompt: "Add try/catch error handling"
- Accept changes

**Function 3: `formatAddress`**
- Select function
- Ctrl+I / Cmd+I
- Prompt: "Handle null/undefined inputs gracefully"
- Accept changes

## Success Criteria

✅ Used Ctrl+I / Cmd+I inline chat  
✅ Edited all 3 functions  
✅ Understood difference vs panel chat  
✅ Accepted at least 2 changes

## Inline Chat vs Panel Chat

| Feature | Inline Chat (Ctrl+I) | Panel Chat (Ctrl+Shift+I) |
|---------|---------------------|---------------------------|
| Location | Directly in editor | Separate panel |
| Best For | Quick, focused edits | Conversations, explanations |
| Workflow | Select → Edit → Accept | Ask → Discuss → Copy code |
| Speed | Fast! | Slower (context switching) |
| Use Case | "Add error handling" | "How does this work?" |

## When to Use Inline Chat

**✅ Use Inline Chat (Ctrl+I) For**:
- Add error handling to function
- Add JSDoc/comments
- Fix specific bugs
- Refactor small blocks
- Add validation
- Quick improvements

**❌ Use Panel Chat Instead For**:
- Understanding complex code
- Multi-file changes
- Long conversations
- Architectural questions
- Learning/explanation

## Keyboard Shortcuts

- **Ctrl+I / Cmd+I**: Open inline chat
- **Esc**: Cancel inline chat
- **Enter**: Submit prompt
- **Ctrl+Enter**: Accept changes
- **Ctrl+Z**: Undo if you accepted wrong change

## Reflection Questions

1. How much faster is inline chat than panel chat for edits?
2. When would you use panel chat instead?
3. What types of prompts work best inline?
4. Does this change your workflow?

---

**Pro Tip**: Inline chat is the fastest way to improve code. Select → Ctrl+I → Quick prompt → Accept. Muscle memory this workflow!
