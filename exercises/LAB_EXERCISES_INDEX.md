# Lab Exercises - Master Index
**GitHub Copilot Training - All 16 Exercises**

This directory contains all hands-on exercises for the 4-hour GitHub Copilot training class, organized by module in the NEW beginner-friendly learning progression.

---

## 📌 Module Structure (Renumbered for Logical Learning)

**Total**: 16 exercises across 4 modules (92 minutes of hands-on practice)

### **Module 1: UI Fundamentals** (3 exercises, 12 min)
Learn HOW to use Copilot before learning what to use it for!

### **Module 2: Understanding Legacy Code** (3 exercises, 14 min)
Navigate and understand unfamiliar codebases without documentation.

### **Module 3: Core Workflows** (3 exercises, 30 min)
Master the most powerful Copilot features - Agent and Plan modes.

### **Module 4: Team Customization** (7 exercises, 36 min)
Scale Copilot productivity across your entire team.

---

## 📚 Complete Exercise List

### Module 1: UI Fundamentals & Copilot Mastery (30 minutes)

**Exercise 1: Quick Code Improvements with Inline Chat** (4 min)
- **Path**: `module-1-ui-fundamentals/exercise-1-inline-chat/`
- **Files**: `README.md`, `needs-fixes.js`, `SOLUTION_NOTES.md`
- **Goal**: Master Ctrl+I (Cmd+I) - the #1 most-used Copilot feature
- **Practice**: Fix 3 functions using inline chat only (no panel chat!)
- **Key Skill**: Inline chat muscle memory

**Exercise 2: Terminal Command Help with @terminal** (3 min)
- **Path**: `module-1-ui-fundamentals/exercise-2-terminal-participant/`
- **Files**: `README.md`, `SOLUTION_NOTES.md`
- **Goal**: Get shell command help without leaving VS Code
- **Practice**: Use @terminal for git, file ops, process management, npm
- **Key Skill**: @terminal for instant command lookups

**Exercise 3: Model Selection - Claude vs GPT vs Gemini** (4 min)
- **Path**: `module-1-ui-fundamentals/exercise-3-model-selection/`
- **Files**: `README.md`, `task1-complex-refactor.js`, `task2-quick-docs.js`, `task3-huge-file.js`, `SOLUTION_NOTES.md`
- **Goal**: Know which AI model to use for different tasks
- **Practice**: Try all 3 models, compare speed vs quality
- **Key Skill**: Model selection strategy

---

### Module 2: Understanding Legacy Code (30 minutes)

**Exercise 4: Deep Dive with /explain** (5 min)
- **Path**: `module-2-understanding-code/exercise-4-payment-processor/`
- **Files**: `README.md`, `payment-processor.js`, `SOLUTION_NOTES.md`
- **Goal**: Understand complex legacy code and find hidden bugs
- **Practice**: Use /explain on 3 payment functions, find security issues
- **Key Skill**: /explain for bug discovery

**Exercise 5: Multi-File Tracing with @workspace** (6 min)
- **Path**: `module-2-understanding-code/exercise-5-user-registration/`
- **Files**: `README.md`, `routes/`, `middleware/`, `services/`, `models/`, `utils/`, `SOLUTION_NOTES.md`
- **Goal**: Navigate multi-file architectures
- **Practice**: Trace complete user registration flow across 5 files
- **Key Skill**: @workspace for architecture understanding

**Exercise 6: Ask Mode Quick Questions** (3 min)
- **Path**: `module-2-understanding-code/exercise-6-ask-mode/`
- **Files**: `README.md`, `SOLUTION_NOTES.md`
- **Goal**: Get quick explanations without code changes
- **Practice**: 6 rapid-fire code questions using Ask mode
- **Key Skill**: Ask mode for understanding

---

### Module 3: Core Workflows - Agent & Plan Modes (60 minutes)

**Exercise 7: Agent Mode with Sessions Tracking** (12 min)
- **Path**: `module-3-core-workflows/exercise-7-agent-refactor/`
- **Files**: `README.md`, `callback-hell-auth.js`, `SOLUTION_NOTES.md`
- **Goal**: Delegate multi-step refactoring to Agent
- **Practice**: Convert callbacks to async/await, monitor Agent Sessions, pause and give feedback
- **Key Skill**: Agent mode collaboration

