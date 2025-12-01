# GitHub Copilot Training - Implementation Plan (RESTRUCTURED)
## 4-Hour Comprehensive Class for Beginner Software Engineers

**Last Updated**: 2025-11-30  
**Target Audience**: Beginner software engineers working with legacy codebases  
**Total Duration**: 4 hours (210 min instruction + 30 min breaks)

---

## Class Specifications (Confirmed)

**Duration & Structure**:
- Total class time: 4 hours (240 minutes)
- Instruction time: 210 minutes
- Break time: 30 minutes (3 breaks × 10 minutes)
- **16 hands-on exercises** using pre-built legacy code examples

**Class Format**:
- **Interactive class via Microsoft Teams** (live instructor-led)
- **GitHub repository** with all materials (students clone before class)
- Students follow along in VS Code, share results in Teams chat
- No LMS, no GitHub Classroom, no formal tracking/grading
- Official documentation embedded throughout

**Why This Structure**:
- UI fundamentals FIRST (Module 1) - students can't use tools they don't understand
- Then understanding legacy code (Module 2)
- Then powerful workflows (Module 3)
- Finally team customization for scale (Module 4)

---

## Delivery Model

**Repository-Based Learning**:
- All materials in GitHub repository
- Students clone: `git clone <repo-url>`
- Exercises, solutions, templates all included
- Official docs linked inline

**Live Interactive Class**:
- Microsoft Teams for video/chat
- Instructor demonstrates in VS Code (screen share)
- Students practice immediately after each demo
- Share results in Teams chat
- Real-time Q&A

**No LMS Required**:
- Repository IS the course material
- No Blackboard, Canvas, Moodle
- No automated grading or forms
- Focus on learning, not tracking

---

## Course Structure Overview

**Total**: 4 hours = 240 minutes
- Module 1: 30 minutes (UI Fundamentals)
- Module 2: 30 minutes (Understanding Legacy Code)
- **BREAK 1** (10 min)
- Module 3: 60 minutes (Core Workflows)
- **BREAK 2** (10 min)
- Module 4: 70 minutes (Team Customization & Advanced)
- **BREAK 3** (10 min)
- Final Q&A: 10 minutes
- Buffer: 10 minutes

**Philosophy**:
- Teach the UI before the workflows
- Understand code before changing it
- Master core features before customizing
- Learn individually, then scale to teams

---

## Module 1: Copilot Fundamentals & UI Mastery (30 minutes)

**⭐ WHY FIRST**: Beginners need to know HOW to interact with Copilot before learning complex workflows!

**Scenario**: First hour with Copilot. Learn the interface, the shortcuts, and how to get unstuck fast.

