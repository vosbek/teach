# Exercise 13: GitHub CLI Copilot Workflow

**Time**: 5 minutes  
**Difficulty**: Beginner  
**Goal**: Use GitHub CLI Copilot for terminal-based AI assistance

## Scenario

You're working in a legacy Node.js project. You need to understand build scripts, generate shell commands, and interact with GitHub - all from the terminal without switching to your browser or VS Code.

## Prerequisites

**GitHub CLI with Copilot** must be installed:
```bash
# Check if installed
gh copilot --version

# If not installed:
# npm install -g @github/copilot-cli (deprecated)
# OR use: gh extension install github/gh-copilot
```

**If GitHub CLI Copilot is NOT available**: Skip to Exercise 14 (@terminal), instructor will demonstrate

## Instructions

### Part 1: Start CLI Copilot (1 min)

1. **Navigate to the project directory** (this exercise folder)
2. **Start CLI Copilot**:
   ```bash
   gh copilot
   ```
   Should open an interactive prompt

### Part 2: Ask About the Project (2 min)

1. **Understand the build process**:
   ```
   > What does the package.json scripts section do?
   ```
   Read the explanation

2. **Understand project structure**:
   ```
   > Explain the purpose of the src/ directory structure
   ```

3. **Ask about specific files**:
   ```
   > What is webpack.config.js configured to do?
   ```

### Part 3: Generate Shell Commands (2 min)

1. **Search for code**:
   ```
   > Generate a command to find all console.log statements in JavaScript files
   ```
   Should give: `grep -r 'console.log' --include='*.js' .`
   **Execute it** to see results

2. **Count lines of code**:
   ```
   > Generate a command to count total lines of code in this project
   ```
   Should give something like: `find . -name '*.js' | xargs wc -l`
   **Execute it**

3. **Git operations**:
   ```
   > How do I create a new branch called 'feature/oauth2' and switch to it?
   ```
   Should give: `git checkout -b feature/oauth2`

### Bonus: GitHub Integration (if time)

```
> Create a GitHub issue titled "Migrate to OAuth2" with label "enhancement"
```

Should generate `gh issue create` command

## Success Criteria

✅ Started GitHub CLI Copilot interactive session  
✅ Asked questions about project files  
✅ Generated shell commands  
✅ Executed at least one generated command  
✅ Understand when CLI Copilot is useful

## When to Use GitHub CLI Copilot

**✅ Use CLI Copilot For**:
- Learning shell commands you don't remember
- Understanding project scripts/config
- Generating complex git/grep/find commands
- Creating GitHub issues/PRs from terminal
- Terminal-first workflows

**❌ Use VS Code Copilot Instead For**:
- Writing code
- Understanding code logic  
- Refactoring functions
- IntelliSense and completions

## Reflection Questions

1. How is CLI Copilot different from googling commands?
2. Would this help you learn shell scripting faster?
3. When would you use CLI vs VS Code Copilot?
4. Did it understand your project context?

---

**Pro Tip**: CLI Copilot is perfect for developers who live in the terminal. It knows your project context just like VS Code Copilot!
