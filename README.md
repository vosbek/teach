# GitHub Copilot Training Course
**Comprehensive 4-Hour Class for Beginner Software Engineers**

A complete, ready-to-teach GitHub Copilot training course focused on working with legacy codebases. Includes all instructor materials, student materials, and 16 hands-on exercises.

---

## 📚 Course Overview

**Duration**: 4 hours (210 min instruction + 30 min breaks)  
**Target Audience**: Beginner software engineers with Copilot licensed  
**Format**: Live interactive class via Microsoft Teams  
**Focus**: Legacy codebase navigation and modernization

**What Makes This Course Different**:
- ✅ **UI-First Approach**: Teaches Ctrl+I and interface BEFORE complex workflows
- ✅ **Legacy Code Focus**: All exercises use realistic pre-built legacy codebases
- ✅ **Beginner-Friendly**: No assumptions about prior AI or Copilot experience
- ✅ **Fully Structured**: 16 detailed exercises with timing, starter code, and solutions

---

## 🎯 Module Structure (Beginner-Friendly Progression)

**Module 1: UI Fundamentals** (30 min) - Ex 1-3
- Master inline chat (Ctrl+I), @terminal, model selection
- Learn the interface BEFORE learning workflows

**Module 2: Understanding Legacy Code** (30 min) - Ex 4-6
- Use /explain, @workspace, Ask mode to navigate unfamiliar code

**Module 3: Core Workflows** (60 min) - Ex 7-9
- Agent mode for refactoring, Plan mode for strategy, Spec-Kit

**Module 4: Team Customization** (70 min) - Ex 10-16
- Instruction files, custom agents, prompt files, GitHub CLI

---

## 📁 Repository Structure