**Learning Objectives**:
- Master inline chat (Ctrl+I) - the #1 most-used Copilot feature
- Use @terminal for quick command help without leaving VS Code
- Understand which AI model to use for different tasks
- Know when to use panel chat vs inline chat
- Recognize basic context variables (@workspace, #file)

**Session Flow**:

**1. Welcome & Copilot Overview** (5 min)
   - What is GitHub Copilot? AI pair programmer
   - Two interfaces: Inline chat (in editor) and Panel chat (sidebar)
   - This module: Learn the UI, then use it for real work
   - 📚 [Getting Started](https://docs.github.com/en/copilot/using-github-copilot/getting-started-with-github-copilot)

**2. Inline Chat - The Fastest Way to Improve Code** (8 min)
   - **Demo** (3 min): 
     - Select code → Ctrl+I (Cmd+I) → "Add error handling" → Accept
     - Show speed compared to panel chat
     - Multiple quick edits in succession
     - 📚 [Inline Chat](https://code.visualstudio.com/docs/copilot/copilot-chat#_inline-chat)
   - **Practice** (4 min): **Exercise 1** - "Quick Code Improvements"
     - 3 legacy functions need: validation, docs, error handling
     - Use Ctrl+I for each (not panel chat!)
   - **Share** (1 min): How much faster than panel chat?

**3. @terminal Participant - Terminal Help Without Leaving VS Code** (5 min)
   - **Demo** (2 min):
     - Open chat, type `@terminal how do I undo my last commit?`
     - `@terminal Find files larger than 10MB`
     - Show OS-aware responses (Windows vs Mac/Linux)
     - 📚 [Terminal Participant](https://code.visualstudio.com/docs/copilot/copilot-chat#_terminal)
   - **Practice** (3 min): **Exercise 2** - "Terminal Command Help"
     - 4 scenarios: git, file operations, process management, npm
     - Use @terminal for each

**4. Model Selection - Choose the Right AI** (8 min)
   - **Demo** (3 min):
     - Show model dropdown (Claude, GPT, Gemini)
     - Claude for complex refactoring (demo class restructure)
     - GPT-4o for speed (demo quick docs)
     - Gemini for huge files (demo 500-line analysis)
   - **Practice** (4 min): **Exercise 3** - "Model Comparison"
     - Task A: Complex refactor → use Claude
     - Task B: Quick docs → use GPT
     - Task C: Analyze large file → use Gemini
   - **Share** (1 min): Notice speed vs quality differences?

**5. Panel Chat vs Inline Chat** (4 min)
   - When to use each:
     - **Inline (Ctrl+I)**: Quick edits, "add X to this function"
     - **Panel (Ctrl+Shift+I)**: Understanding, questions, discussions
   - Context variables quick intro:
     - `@workspace` - ask about project
     - `#file` - reference specific file
     - `/explain` - understand code
   - **No exercise** - covered in Module 2

**Key Takeaways**:
- Ctrl+I is your best friend (use it 50x per day!)
- @terminal saves window switching
- Switch models based on task
- Inline for edits, panel for understanding

---

## Module 2: Understanding Legacy Code (30 minutes)

**Scenario**: First day on team. Unfamiliar 5-year-old codebase. Need to understand before changing.

**Learning Objectives**:
- Use `/explain` to understand complex legacy code
- Navigate multi-file architectures with `@workspace` and `#file`
- Ask quick questions with Ask mode
- Know when understanding is needed vs action

**Session Flow**:

**1. Understanding Code with `/explain`** (10 min)
   - **Demo** (3 min):
     - Legacy payment processor with callback hell
     - Select function → `/explain`
     - Ask follow-ups: "What are edge cases?", "Security issues?"
     - 📚 [Explain Command](https://code.visualstudio.com/docs/copilot/copilot-chat#_explain-this)
   - **Practice** (5 min): **Exercise 4** - "Deep Dive with /explain"
     - 3 payment functions with hidden bugs
     - Use /explain, identify security/logic issues
   - **Share** (2 min): Biggest bug found?

**2. Multi-File Navigation** (12 min)
   - **Demo** (4 min):
     - User registration system (5 files)
     - `@workspace "How does user registration work?"`
     - `#file:validators.js "What validations run?"`
     - Following function calls across files
     - 📚 [Chat Context](https://code.visualstudio.com/docs/copilot/copilot-chat#_chat-context)
   - **Practice** (6 min): **Exercise 5** - "Multi-File Tracing"
     - Map complete registration flow (5 files)
     - Find: where password hashed, email sent, validation logic
   - **Share** (2 min): Architecture discoveries?

**3. Ask Mode Basics** (6 min)
   - **Demo** (2 min):
     - Switch to Ask mode
     - Quick questions: "What's this regex?", "How does reduce work?"
     - Show: Ask gives explanation, doesn't change code
     - 📚 [Ask Mode](https://code.visualstudio.com/docs/copilot/copilot-chat#_chat-modes)
   - **Practice** (3 min): **Exercise 6** - "Ask Mode Quick Questions"
     - 6 rapid-fire code questions
     - Stay in Ask mode throughout
   - **Share** (1 min): Faster than Google?

**4. Preview: Agent & Plan Modes** (2 min)
   - Coming in Module 3: Agent (does work), Plan (creates strategy)
   - Ask = understand, Agent = do, Plan = strategize

**Key Takeaways**:
- /explain when confused by legacy code
- @workspace for "big picture" architecture questions
- #file for specific file questions
- Ask mode for quick understanding
- Always understand BEFORE changing

---

## Module 3: Core Workflows - Agent & Plan Modes (60 minutes)

**⭐ CRITICAL**: The most powerful Copilot features - learn these before customization!

**Scenario**: You understand the code. Now automate refactors and plan migrations.

**Learning Objectives**:
- Delegate multi-step refactoring to Agent mode
- Monitor Agent progress with Agent Sessions view
- Use Plan mode for migration strategies
- Apply Spec-Kit for requirements-driven development
- Know when to use Agent vs Plan vs Ask

**Session Flow**:

**1. Agent Mode Deep Dive** (22 min)
   - **Demo** (7 min):
     - Callback hell → async/await conversion
     - Switch to Agent mode
     - Give task, watch Agent work
     - **Agent Sessions view** - monitor progress
     - Pause mid-work, give feedback, resume
     - 📚 [Agent Mode](https://code.visualstudio.com/docs/copilot/copilot-chat#_agent-mode)
   - **Practice** (12 min): **Exercise 7** - "Agent Mode with Sessions Tracking"
     - Convert nested callbacks to async/await
     - Watch Agent Sessions view
     - Pause at 50%, review changes
     - Give feedback, resume
   - **Share** (3 min): How many steps did Agent take?

**2. Plan Mode for Strategy** (20 min)
   - **Demo** (8 min):
     - Legacy SOAP API → REST migration
     - Switch to Plan mode
     - Plan asks clarifying questions
     - Generates phased migration plan
     - Review risks, timelines, rollback
     - 📚 [Plan Mode](https://code.visualstudio.com/docs/copilot/copilot-chat#_plan-mode)
   - **Practice** (10 min): **Exercise 8** - "Plan SOAP→REST Migration"
     - Give Plan the requirement
     - Answer its questions
     - Review generated plan
     - Identify 3 implementation risks
   - **Share** (2 min): Would you trust this plan?

**3. Spec-Kit for Requirements** (16 min)
   - **Demo** (6 min):
     - OAuth2 migration requirement
     - Write specification (current → target → requirements)
     - Use Plan mode to generate implementation plan
     - Review phases, dependencies, risks
     - 📚 [Spec-Kit Docs](https://github.com/github/spec-kit)
   - **Practice** (8 min): **Exercise 9** - "Spec-Kit OAuth2 Migration"
     - Read current auth system problems
     - Write migration specification
     - Generate plan with Plan mode
     - Identify rollback strategy
   - **Share** (2 min): Biggest risk identified?

**4. When to Use Which Mode** (2 min)
   - **Ask Mode**: "What does this do?" (understanding)
   - **Agent Mode**: "Convert this to async/await" (doing work)
   - **Plan Mode**: "Migrate our auth system" (strategy)
   - Choose based on need: understand, do, or plan

**Key Takeaways**:
- Agent mode = delegate multi-step work
- Watch Agent Sessions to monitor progress
- Plan mode = think before coding
- Spec-Kit = requirements → implementation
- Right mode for right task

---

## Module 4: Team Customization & Advanced Features (70 minutes)

**Scenario**: Individual productivity mastered. Now scale Copilot across your entire team.

**Learning Objectives**:
- Create instruction files for team-wide standards
- Build custom agents for specialized tasks
- Train agents on project-specific code
- Create reusable prompt files
- Use Customization Library for pre-built solutions
- Integrate GitHub CLI Copilot into terminal workflows

**Session Flow**:

**1. Instruction Files - Team Standards** (12 min)
   - **Demo** (4 min):
     - Create `.github/copilot-instructions.md`
     - Define team standards (naming, async, security, docs)
     - Test: Generate code, see it follow standards
     - 📚 [Instruction Files](https://docs.github.com/en/copilot/customizing-copilot/adding-custom-instructions-for-github-copilot)
   - **Practice** (6 min): **Exercise 10** - "Create Instruction File"
     - Write team coding standards
     - Cover: naming, async patterns, security, docs, testing
     - Test by generating code
   - **Share** (2 min): Did Copilot follow your rules?

**2. Custom Agents** (18 min)
   - **Demo** (6 min):
     - Create `.github/agents/legacy-reviewer.agent.md`
     - Define agent's expertise (legacy patterns, security, performance)
     - Test: Agent reviews code with specific feedback
     - 📚 [Custom Agents](https://docs.github.com/en/copilot/customizing-copilot/creating-a-custom-agent-for-github-copilot)
   - **Practice** (10 min): **Exercise 11** - "Custom Agent from Template"
     - Use provided template (Legacy Reviewer, Security Auditor, etc.)
     - Customize for your focus areas
     - Test on messy legacy code
   - **Share** (2 min): What issues did your agent find?

**3. Train Agents on Your Codebase** (10 min)
   - **Demo** (3 min):
     - Custom agent (generic) → trained agent (project-aware)
     - `@workspace Analyze our auth flow. Learn it.`
     - `@workspace Learn our payment architecture`
     - Re-test: Agent now gives project-specific feedback
   - **Practice** (6 min): **Exercise 12** - "Train Agent on Codebase"
     - Train your agent on e-commerce legacy system
     - Teach it auth, payment, inventory patterns
     - Test: Does feedback reference YOUR architecture?
   - **Share** (1 min): Difference before/after training?

**4. Prompt Files - Reusable Commands** (7 min)
   - **Demo** (2 min):
     - Create `.github/prompts/migrate-callback.prompt.md`
     - Define task: callback → async/await with standards
     - Use: Type `/migrate-callback` in chat
     - 📚 [Prompt Files](https://docs.github.com/en/copilot/customizing-copilot/creating-a-prompt-file)
   - **Practice** (4 min): **Exercise 13** - "Create Prompt File"
     - Create `/migrate-callback` prompt
     - Test on provided callback code
     - Verify consistent output
   - **Share** (1 min): Will your team use this?

**5. Customization Library + Integration** (8 min)
   - **Demo** (3 min):
     - Browse Customization Library
     - Install pre-built agent (Security Reviewer)
     - Show: Don't reinvent the wheel
     - 📚 [Customization Library](https://docs.github.com/en/copilot/tutorials/customization-library)
   - **Practice** (2 min): **Exercise 14** - "Use Customization Library"
     - Install ONE pre-built agent
     - Test it on your code
   - **Practice** (2 min): **Exercise 15** - "Integrated Refactoring"
     - Use instruction file + custom agent + prompt together
     - Refactor messy legacy function
     - See all 3 systems work in harmony
   - **Share** (1 min): The power of integration?

**6. GitHub CLI Copilot** (10 min)
   - **Demo** (4 min):
     - Install: `gh extension install github/gh-copilot`
     - Terminal workflow: `gh copilot` interactive session
     - Generate shell commands
     - GitHub operations from terminal
     - 📚 [GitHub CLI Copilot](https://docs.github.com/en/copilot/github-copilot-in-the-cli)
   - **Practice** (5 min): **Exercise 16** - "CLI Copilot Workflow"
     - Ask about project files
     - Generate git/grep commands
     - Execute generated commands
   - **Share** (1 min): Terminal-native workflows useful?

**7. Advanced Model Strategies** (5 min - covered in Module 1 Exercise 3, just recap)
   - Recap from Module 1
   - When teams should standardize on models
   - Cost/performance trade-offs

**Key Takeaways**:
- Instruction files = team-wide Copilot standards
- Custom agents = specialized AI teammates
- Train agents on YOUR codebase for better results
- Prompt files = reusable team workflows
- Customization Library = don't rebuild what exists
- Integration = all systems working together

---

## Exercise Summary (Renumbered for New Flow)

**Module 1: UI Fundamentals** (3 exercises, 12 min practice)
- Exercise 1: Inline chat quick improvements (4 min)
- Exercise 2: @terminal command help (3 min)
- Exercise 3: Model comparison (Claude/GPT/Gemini) (4 min)

**Module 2: Understanding Legacy Code** (3 exercises, 14 min practice)
- Exercise 4: /explain deep dive on payment processor (5 min)
- Exercise 5: Multi-file tracing (6 min)
- Exercise 6: Ask mode quick questions (3 min)

**Module 3: Core Workflows** (3 exercises, 30 min practice)
- Exercise 7: Agent mode with Sessions tracking (12 min)
- Exercise 8: Plan SOAP→REST migration (10 min)
- Exercise 9: Spec-Kit OAuth2 migration (8 min)

**Module 4: Team Customization** (7 exercises, 36 min practice)
- Exercise 10: Create instruction file (6 min)
- Exercise 11: Custom agent from template (10 min)
- Exercise 12: Train agent on codebase (6 min)
- Exercise 13: Create prompt file (4 min)
- Exercise 14: Use Customization Library (2 min)
- Exercise 15: Integrated refactoring (2 min)
- Exercise 16: GitHub CLI Copilot (5 min)

**Total**: 16 exercises, 92 minutes hands-on practice

---

## Verification Plan

**Automated Testing**:
- All exercise starter code runs without errors
- Solution code matches expected outcomes
- Links to official docs are valid

**Manual Verification**:
- Instructor dry-run entire 4-hour class
- Validate exercise timings with real students
- Confirm all Copilot features work as documented

**Success Metrics**:
- Students complete 90%+ of exercises
- Post-class survey: 8+ satisfaction rating
- Students use inline chat, modes, and customization daily

---

## Resources & Links

All embedded throughout modules. Key starting points:

**Essential Starter Resources**:
- 📚 [GitHub Copilot Quickstart](https://docs.github.com/en/copilot/quickstart)
- 📚 [Copilot Tutorials](https://docs.github.com/en/copilot/using-github-copilot/getting-started-with-github-copilot)
- 📚 [Mastering GitHub Copilot (Free Course)](https://github.com/microsoft/Mastering-GitHub-Copilot-for-Paired-Programming)
- 📚 [Awesome Copilot Resources](https://github.com/jmatthiesen/awesome-copilot)
