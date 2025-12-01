# Exercise 4: Agent Mode with Sessions Tracking

**Time**: 7 minutes  
**Difficulty**: Intermediate  
**Goal**: Master Agent mode and Agent Sessions view for multi-step refactoring

## Scenario

You've inherited a legacy authentication module written in 2015. It uses nested callbacks ("callback hell"). Your task: Modernize it to async/await while monitoring Agent's progress.

## Setup

1. **Open Agent Sessions View**:
   - View menu → Command Palette (Ctrl/Cmd+Shift+P)
   - Type: "Chat: Show Agent Sessions"
   - Pin the view open (keep it visible)

2. **Open the starter file**: `callback-hell-auth.js`

## Instructions

### Part 1: Start Agent Task (2 min)

1. **Switch to Agent mode** in Copilot Chat
2. **Give Agent the task**:
   ```
   Convert all callback-based functions in this file to async/await. Add proper error handling with try/catch blocks. Preserve all existing functionality.
   ```
3. **Watch Agent Sessions view**:
   - See the session appear
   - Watch Agent break down the task into steps
   - Note the steps in your notes

### Part 2: Monitor Progress (2 min)

1. **Observe Agent working**:
   - Watch files being modified in real-time
   - See which functions Agent is converting
   - Note the step-by-step approach

2. **When Agent is about 50% done**, click **Pause**:
   - Review the changes made so far
   - Open the modified file
   - Check: Are the conversions correct?

### Part 3: Give Feedback (2 min)

1. **With Agent paused**, provide feedback:
   ```
   Also add JSDoc comments to all converted async functions with @async tag and parameter descriptions
   ```

2. **Resume Agent**:
   - Watch it incorporate your feedback
   - See JSDoc comments being added

### Part 4: Review Complete Work (1 min)

1. **When Agent finishes**:
   - Click on the session in Agent Sessions view
   - Review the complete log
   - Check all changes made

2. **Verify**:
   - All callbacks converted to async/await?
   - Try/catch error handling added?
   - JSDoc comments present?

## Success Criteria

✅ You used Agent mode (not Ask or Plan)  
✅ You watched Agent Sessions view during the work  
✅ You paused Agent mid-work and reviewed changes  
✅ You gave feedback and Agent incorporated it  
✅ You reviewed the complete session log

## What to Learn

**Agent Mode is for**:
- Multi-step code transformations
- Refactoring across multiple functions
- Tasks that take time (let Agent work while you review)

**Agent Sessions View shows**:
- Current progress (which step Agent is on)
- Files being modified
- Thought process and decisions
- Complete history after completion

**You can**:
- Pause anytime to review
- Give feedback/corrections
- Resume after reviewing
- Cancel if going wrong direction

## Reflection Questions

After completing:
1. How many steps did Agent take for this refactoring?
2. Did Agent preserve all functionality? How do you know?
3. When would you pause Agent in real work?
4. How is this different from Ask mode?

---

**Pro Tip**: Agent Sessions view is your "what's Agent doing?" dashboard. Always have it open when using Agent mode!
