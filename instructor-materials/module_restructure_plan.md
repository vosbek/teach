# Module Restructuring Plan - Beginner-Friendly Flow

## NEW Module Structure (Logical Learning Progression)

### Module 1: Copilot Fundamentals & UI Mastery (30 min)
**Why First**: Beginners need to know HOW to use Copilot before learning WHAT to use it for

- **Inline Chat (Ctrl+I)** - The #1 most-used feature (5 min practice)
  - Exercise 1: Quick code improvements with inline chat (was Ex 15)
- **@terminal Participant** - Terminal help without switching (3 min practice)
  - Exercise 2: Terminal command help (was Ex 14)
- **Model Selection Basics** - Which AI to use when (5 min practice)
  - Exercise 3: Try Claude vs GPT vs Gemini (simplified from Ex 16)
- **/explain Command** - Understanding legacy code (7 min practice)
  - Exercise 4: Deep dive with /explain (was Ex 1)
- **Quick Reference**: Panel chat vs inline chat, model picker, keyboard shortcuts

### Module 2: Understanding Legacy Code (30 min)
**Why Second**: Now that they know the UI, teach code navigation

- **@workspace and #file** - Multi-file navigation (10 min)
  - Exercise 5: Multi-file tracing (was Ex 2)
- **Ask Mode** - Quick Q&A (5 min)
  - Exercise 6: Ask mode practice (was Ex 3)
- **Introduction to Agent & Plan** - Overview only (15 min demo, no exercise yet)

### Module 3: Core Workflows - Agent & Plan Modes (50 min)
**Why Third**: Build on understanding with powerful workflows

- **Agent Mode Deep Dive** - Delegating work (20 min)
  - Exercise 7: Agent mode with Sessions tracking (was Ex 4)
- **Plan Mode** - Strategy before coding (15 min)
  - Exercise 8: Plan mode migration (was Ex 5)
- **Spec-Kit Introduction** - Requirements to implementation (15 min)
  - Exercise 9: Spec-Kit hands-on (was Ex 12)

### Module 4: Team Customization & Advanced Features (65 min)
**Why Last**: Advanced topics for scaling across teams

- **Instruction Files** - Team-wide standards (12 min)
  - Exercise 10: Create instruction file (was Ex 6)
- **Custom Agents** - Specialized AI teammates (17 min)
  - Exercise 11: Custom agent from template (was Ex 7)
  - Exercise 12: Train agent on codebase (was Ex 8)
- **Prompt Files** - Reusable commands (7 min)
  - Exercise 13: Create prompt file (was Ex 9)
- **Cust omization Library + Integration** (5 min)
  - Exercise 14: Use pre-built agents (was Ex 10)
  - Exercise 15: Integrated refactoring (was Ex 11)
- **GitHub CLI Copilot** - Terminal-native workflows (7 min)
  - Exercise 16: CLI Copilot workflow (was Ex 13)
- **Advanced Model Strategies** - Brief mention (covered in Exercise 3)

## What Changed

**OLD Flow** (Broken):
- Module 1: Understanding code
- Module 2: Modes
- Module 3: Customization
- Module 4: UI features (inline chat, @terminal, models) ❌ BACKWARDS!

**NEW Flow** (Logical):
- Module 1: UI & fundamentals (inline chat, @terminal, models) ✅
- Module 2: Navigation & understanding
- Module 3: Workflows (modes)
- Module 4: Team customization

## Exercise Renumbering

| New # | Topic | Old # |
|-------|-------|-------|
| Ex 1 | Inline chat | Was Ex 15 |
| Ex 2 | @terminal | Was Ex 14 |
| Ex 3 | Model selection (simplified) | Was Ex 16 |
| Ex 4 | /explain | Was Ex 1 |
| Ex 5 | Multi-file tracing | Was Ex 2 |
| Ex 6 | Ask mode | Was Ex 3 |
| Ex 7 | Agent mode + Sessions | Was Ex 4 |
| Ex 8 | Plan mode | Was Ex 5 |
| Ex 9 | Spec-Kit | Was Ex 12 |
| Ex 10 | Instruction files | Was Ex 6 |
| Ex 11 | Custom agents | Was Ex 7 |
| Ex 12 | Train agent | Was Ex 8 |
| Ex 13 | Prompt files | Was Ex 9 |
| Ex 14 | Customization Library | Was Ex 10 |
| Ex 15 | Integrated refactoring | Was Ex 11 |
| Ex 16 | GitHub CLI | Was Ex 13 |

**Note**: Multi-model exercise (old Ex 16) is simplified and merged into Module 1 Exercise 3