**Exercise 8: Plan SOAP→REST Migration** (10 min)
- **Path**: `module-3-core-workflows/exercise-8-plan-migration/`
- **Files**: `README.md`, `current-soap-api.md`, `SOLUTION_NOTES.md`
- **Goal**: Create migration strategy before writing code
- **Practice**: Use Plan mode to generate phased migration plan with risks
- **Key Skill**: Plan mode for strategy

**Exercise 9: Spec-Kit OAuth2 Migration** (8 min)
- **Path**: `module-3-core-workflows/exercise-9-spec-kit/`
- **Files**: `README.md`, `current-state.md`, `requirements.md`, `SOLUTION_NOTES.md`
- **Goal**: Connect requirements to implementation with Spec-Kit
- **Practice**: Write spec, generate implementation plan with Plan mode
- **Key Skill**: Requirements → Technical plan

---

### Module 4: Team Customization & Advanced Features (70 minutes)

**Exercise 10: Create Instruction File** (6 min)
- **Path**: `module-4-team-customization/exercise-10-instruction-file/`
- **Files**: `README.md`, `sample-project/`, `SOLUTION_NOTES.md`
- **Goal**: Enforce team-wide coding standards
- **Practice**: Create `.github/copilot-instructions.md` with naming, async, security, docs standards
- **Key Skill**: Team standards automation

**Exercise 11: Custom Agent from Template** (10 min)
- **Path**: `module-4-team-customization/exercise-11-custom-agent/`
- **Files**: `README.md`, `agent-templates/legacy-reviewer-template.md`, `SOLUTION_NOTES.md`
- **Goal**: Build specialized AI reviewer for legacy code
- **Practice**: Create custom agent, test on messy code
- **Key Skill**: Custom agent creation

**Exercise 12: Train Agent on Codebase** (6 min)
- **Path**: `module-4-team-customization/exercise-12-train-agent/`
- **Files**: `README.md`, `ecommerce-legacy/auth/`, `ecommerce-legacy/payment/`, `ecommerce-legacy/inventory/`, `SOLUTION_NOTES.md`
- **Goal**: Make agent project-aware through training
- **Practice**: Train agent on auth, payment, inventory systems; compare before/after
- **Key Skill**: Agent training with @workspace

**Exercise 13: Create Prompt File** (4 min)
- **Path**: `module-4-team-customization/exercise-13-prompt-file/`
- **Files**: `README.md`, `example-callback-code.js`, `SOLUTION_NOTES.md`
- **Goal**: Create reusable command for common tasks
- **Practice**: Build `/migrate-callback` prompt file
- **Key Skill**: Prompt file creation

**Exercise 14: Customization Library** (2 min)
- **Path**: `module-4-team-customization/exercise-14-15-integration/`
- **Files**: `README.md`, `messy-function.js`
- **Goal**: Use pre-built agents from library
- **Practice**: Browse library, install one agent
- **Key Skill**: Leverage existing solutions

**Exercise 15: Integrated Refactoring** (2 min)
- **Path**: `module-4-team-customization/exercise-14-15-integration/`
- **Files**: `README.md`, `messy-function.js`
- **Goal**: See all customization systems work together
- **Practice**: Use instruction file + custom agent + prompt file simultaneously
- **Key Skill**: System integration

**Exercise 16: GitHub CLI Copilot** (5 min)
- **Path**: `module-4-team-customization/exercise-16-cli-copilot/`
- **Files**: `README.md`, `package.json`, `SOLUTION_NOTES.md`
- **Goal**: Terminal-native Copilot workflows
- **Practice**: Use `gh copilot` for project questions and shell commands
- **Key Skill**: CLI integration

---

## 📁 Directory Structure

```
exercises/
├── README.md (this file)
├── module-1-ui-fundamentals/
│   ├── exercise-1-inline-chat/
│   ├── exercise-2-terminal-participant/
│   └── exercise-3-model-selection/
├── module-2-understanding-code/
│   ├── exercise-4-payment-processor/
│   ├── exercise-5-user-registration/
│   └── exercise-6-ask-mode/
├── module-3-core-workflows/
│   ├── exercise-7-agent-refactor/
│   ├── exercise-8-plan-migration/
│   └── exercise-9-spec-kit/
└── module-4-team-customization/
    ├── exercise-10-instruction-file/
    ├── exercise-11-custom-agent/
    ├── exercise-12-train-agent/
    ├── exercise-13-prompt-file/
    ├── exercise-14-15-integration/
    └── exercise-16-cli-copilot/
```

