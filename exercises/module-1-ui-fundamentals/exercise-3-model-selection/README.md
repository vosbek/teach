# Exercise 16: Multi-Model Selection

**Time**: 7 minutes  
**Difficulty**: Intermediate  
**Goal**: Learn when to use Claude, GPT, or Gemini for different tasks

## Scenario

You have three different legacy code tasks. Each AI model has strengths - Claude excels at complex refactoring, GPT-4o is fast for general tasks, Gemini handles huge context best. Learn to choose the right model for each job.

## Files Provided

- `task1-complex-refactor.js` - Messy class needs SOLID refactoring
- `task2-quick-docs.js` - Simple function needs documentation
- `task3-huge-file.js` - 500-line legacy file needs analysis

## Instructions

### Part 1: Understand Model Strengths (1 min)

**Model Comparison**:

**Claude 3.5 Sonnet**:
- ✅ Best for: Complex refactoring, architecture, reasoning
- ✅ Strength: Deep code understanding, SOLID principles
- ❌ Slower than GPT

**GPT-4o**:
- ✅ Best for: Speed, documentation, general tasks
- ✅ Strength: Fast responses, good for quick work
- ❌ Less detailed than Claude for complex refactors

**Gemini 1.5 Pro**:
- ✅ Best for: Large files, massive context windows
- ✅ Strength: Can analyze 500+ line files at once
- ❌ Sometimes less detailed than Claude

### Part 2: Task 1 - Complex Refactoring with Claude (3 min)

1. **Open** `task1-complex-refactor.js`
2. **Switch to Claude 3.5 Sonnet** (model dropdown in chat)
3. **Select all the code**
4. **Prompt**:
   ```
   Refactor this class to follow SOLID principles. Separate concerns, apply dependency injection, and improve testability.
   ```
5. **Review Claude's detailed refactoring**
6. **Note**: How thorough is the refactoring?

### Part 3: Task 2 - Quick Documentation with GPT (1 min)

1. **Open** `task2-quick-docs.js`
2. **Switch to GPT-4o** (model dropdown)
3. **Select the function**
4. **Prompt**:
   ```
   Generate comprehensive API documentation for this function
   ```
5. **Review how fast GPT responds**
6. **Note**: Speed vs Claude?

### Part 4: Task 3 - Analyze Huge File with Gemini (2 min)

1. **Open** `task3-huge-file.js` (500 lines)
2. **Switch to Gemini 1.5 Pro** (model dropdown)
3. **Select ALL the code** (entire file)
4. **Prompt**:
   ```
   Analyze this entire file. List all dependencies, identify security issues, and suggest architectural improvements.
   ```
5. **Review Gemini's comprehensive analysis**
6. **Note**: Could other models handle 500 lines as well?

## Success Criteria

✅ You switched between all 3 models  
✅ You used Claude for complex refactoring  
✅ You used GPT for quick documentation  
✅ You used Gemini for large file analysis  
✅ You understand when to use each model

## Model Selection Guide

### Use **Claude 3.5 Sonnet** When:
- Complex architectural refactoring needed
- SOLID / design pattern application
- Deep code reasoning required
- Quality > speed

### Use **GPT-4o** When:
- Need fast responses
- Documentation generation
- General code questions
- Straightforward tasks
- Speed > maximum detail

### Use **Gemini 1.5 Pro** When:
- Analyzing very large files (300+ lines)
- Need to understand entire codebase context
- Multi-file dependency analysis
- Massive context window needed

### Use **OpenAI o1** (if available) When:
- Complex algorithmic problems
- Mathematical reasoning
- Need chain-of-thought explanations

## Reflection Questions

1. Did Claude's refactoring differ from what GPT might do?
2. Was GPT noticeably faster?
3. Could Claude/GPT handle the 500-line file?
4. Which model will you use most?
5. Will you switch models based on task?

---

**Pro Tip**: Don't stick to one model! Switch based on the task. Claude for refactoring, GPT for speed, Gemini for context. Use the right tool for the job!
