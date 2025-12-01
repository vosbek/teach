# Agent Sessions & GitHub CLI - Learning Guide

## Agent Sessions (Added Oct 2025 - v1.106)

### What Are Agent Sessions?

Agent Sessions are a **NEW** way to track and manage when Copilot Agent is working on multi-step tasks for you. Think of it as a "task manager" for AI work.

**Key Distinction**:
- **Agent MODE** = The AI working on tasks interactively in your IDE
- **Agent SESSION** = The tracking/management view of what Agent is doing

### How Agent Sessions Work:

**Two Types of Sessions**:

1. **Local Sessions** (in VS Code)
   - Agent works in YOUR local environment
   - You see real-time edits in your files
   - You can pause, review, continue
   
2. **Cloud Sessions** (on GitHub.com)
   - Agent works in isolated GitHub Actions environment
   - Creates a PR when done
   - You review the PR, not live edits

### Where to Find Agent Sessions:

**In VS Code**:
1. Open "Agent Sessions" view (new panel as of Oct 2025)
2. Shows all active and past sessions
3. Click a session to see:
   - Progress log
   - Files being edited
   - Thought process
   - Time elapsed

**On GitHub.com**:
- Navigate to "Agents" tab in repo
- See all tasks Agent is working on
- Monitor progress remotely

### When to Use Agent Sessions:

✅ **Use Agent Sessions when**:
- Complex multi-file refactoring
- Implementing features that touch many files
- You want to start work and come back later
- Working on legacy migration (spans hours/days)

❌ **Don't use for**:
- Quick one-file edits
- Simple questions (use Ask mode)

### Hands-On Example for Teaching:

```
Demo Script:
1. Switch to Agent mode in chat
2. Prompt: "Refactor this authentication module to use OAuth2 instead of custom tokens"
3. Agent starts working - shows in Agent Sessions view
   - Step 1: Analyzing current auth flow
   - Step 2: Creating OAuth2 provider class
   - Step 3: Updating controllers
   - Step 4: Migrating database schema
4. Show students the Session log
5. Pause the agent mid-work, explain what it's done
6. Resume and complete
```

**💡 Teaching Tip**: Agent Sessions is WHY Agent mode is powerful for legacy code - you can delegate a big refactor and track its progress!

---

## GitHub CLI with Copilot

### What Is GitHub CLI Copilot?

Brand new (2025) - Copilot directly in your terminal! Type `copilot` in your terminal and get AI help for:
- Explaining git commands
- Debugging build errors
- Writing shell scripts
- Interacting with GitHub (issues, PRs) without leaving terminal

### Installation:

```bash
npm install -g @github/copilot
# Authenticate
gh auth login
```

**Prerequisites**:
- Active Copilot subscription
- GitHub CLI (`gh`) installed
- Terminal access

### How to Use:

**Basic Usage**:
```bash
# In any project directory
copilot

# Ask questions:
> How do I revert my last commit?
> Explain this git error: [paste error]
> Write a script to find all .js files modified in last week
```

**Integration with GitHub**:
```bash
# Ask about your repos
> List my open pull requests
> Create an issue for the bug I just found
> Show me recent commits on main branch
```

**Code Help**:
```bash
# Navigate to project
cd my-legacy-app
copilot

> Explain the folder structure
> How do I run the tests?
> Debug this build error: [paste]
```

### CLI Agents (New Feature):

The CLI now supports **Agent Sessions too**!

```bash
# Assign a task to CLI agent
copilot task "Migrate all callback functions to async/await"

# Agent works in background
# Creates PR when done
# You can track progress via CLI or GitHub.com
```

### When to Use GitHub CLI Copilot:

✅ **Great for**:
- DevOps/Infrastructure work
- Git wizardry you don't remember
- Quick terminal-first developers
- Debugging CI/CD issues
- Shell scripting

❌ **Not ideal for**:
- Complex multi-file code edits (use VS Code Agent)
- Visual UI work

### Hands-On Example for Teaching:

```
Demo Script:
1. Open terminal in legacy project
2. Type: copilot
3. Ask: "What does this build script do?" (paste content)
4. Ask: "How do I find all TODO comments in JavaScript files?"
5. Show it generates the command: grep -r "TODO" --include="*.js"
6. Execute the command
7. Ask: "Create a GitHub issue for migrating to ESLint 9"
8. It creates the issue via GitHub API
```

**💡 Teaching Tip**: CLI Copilot is perfect for developers who live in the terminal - no context switching!

---

## How They Work Together:

**Powerful Workflow**:
1. **CLI**: Explore project structure, understand what needs work
2. **VS Code Agent Mode**: Delegate the actual refactoring
3. **Agent Sessions**: Track/manage the multi-step work
4. **CLI**: Create PR, assign reviewers

**For Legacy Code**:
```
Terminal (CLI Copilot):
"What files handle user authentication?"

VS Code (Agent Mode):
"Refactor authentication to use JWT tokens" 
→ Creates Agent Session

Agent Sessions View:
Monitor progress, review changes

Terminal (CLI Copilot):
"Create PR with title 'Auth modernization' and assign to @reviewer"
```

---

## Teaching Strategy for Class:

### Module 2: Add "Agent Sessions View" (5 min)
- **When introducing Agent mode**, show the Sessions view
- "Agent is working - see the progress here"
- Click on a session to see the log

### Module 4: Add "GitHub CLI Integration" (15 min)
**Section**: "Integrating Copilot Across Your Workflow"
- Demo: Terminal-first workflow
- Show CLI → Agent → Sessions workflow
- Exercise: Use CLI to explore legacy codebase structure
- Then delegate refactoring to Agent mode

**New Exercise**: "CLI to Agent Handoff"
1. Use CLI Copilot to analyze legacy code
2. Identify what needs refactoring
3. Switch to VS Code Agent mode
4. Delegate refactor
5. Track in Agent Sessions
6. Use CLI to create PR

---

## Quick Reference for You:

**Agent Sessions**:
- View: VS Code sidebar → Agent Sessions panel
- Purpose: Track multi-step Agent work
- Best for: Complex refactors, legacy migrations

**GitHub CLI Copilot**:
- Install: `npm install -g @github/copilot`
- Run: `copilot` in terminal
- Purpose: Terminal-native AI help
- Best for: Git, shells, DevOps, GitHub interactions

**Together**: Complete workflow from exploration → execution → completion

---

## Resources for Practice:

- **Agent Sessions**: https://code.visualstudio.com/updates/v1_106#_agent-sessions-view
- **GitHub CLI Copilot**: https://github.com/cli/cli/blob/trunk/docs/copilot.md
- **CLI Agents**: Part of GitHub CLI Copilot integration

Now you're equipped to teach both! Want me to update the training plan to include these properly?