---

## 🎯 Exercise Format

Each exercise follows the same structure:

- **README.md** - Student-facing instructions with:
  - Time allocation
  - Difficulty level
  - Learning goal
  - Scenario/context
  - Step-by-step instructions
  - Success criteria
  - Reflection questions

- **Starter Code** - Pre-built legacy code examples
  - Realistic scenarios
  - Intentional bugs/issues
  - Multiple files when relevant

- **SOLUTION_NOTES.md** - Instructor-facing guide with:
  - Expected student discoveries
  - Common questions/issues
  - Teaching tips
  - Timeline guidance
  - What "good" looks like

---

## ⏱️ Time Breakdown by Module

| Module | Exercises | Practice Time | Module Total |
|--------|-----------|---------------|--------------|
| Module 1 | 3 (Ex 1-3) | 12 min | 30 min |
| Module 2 | 3 (Ex 4-6) | 14 min | 30 min |
| Module 3 | 3 (Ex 7-9) | 30 min | 60 min |
| Module 4 | 7 (Ex 10-16) | 36 min | 70 min |
| **TOTAL** | **16** | **92 min** | **190 min** |

*Note: Module total includes demos, discussions, and transitions*

---

## 🚀 Using These Exercises

### For Instructors

1. **Pre-Class**: Review all SOLUTION_NOTES.md files
2. **During Class**: Follow speaker notes timing
3. **Monitor Progress**: Watch Teams chat for student questions
4. **Share Solutions**: After each exercise, discuss discoveries

### For Students

1. **Follow Instructions**: Each README.md is self-contained
2. **Don't Peek**: Try solving before looking at solutions
3. **Ask Questions**: Use Teams chat if stuck
4. **Reflect**: Answer the reflection questions

### For Self-Study

1. **Go Sequential**: Exercises build on each other
2. **Take Your Time**: Times are guidelines, not limits
3. **Experiment**: Try different approaches
4. **Review Solutions**: Learn from the notes

---

## 🔄 Exercise Renumbering (from Old to New)

Exercises have been renumbered for beginner-friendly learning progression:

| New # | Topic | Old # | Why Moved |
|-------|-------|-------|-----------|
| Ex 1 | Inline chat | Was Ex 15 | UI fundamentals first! |
| Ex 2 | @terminal | Was Ex 14 | Learn interface early |
| Ex 3 | Models | Was Ex 16 | Understand options upfront |
| Ex 4 | /explain | Was Ex 1 | Now builds on UI knowledge |
| Ex 5 | Multi-file tracing | Was Ex 2 | Unchanged position |
| Ex 6 | Ask mode | Was Ex 3 | Unchanged position |
| Ex 7 | Agent + Sessions | Was Ex 4 | Unchanged position |
| Ex 8 | Plan mode | Was Ex 5 | Unchanged position |
| Ex 9 | Spec-Kit | Was Ex 12 | Moved up (core workflow!) |
| Ex 10 | Instruction files | Was Ex 6 | Team customization block |
| Ex 11 | Custom agents | Was Ex 7 | Team customization block |
| Ex 12 | Train agents | Was Ex 8 | Team customization block |
| Ex 13 | Prompt files | Was Ex 9 | Team customization block |
| Ex 14 | Library | Was Ex 10 | Team customization block |
| Ex 15 | Integration | Was Ex 11 | Team customization block |
| Ex 16 | CLI | Was Ex 13 | Advanced feature last |

**Why Renumbered?** Teaching inline chat at the END (old Ex 15) made no sense! Beginners need to know HOW to use Copilot (Ctrl+I, @terminal, models) BEFORE learning complex workflows.

---

## 📚 Additional Resources

- **Implementation Plan**: See root `/implementation_plan.md` for complete course structure
- **Speaker Notes**: See `/instructor_speaker_notes.md` for teaching scripts
- **Student Schedule**: See `/student_schedule.md` for timing and learning objectives
- **Quick Reference**: See `/quick_reference_card.md` for shortcuts cheat sheet

---

**Questions?** Check the instructor onboarding guide or ask in Teams!
