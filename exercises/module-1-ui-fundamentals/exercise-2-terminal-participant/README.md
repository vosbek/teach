# Exercise 14: @terminal Participant

**Time**: 3 minutes  
**Difficulty**: Beginner  
**Goal**: Use the @terminal participant in VS Code Chat for quick terminal help

## Scenario

You're coding in VS Code and need to run some git/shell commands but can't remember the exact syntax. Instead of googling or switching to CLI Copilot, use @terminal in VS Code Chat.

## Instructions

### Part 1: Basic @terminal Usage (1 min)

1. **Open Copilot Chat** in VS Code (Ctrl+Shift+I / Cmd+Shift+I)

2. **Ask @terminal**:
   ```
   @terminal How do I reset my local branch to match the remote branch?
   ```

3. **Read the command** Copilot suggests

4. **Execute it** (if safe - or just note the command)

### Part 2: More @terminal Examples (2 min)

Try these questions:

**Git Operations**:
```
@terminal How do I undo my last commit but keep the changes?
```

**File Operations**:
```
@terminal Find all files larger than 10MB in the current directory
```

**Process Management**:
```
@terminal How do I find what process is using port 3000?
```

**Package Management**:
```
@terminal How do I completely remove node_modules and reinstall fresh?
```

## Success Criteria

✅ Used @terminal in VS Code Chat  
✅ Got command suggestions  
✅ Understood when to use @terminal vs regular chat  
✅ Tried at least 3 different questions

## @terminal vs GitHub CLI Copilot

| Feature | @terminal (VS Code) | CLI Copilot (gh copilot) |
|---------|---------------------|--------------------------|
| Where | Inside VS Code Chat | Terminal prompt |
| Best For | Quick command lookups while coding | Extended terminal sessions |
| Context | Current VS Code workspace | Current directory |
| Execution | Copy/paste to terminal | Direct in CLI |

## When to Use @terminal

**✅ Use @terminal For**:
- Quick git commands while coding
- Shell command syntax lookups
- Package manager commands
- File/directory operations
- Process management

**❌ Use Regular Chat Instead For**:
- Understanding code
- Refactoring
- Generating functions
- Debugging logic

## Reflection Questions

1. How is @terminal different from asking Copilot normally?
2. Would this reduce context switching for you?
3. When would you use @terminal vs CLI Copilot?

---

**Pro Tip**: @terminal is perfect for "I know what I want to do, just need the command" moments while coding!