```
copilot/
├── README.md (this file)
├── student_schedule.md (student-facing class schedule)
├── quick_reference_card.md (one-page cheat sheet)
├── keyboard_shortcuts_guide.md (complete shortcuts reference)
│
├── instructor-materials/
│   ├── instructor_speaker_notes.md (complete teaching scripts - 1472 lines)
│   ├── implementation_plan.md (full course design plan)
│   ├── instructor_onboarding.md (how to prepare)
│   ├── verified_features.md (all Copilot features covered)
│   ├── agent_sessions_cli_guide.md (deep dive on Agent Sessions & CLI)
│   └── module_restructure_plan.md (why we renumbered exercises)
│
└── exercises/
    ├── README.md / LAB_EXERCISES_INDEX.md (exercise master index)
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

## 🚀 Quick Start

### For Instructors

**First Time Teaching**:
1. Read `instructor-materials/instructor_onboarding.md`
2. Review `instructor-materials/instructor_speaker_notes.md` (your teaching script)
3. Test all 16 exercises yourself (go through `exercises/README.md`)
4. Prepare demos from speaker notes

**Before Class**:
- Share this repository with students
- Test your Copilot setup
- Open Agent Sessions view in VS Code
- Have speaker notes visible

**During Class**:
- Follow `instructor_speaker_notes.md` timing
- Monitor Teams chat for questions
- Share discoveries after each exercise

### For Students

**Before Class**:
1. Install GitHub Copilot in VS Code
2. Clone this repository
3. Review `student_schedule.md` for timing
4. Print `quick_reference_card.md` (optional but helpful!)

**During Class**:
1. Follow along with instructor demos
2. Complete exercises in `exercises/` folder
3. Ask questions in Teams chat
4. Keep `quick_reference_card.md` visible

**After Class**:
- Review `keyboard_shortcuts_guide.md`
- Practice Ctrl+I daily
- Use reference materials

---

## 📖 Key Documents

### Student-Facing
- **`student_schedule.md`** - Class timing, breaks, exercise list
- **`quick_reference_card.md`** - One-page cheat sheet (print or keep visible)
- **`keyboard_shortcuts_guide.md`** - Complete shortcuts for all platforms
- **`exercises/README.md`** - All 16 exercises with instructions

### Instructor-Facing
- **`instructor_speaker_notes.md`** - MAIN TEACHING SCRIPT (1472 lines, word-for-word)
- **`implementation_plan.md`** - Complete course design and rationale
- **`instructor_onboarding.md`** - How to prepare for teaching
- **`verified_features.md`** - All Copilot features verified from official docs
- **`agent_sessions_cli_guide.md`** - Deep dive on Agent Sessions and GitHub CLI
- **`module_restructure_plan.md`** - Why exercises were renumbered (UI first!)

---

## ⏱️ Class Timing

| Module | Duration | Exercises | Topics |
|--------|----------|-----------|--------|
| Module 1 | 30 min | Ex 1-3 | UI: Ctrl+I, @terminal, models |
| **Break 1** | 10 min | - | - |
| Module 2 | 30 min | Ex 4-6 | /explain, @workspace, Ask mode |
| **Break 2** | 10 min | - | - |
| Module 3 | 60 min | Ex 7-9 | Agent, Plan, Spec-Kit |
| **Break 3** | 10 min | - | - |
| Module 4 | 70 min | Ex 10-16 | Team customization |
| Q&A | 10 min | - | - |
| **TOTAL** | **4 hours** | **16 exercises** | - |

---

## 🎓 Learning Philosophy

**Progressive Learning Model**:
1. **Module 1**: Learn HOW to use the tool (UI first!)
2. **Module 2**: Apply it to understand complex code
3. **Module 3**: Master powerful workflows (Agent, Plan)
4. **Module 4**: Scale to your entire team

**Why This Order?**
- You can't use advanced features if you don't know Ctrl+I exists!
- Teaching inline chat at Exercise 15 (old structure) was backwards
- Beginners need interface mastery BEFORE complex workflows

**Key Insight**: The old course taught tools in order of "complexity" - but that meant students struggled with the UI while trying to learn workflows. The new structure teaches the UI first, THEN builds up to complexity.

---

## 🔄 Course Restructuring (Important!)

**Exercises Have Been Renumbered** for beginner-friendly learning:

- **Old Exercise 15** (inline chat) → **NEW Exercise 1** ✅ (UI fundamentals!)
- **Old Exercise 14** (@terminal) → **NEW Exercise 2** ✅
- **Old Exercise 16** (models) → **NEW Exercise 3** ✅
- Old Exercises 1-3 → New Exercises 4-6 (understanding code)
- Old Exercises 4-5 → New Exercises 7-8 (workflows)
- Old Exercise 12 → New Exercise 9 (Spec-Kit is a core workflow!)
- Old Exercises 6-11, 13 → New Exercises 10-16 (team customization)

See `instructor-materials/module_restructure_plan.md` for complete mapping.

---

## 💡 Exercise Format

Each exercise includes:

- **README.md**: Student instructions with scenario, steps, success criteria
- **Starter Code**: Pre-built legacy code with intentional issues
- **SOLUTION_NOTES.md**: Instructor guide with expected discoveries, teaching tips, timing

**Philosophy**: Pre-built exercises mean students practice immediately instead of spending time setting up. All code is realistic legacy scenarios.

---

## 🛠️ Prerequisites

**Students Need**:
- VS Code installed
- GitHub Copilot extension installed and licensed
- Basic coding experience (any language)
- This repository cloned locally

**Instructors Need**:
- Everything students need, plus:
- Experience with legacy codebases
- Familiarity with GitHub Copilot (take the class yourself first!)
- Microsoft Teams for delivery

---

## 📚 Additional Resources

**Official Documentation**:
- [GitHub Copilot Docs](https://docs.github.com/en/copilot)
- [VS Code Copilot Guide](https://code.visualstudio.com/docs/copilot)
- [Copilot Tutorials](https://docs.github.com/en/copilot/using-github-copilot/getting-started-with-github-copilot)
- [Customization Library](https://docs.github.com/en/copilot/tutorials/customization-library)

**Free Training**:
- [Microsoft Learn - GitHub Copilot](https://learn.microsoft.com/en-us/training/github/copilot/)
- [GitHub Skills - Copilot](https://skills.github.com/)

---

## 🤝 Contributing

This course is a complete, ready-to-use package. If you teach it and find improvements:

1. Note what worked / didn't work
2. Update speaker notes with your findings
3. Share feedback with team
4. Iterate on exercises based on student confusion

**Common Customizations**:
- Adjust exercise timing based on your students
- Add domain-specific examples (healthcare, finance, etc.)
- Create additional exercises for specific needs
- Translate materials to other languages

---

## 📞 Support

**For Instructors**:
- Review `instructor_onboarding.md` first
- Check `instructor_speaker_notes.md` for teaching scripts
- Practice exercises yourself before teaching

**For Students**:
- During class: Ask in Teams chat
- After class: Review reference materials
- Stuck on exercise: Check SOLUTION_NOTES.md

---

## ✅ Ready to Teach?

1. ✅ Clone this repository
2. ✅ Read `instructor-materials/instructor_onboarding.md`
3. ✅ Practice all 16 exercises yourself
4. ✅ Open `instructor_speaker_notes.md` (your teaching script)
5. ✅ Schedule your class and share repo with students

**The course is complete and ready to go!** 🚀

---

## 📝 License & Attribution

Materials developed for internal training purposes. GitHub Copilot is a product of GitHub/Microsoft. All official documentation links point to GitHub's official resources.

---

**Last Updated**: 2025-11-30 (Post-restructuring for beginner-friendly flow)
