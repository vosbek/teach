# Instructor Speaker Notes - GitHub Copilot Training
## Complete Teaching Guide (RESTRUCTURED - Beginner-Friendly Flow)

**Class Duration**: 4 hours total (210 min instruction + 30 min breaks)  
**Format**: Live interactive via Microsoft Teams + VS Code demonstrations  
**Students**: Beginners with Copilot installed, minimal prior experience

---

## Pre-Class Checklist (30 minutes before)

- [ ] Test your Copilot is active (check VS Code status bar)
- [ ] Open Agent Sessions view (pin it visible)
- [ ] Test GitHub CLI Copilot (`gh copilot --version`)
- [ ] Have all demo files ready in VS Code
- [ ] Start Teams meeting 10 min early
- [ ] Post repository link in Teams chat
- [ ] Test screen share (can students see clearly?)
- [ ] Have `instructor_speaker_notes.md` open (this file!)
- [ ] Water/coffee ready ☕

---

## **MODULE 1: Copilot Fundamentals & UI Mastery** (30 minutes)

**PHILOSOPHY**: Teach HOW to use Copilot BEFORE teaching WHAT to use it for!

**Module Goal**: Students master the interface - inline chat, @terminal, model picker - and can get unstuck immediately.

**Why This First**: You can't teach advanced workflows if students don't know Ctrl+I exists!

---

### **1. Welcome & Copilot Overview** (5 min) ⏱️

**What to Say**:
> "Welcome! Over the next 4 hours, you'll learn GitHub Copilot - an AI pair programmer that will 10x your productivity. But first, we need to learn the interface itself. Think of this like learning your new car's dashboard before driving on the highway."

**Key Points to Cover**:
- "Copilot has TWO interfaces":
  - **Inline chat** (Ctrl+I / Cmd+I) - appears right in your editor
  - **Panel chat** (Ctrl+Shift+I / Cmd+Shift+I) - sidebar panel
- "This module: Master the UI first, then we'll use it for real work"
- Show status bar: "Always check - green checkmark means Copilot is active"

**Demo** (2 min):
1. Show inline chat: Select a line → Ctrl+I → type "explain this" → Enter
2. Show panel chat: Ctrl+Shift+I → chat opens in sidebar
3. Point out: "Two different interfaces, different use cases"

**Share Link**:
📚 Paste in chat: https://docs.github.com/en/copilot/using-github-copilot/getting-started-with-github-copilot

**Teaching Tip**: 
- Many students will try to use panel chat for everything
- Emphasize: "Inline chat will become your muscle memory - we'll practice it first!"

---

### **2. Inline Chat - The Fastest Way to Improve Code** (8 min) ⏱️

**What to Say**:
> "Inline chat is THE most-used Copilot feature. It's like having a code editor that speaks English. Select code, hit Ctrl+I, tell it what you want, done. Let me show you why this is magic."

**Demo** (3 min):
1. Open `demo-inline-chat.js` (or any messy function)
2. **Select function** → **Ctrl+I** (Cmd+I on Mac)
3. Type: `"Add input validation"`
4. Hit Enter
5. Watch diff appear inline
6. Click **Accept**
7. Show: "That took 5 seconds. Writing that by hand? 5 minutes."

8. Do it again immediately:
   - Select same function → Ctrl+I
   - Type: `"Add JSDoc comments"`
   - Accept
9. Say: "See how fast we're iterating? This is the workflow."

10. Compare to panel chat:
    - Ctrl+Shift+I (open panel)
    - "Generate input validation for this function"
    - Copy code
    - Paste into editor
    - Say: "This is slower! Inline chat is faster for edits."

**Share Link**:
📚 https://code.visualstudio.com/docs/copilot/copilot-chat#_inline-chat

**Exercise 1: Quick Code Improvements** (4 min):

**Setup**:
> "Open `exercises/module-1-ui-fundamentals/exercise-1-inline-chat/needs-fixes.js`. You have 3 functions that need improvements. Use ONLY Ctrl+I for each (no panel chat!)."

**Instructions** (paste in chat):
```
Exercise 1 (4 min):
- Function 1 (calculateTax): Ctrl+I → "Add JSDoc and input validation"
- Function 2 (processRefund): Ctrl+I → "Add try/catch error handling"
- Function 3 (formatAddress): Ctrl+I → "Handle null/undefined inputs"  
Timer starts NOW!
```

**While They Practice**:
- Monitor Teams chat for questions
- Walk around (virtually) - "How's it going?"
- At 2 min: "You should be on Function 2 by now"
- At 3:30: "Wrap up whatever function you're on"

**Share** (1 min):
> "Who found Ctrl+I faster than expected? Type in chat your biggest surprise."

**Common Questions**:
- Q: "Can I undo if I don't like it?" 
  - A: "Yes! Ctrl+Z. It's just normal undo."
- Q: "What if it doesn't understand my prompt?"
  - A: "Be more specific. Instead of 'improve this', say 'add error handling'."

**Teaching Tip**: 
- Students will forget Ctrl+I and use panel chat - gently redirect
- "Great! Now try that same thing with Ctrl+I instead - feel the speed difference"

---

### **3. @terminal Participant - Terminal Help Without Leaving VS Code** (5 min) ⏱️

**What to Say**:
> "How many times have you googled 'git undo commit' or 'how to find large files'? With @terminal, ask Copilot right in VS Code. No browser switching."

**Demo** (2 min):
1. Open Copilot Chat panel (Ctrl+Shift+I)
2. Type: `@terminal How do I undo my last commit but keep my changes?`
3. Read response aloud:
   ```bash
   git reset --soft HEAD~1
   ```
4. Say: "See? Instant answer. Let's try another:"
5. Type: `@terminal Find all files larger than 10MB`
6. Read response:
   ```bash
   find . -type f -size +10M
   ```
7. Say: "OS-aware too - gives PowerShell on Windows, bash on Mac/Linux."

**Share Link**:
📚 https://code.visualstudio.com/docs/copilot/copilot-chat#_terminal

**Exercise 2: Terminal Command Help** (3 min):

**Instructions** (paste in chat):
```
Exercise 2 (3 min):
Use @terminal in chat for each:
1. @terminal How do I reset my local branch to match remote?
2. @terminal Find all .js files and count lines of code
3. @terminal What process is using port 3000?
4. @terminal How do I completely reinstall node_modules?
Timer starts NOW!
```

**Teaching Tip**:
- Students might forget the `@` - remind them: "@terminal tells Copilot you want shell commands"
- This is MUCH faster than Googling and parsing Stack Overflow

---

### **4. Model Selection - Choose the Right AI** (8 min) ⏱️

**What to Say**:
> "Copilot gives you multiple AI models. Think of them like tools: Claude is your detail-oriented architect, GPT is your speedy generalist, Gemini handles huge contexts. Let's learn when to use each."

**Demo** (3 min):

**Show the model dropdown**:
1. Open panel chat
2. Point to model selector dropdown (top of chat)
3. Show available models: Claude 3.5 Sonnet, GPT-4o, Gemini 1.5 Pro

**Task A - Complex Refactoring with Claude**:
1. Open messy god class (UserManager.js or similar)
2. Switch to **Claude 3.5 Sonnet**
3. Select all → prompt: "Refactor to follow SOLID principles"
4. Say: "Watch how thorough Claude is..." (read response aloud)
5. Point out: "Claude gives architectural reasoning, not just code"

**Task B - Quick Docs with GPT**:
1. Open simple function
2. Switch to **GPT-4o**
3. Prompt: "Generate API documentation"
4. Say: "Notice how FAST that was? GPT trades some depth for speed."

**Task C - Huge File with Gemini** (if time):
1. Open 300+ line legacy file
2. Switch to **Gemini 1.5 Pro**
3. Select ALL → "Analyze this entire file for security issues"
4. Say: "Gemini can handle massive context windows"

**Model Selection Guide** (paste in chat):
```
When to use which model:
- Claude 3.5: Complex refactoring, architecture, deep reasoning
- GPT-4o: Speed, documentation, general tasks
- Gemini 1.5 Pro: Very large files (500+ lines), huge context needed
```

**Exercise 3: Model Comparison** (4 min):

**Instructions** (paste in chat):
```
Exercise 3 (4 min):
Open exercises/module-1-ui-fundamentals/exercise-3-model-selection/

Task A: task1-complex-refactor.js
  - Switch to Claude 3.5 Sonnet
  - Ask it to refactor for SOLID principles

Task B: task2-quick-docs.js
  - Switch to GPT-4o
  - Generate comprehensive docs (notice the speed!)

Task C: task3-huge-file.js (if time)
  - Switch to Gemini 1.5 Pro
  - Analyze entire file
```

**Share** (1 min):
> "Did you notice speed vs detail differences? When would you use Claude vs GPT?"

**Teaching Tip**:
- Students will stick with one model - encourage switching
- "Most people default to GPT. Try Claude next time you refactor!"

---

### **5. Panel Chat vs Inline Chat** (4 min) ⏱️

**What to Say**:
> "You've now used both interfaces. Let's clarify when to use each."

**Comparison Table** (show on screen or paste in chat):
```
INLINE CHAT (Ctrl+I):
✅ Quick edits ("add error handling")
✅ Refactoring selected code
✅ Adding docs/comments
✅ Fast iterations
❌ Don't use for understanding/questions

PANEL CHAT (Ctrl+Shift+I):
✅ Understanding code (/explain)
✅ Asking questions  
✅ Longer conversations
✅ Using @ participants
❌ Don't use for quick edits (slower!)
```

**Context Variables Quick Intro** (1 min):
- Show: `@workspace` - asks about entire project
- Show: `#file:filename.js` - references specific file  
- Show: `/explain` - understands code
- Say: "We'll practice these in Module 2. Just know they exist."

**No Exercise** - covered in Module 2

**Module 1 Wrap-Up** (0 min - built into this section):

**What to Say**:
> "Great! You now know the UI. Ctrl+I will become muscle memory. @terminal saves you from Googling. Models matter. Next module: We'll use these tools to understand unfamiliar legacy code."

**Key Takeaways** (say aloud):
- "Ctrl+I is your best friend - use it 50x per day"
- "@terminal for any shell command you can't remember"  
- "Switch models: Claude for complexity, GPT for speed"
- "Inline for edits, panel for understanding"

---

## **⏸️ BREAK 1** (10 minutes)

**What to Say**:
> "10-minute break! Stretch, grab water. We start Module 2 at [TIME]. Stay in Teams - I'll be here for questions."

**During Break**:
- Stay online for stragglers with questions
- Check: Did exercises work? Any tech issues?
- Prep Module 2 demos

---

## **MODULE 2: Understanding Legacy Code** (30 minutes)

**Module Goal**: Navigate and understand unfamiliar codebases without documentation.

**Scenario**: First day on team. 5-year-old code, no docs, need to add features.

---

### **1. Understanding Code with /explain** (10 min) ⏱️

**What to Say**:
> "You join a team. The code is a mystery. No documentation. Original developer left 2 years ago. Your first tool: /explain. It's like having a senior developer who actually read all the code."

**Demo** (3 min):
1. Open `payment-processor.js` (messy legacy function)
2. Select the first function (processPayment)
3. In panel chat, type: `/explain`
4. **Read the response aloud** - very important!
5. Say: "See? It broke down the logic, found the edge cases."

6. Ask follow-up:
   - Type: "What are the security issues in this function?"
   - Read response aloud
7. Say: "It found SQL injection risk, logging sensitive data, hardcoded secrets!"

8. One more follow-up:
   - "Why was this approach used?"
   - Read response (might explain callback pattern, legacy reasons)

**Key Teaching Point**:
> "/explain isn't just 'what does this do' - it's 'what could go wrong', 'why was it done this way', 'where are the bugs'."

**Exercise 4: Deep Dive with /explain** (5 min):

**Instructions** (paste in chat):
```
Exercise 4 (5 min):
Open exercises/module-2-understanding-code/exercise-4-payment-processor/payment-processor.js

Use /explain on ALL 3 functions:
- Function 1 (processPayment): /explain, then ask about security
- Function 2 (refundPayment): /explain, then ask about edge cases  
- Function 3 (generatePaymentReport): /explain, then ask what could fail

For each: Read explanation, ask ONE follow-up question
```

**While They Practice**:
- Monitor chat for "I found XYZ bug!" responses
- Encourage sharing discoveries
- At 2:30: "You should be on Function 2"

**Share** (2 min):
> "Drop in chat: What's the BIGGEST bug or security issue you found?"

**Expected Discoveries** (don't tell them, let them find):
- Function 1: Logs full credit card, SQL injection, no timeout
- Function 2: Refund can succeed but DB update fail (money lost!)
- Function 3: SQL injection, division by zero if no sales

**Teaching Tip**:
- Students might just read Copilot's response and move on
- Encourage: "Ask it WHY. Ask for edge cases. Have a conversation!"

---

### **2. Multi-File Navigation with @workspace and #file** (12 min) ⏱️

**What to Say**:
> "Real codebases aren't one file. You have routes, controllers, services, models... How do you trace a feature across 5 files? @workspace is your map."

**Demo** (4 min):
1. Show user registration folder (5 files: routes, middleware, services, models, utils)
2. In panel chat: `@workspace "How does user registration work?"`
3. **Read response aloud** - Copilot will identify all 5 files
4. Say: "It gave us the big picture. Now let's zoom in."

5. Type: `#file:validators.js "What validations are performed?"`
6. Read response (email regex, password rules, etc.)
7. Say: "See? @workspace for overview, #file for specifics."

8. Trace a function call:
   - Type: `#file:user-service.js "Where is createUser called from?"`
   - Should point back to routes/register.js

**Why This Matters**:
> "Without AI, you'd spend 30 minutes grep-ing and clicking through files. With @workspace, 30 seconds."

**Exercise 5: Multi-File Tracing** (6 min):

**Instructions** (paste in chat):
```
Exercise 5 (6 min):
Open exercises/module-2-understanding-code/exercise-5-user-registration/

Your task: Map the COMPLETE registration flow across 5 files

Use:
1. @workspace "How does user registration work?" (big picture)
2. #file:validators.js "What validations run?"
3. #file:user-service.js "Where is password hashed?"
4. #file:user-model.js "What gets saved to database?"
5. @workspace "Show all files that send emails"

Draw a simple flow diagram in your notes
```

**While They Practice**:
- Some students will skip @workspace and just read code manually - redirect them
- "Great detective work! But try asking @workspace first - see the difference?"

**Share** (2 min):
> "How many files were involved? (Should be 5) What surprised you about the architecture?"

**Common Discoveries**:
- Password hashed in service layer (good!)
- Email sent asynchronously (doesn't block registration)
- Validation before service layer (layered architecture)

**Teaching Tip**:
- "@workspace sees ALL files. It's like asking an architect vs a single developer."

---

### **3. Ask Mode Basics** (6 min) ⏱️

**What to Say**:
> "Sometimes you don't need code changes. You just need answers. Ask mode is your 'explain but don't touch' button."

**Demo** (2 min):
1. Switch to **Ask mode** (show dropdown in chat)
2. Copy a regex pattern: `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/`
3. Ask: "What does this regex match?"
4. Read response aloud (password validation rules)
5. Say: "Ask mode gives understanding. It won't change your code."

6. Try another:
   - "What's the difference between Promise.all and Promise.allSettled?"
   - Read response
7. Say: "It's like Stack Overflow, but instant and context-aware."

**Exercise 6: Ask Mode Quick Questions** (3 min):

**Instructions** (paste in chat):
```
Exercise 6 (3 min):
Open exercises/module-2-understanding-code/exercise-6-ask-mode/README.md

Stay in ASK MODE throughout!
Answer these 6 code questions (use the code snippets in README):
1. "What does this regex pattern match?"
2. "What's wrong with this async function?"
3. "How does reduce work in this example?"
4. "Explain how this closure works"
5. "What happens if api2() fails in Promise.all?"
6. "What does this SQL query return?"

Rapid-fire! Type questions, get answers.
```

**Share** (1 min):
> "Was this faster than Googling? Will you use Ask mode tomorrow?"

**Teaching Tip**:
- Students will try to use Agent mode for questions - redirect
- "Agent does work. Ask just answers. Use Ask here!"

---

### **4. Preview: Agent & Plan Modes** (2 min) ⏱️

**What to Say**:
> "Quick preview of what's coming in Module 3. We have 3 modes total:"

**Mode Comparison** (paste in chat or show):
```
ASK MODE: "What does this do?" → Explanation (no changes)
AGENT MODE: "Convert this to async/await" → Does the work
PLAN MODE: "Migrate our auth system" → Creates strategy

Think: Understand, Do, Strategize
```

Say: "You'll master Agent & Plan in Module 3. They're powerful!"

**Module 2 Wrap-Up**:

**Key Takeaways** (say aloud):
- "/explain when confused - it finds bugs you'd miss"
- "@workspace for architecture, #file for specifics"
- "Ask mode for understanding, not for doing"
- "Always understand BEFORE changing code"

---

## **MODULE 3: Core Workflows - Agent & Plan Modes** (60 minutes)

**Module Goal**: Delegate multi-step work and plan complex migrations before coding.

**Why Critical**: These are the MOST POWERFUL Copilot features!

---

### **1. Agent Mode Deep Dive** (22 min) ⏱️

**What to Say**:
> "Agent mode is where Copilot gets REALLY powerful. You delegate entire tasks. It works while you watch. You give feedback. It's like having a junior developer who never gets tired."

**Demo** (7 min):

**Setup**:
1. Open `callback-hell-auth.js` (nested callbacks)
2. Show Agent Sessions view (View → Chat → Show Agent Sessions)
3. Keep it pinned and visible!

**Switch to Agent Mode**:
1. Select dropdown in chat → **Agent**
2. **Give the task**:
   ```
   Convert all callback-based functions in this file to async/await. Add proper error handling with try/catch blocks. Preserve all existing functionality.
   ```
3. Hit Enter

**Narrate as Agent works** (THIS IS KEY!):
- "Watch the Agent Sessions view - see it breaking down the task?"
- "Step 1: Analyzing callback patterns..."
- "Step 2: Converting loginUser function..."
- "It's working through each function systematically"

**Pause mid-work** (when ~50% done):
4. Click **Pause** button in Agent Sessions
5. Say: "We can pause anytime! Let's review what it's done"
6. Open the file, show changes made so far
7. Say: "Looks good so far. I want it to also add JSDoc comments."

**Give feedback**:
8. In chat (Agent still paused): "Also add JSDoc comments to all converted async functions with @async tag and parameter descriptions"
9. Click **Resume**
10. Watch it incorporate feedback

**When complete**:
11. Click on session in Agent Sessions view
12. Show: "Complete log of what it did, step by step"
13. Review final changes in file

**Key Points to Emphasize**:
> "You're not blindly trusting. You're monitoring, pausing, giving feedback. This is collaborative AI development!"

**Exercise 7: Agent Mode with Sessions Tracking** (12 min):

**Instructions** (paste in chat):
```
Exercise 7 (12 min):
Open exercises/module-3-core-workflows/exercise-7-agent-refactor/callback-hell-auth.js

1. Open Agent Sessions view (pin it visible!)
2. Switch to AGENT mode
3. Give task: "Convert callbacks to async/await with try/catch error handling"
4. Watch Agent Sessions view as it works
5. At ~50% progress: Click PAUSE
6. Review changes made so far
7. Give feedback: "Also add JSDoc comments with @async tag"
8. RESUME and let it finish
9. Review complete session log

This is hands-on practice delegating to AI!
```

**While They Practice**:
- Watch for students who can't find Agent Sessions view
  - Help: Command Palette → "Chat: Show Agent Sessions"
- Common issue: They don't pause - encourage it!
  - "Pause around the 3-minute mark - see what Agent's done so far"

**Share** (3 min):
> "How many steps did Agent take? Did it preserve all functionality? Would you trust it for production?"

**Common Student Reactions**:
- "It's working while I just watch!" ✅ Exactly!
- "Can I undo if it messes up?" → Yes, it's just code changes, Ctrl+Z
- "How does it know the file structure?" → It analyzes before starting

**Teaching Tip**:
- Agent mode is intimidating at first - normalize pausing and reviewing
- "You're the architect. Agent is the implementer. You stay in control!"

---

### **2. Plan Mode for Strategy** (20 min) ⏱️

**What to Say**:
> "Imagine migrating a SOAP API to REST. You could just start coding... and make a mess. Or you could PLAN first. Plan mode creates a strategy before line one of code is written."

**Demo** (8 min):

**Setup**:
1. Open `current-soap-api.md` (shows 10 SOAP endpoints)
2. Say: "We need to migrate this to REST. Let's ask Plan mode for a strategy."

**Switch to Plan Mode**:
3. Dropdown → **Plan**  
4. **Give objective**:
   ```
   Plan: Migrate our SOAP order management API to REST. We have 10 SOAP endpoints and 100+ existing clients. Need a migration strategy that minimizes risk and allows gradual transition.
   ```
5. Hit Enter

**Plan will ask clarifying questions** (answer them!):
- Q: "What's your timeline?" → A: "6 months"
- Q: "Can SOAP and REST coexist?" → A: "Yes, for migration period"
- Q: "Versioning strategy?" → A: "URL versioning, /v1/ etc."

6. **Read the generated plan aloud** (skim, don't read every word):
   - "Phase 1: Preparation... designing REST endpoints..."
   - "Phase 2: Development... building endpoints..."
   - "Phase 3: Gradual rollout... 10% → 50% → 100%..."
   - "Phase 4: Deprecation... sunset SOAP after 90% adoption..."

7. **Point out key sections**:
   - "Risks identified: client breaking, data consistency, performance..."
   - "Rollback strategy: Feature flags to disable REST instantly"
   - "Timeline: 24 weeks with buffer"

**Iterate on the plan**:
8. Type: "Add more detail on the rollback procedure if REST adoption is slower than expected"
9. Show how Plan updates with more specifics

**Say**:
> "This took 3 minutes. A senior architect would spend hours on this. And we haven't written code yet - we've THOUGHT first!"

**Exercise 8: Plan SOAP→REST Migration** (10 min):

**Instructions** (paste in chat):
```
Exercise 8 (10 min):
Open exercises/module-3-core-workflows/exercise-8-plan-migration/

1. Read current-soap-api.md (understand the legacy system)
2. Switch to PLAN mode
3. Give objective: "Plan migration of SOAP API to REST with zero downtime"
4. ANSWER Plan's clarifying questions (timeline, compatibility, etc.)
5. Review the generated plan
6. Ask for refinement: "Add rollback strategy and monitoring metrics"
7. Identify 3 implementation risks from the plan

In your notes: List the 3 biggest risks you found
```

**While They Practice**:
- Plan mode will ask different questions for each student - that's OK!
- Encourage thoughtful answers: "Don't just say '6 months' - think about your team capacity"

**Share** (2 min):
> "Would you trust this plan enough to start implementation? What was the biggest risk identified?"

**Common Discoveries**:
- SOAP clients breaking during migration
- Performance regression with REST
- Data consistency between parallel APIs
- Partner resistance to API changes

**Teaching Tip**:
- Students will want to jump to coding - emphasize planning value
- "In real work: 30 min planning saves 2 weeks of rework!"

---

### **3. Spec-Kit for Requirements** (16 min) ⏱️

**What to Say**:
> "Spec-Kit connects product requirements to implementation. Product manager writes what they want, Spec-Kit helps generate how to build it. Let's modernize authentication as an example."

**Demo** (6 min):

**Show Current State**:
1. Open `current-state.md` (legacy auth system problems)
2. Skim aloud: "Custom JWT, no MFA, failed SOC2 audit..."
3. Say: "We need OAuth2. Before coding, let's SPEC it."

**Write Specification**:
4. Create or open `oauth2-migration.spec.md`
5. **Show structure** (don't write it all live, have it pre-written):
   ```markdown
   # OAuth2 Migration Spec
   
   ## Current State
   - Custom JWT (2018, no library)
   - No MFA, no token refresh
   - Not SOC2 compliant
   
   ## Target State
   - OAuth2 with Microsoft Entra ID
   - MFA enforced
   - Token refresh with sliding expiration
   
   ## Requirements
   ### Security
   - MFA required for privileged access
   - Comprehensive audit logging
   - Token rotation every 7 days
   
   ### Compatibility
   - Zero downtime migration
   - Dual-auth (JWT + OAuth2) for 60 days
   - Rollback capability
   ```

6. Say: "Spec = Current → Target → Requirements. Clear!"

**Generate Implementation Plan**:
7. Copy the spec
8. Switch to **Plan mode**
9. Paste spec and say: "Based on this specification, generate a detailed implementation plan with phases, dependencies, and risks"
10. **Read key parts of generated plan**:
    - Phases (setup, pilot, rollout, deprecation)
    - Dependencies (Entra ID tenant, Redis for sessions, etc.)
    - Risks (single point of failure, migration errors, etc.)

**Say**:
> "Spec-Kit is for teams: Product writes requirements, Plan generates technical plan, Engineers execute. Everyone aligned!"

**Exercise 9: Spec-Kit OAuth2 Migration** (8 min):

**Instructions** (paste in chat):
```
Exercise 9 (8 min):
Open exercises/module-3-core-workflows/exercise-9-spec-kit/

1. Read current-state.md (authentication problems)
2. Read requirements.md (business needs)
3. Create oauth2-migration.spec.md with:
   - Current State (what exists, problems)
   - Target State (OAuth2 with Entra ID)
   - Requirements (security, compatibility, compliance)
4. Copy your spec → Plan mode → Generate implementation plan
5. Review plan: phases, risks, timeline
6. Identify rollback strategy

In notes: What's the biggest migration risk?
```

**While They Practice**:
- Students might struggle with spec structure - that's OK
- "Don't overthink it: Current → Target → Requirements"
- Spec doesn't have to be perfect - Plan will work with it!

**Share** (2 min):
> "Biggest risk from your plan? How would you mitigate it?"

**Teaching Tip**:
- This bridges product/engineering gap
- "Imagine showing this plan to stakeholders - they'd understand it!"

---

### **4. When to Use Which Mode** (2 min) ⏱️

**Mode Decision Matrix** (show/paste in chat):
```
Ask Mode: "What does this code do?" → Understanding
Agent Mode: "Refactor this class" → Doing work
Plan Mode: "Migrate our auth system" → Strategy

Rule of thumb:
- Confused? → Ask
- Need changes? → Agent
- Planning project? → Plan
```

**Say**:
> "Right tool for right job. Don't use Agent to understand code (use Ask). Don't use Ask to refactor (use Agent)."

**Module 3 Wrap-Up**:

**Key Takeaways** (say aloud):
- "Agent mode = delegate multi-step work, monitor with Agent Sessions"
- "Plan mode = always plan before big changes (saves massive rework)"
- "Spec-Kit = product requirements → technical implementation"
- "Choose mode based on goal: understand, do, or plan"

---

## **⏸️ BREAK 2** (10 minutes)

Say: "10-minute break! Module 4 next: Scale Copilot across your team. Back at [TIME]."

**During Break**: Prep Module 4 demos (instruction files, custom agents, etc.)

---

## **MODULE 4: Team Customization & Advanced Features** (70 minutes)

**Module Goal**: Scale individual productivity to entire team with customization.

**Scenario**: You're productive. How do you make your whole team productive?

---

### **1. Instruction Files - Team Standards** (12 min) ⏱️

**What to Say**:
> "Every team argues about code style. 'Use camelCase!' 'Add JSDoc!' 'Validate inputs!' What if Copilot automatically enforced your team's standards? That's instruction files."

**Demo** (4 min):

1. Create `.github/copilot-instructions.md`
2. **Write team standards** (show structure):
   ```markdown
   # Team Coding Standards
   
   ## Naming
   - Functions: camelCase
   - Classes: PascalCase
   - Constants: SCREAMING_SNAKE_CASE
   
   ## Async
   - ALWAYS use async/await (NEVER callbacks)
   - All async functions must have try/catch
   
   ## Security
   - NEVER log passwords, tokens, or PII
   - All SQL queries MUST use prepared statements
   
   ## Documentation
   - Every public function requires JSDoc
   - Include @param, @returns, @throws
   ```

3. Say: "Now let's test it!"

**Test the Instructions**:
4. Open new file or chat
5. Prompt: "Generate a function that fetches user data from an external API and saves to database"
6. **Show generated code** - should follow standards:
   - camelCase naming ✓
   - async/await ✓
   - try/catch ✓
   - JSDoc comments ✓
   - Prepared SQL statements ✓

7. Say: "See? Copilot read our instruction file and followed it automatically!"

**Try to Violate Standards**:
8. Prompt: "Generate the same function using callbacks"
9. Copilot should say something like: "According to your team standards, you must use async/await instead of callbacks. Here's the async/await version: ..."

**Say**:
> "This is team knowledge codification. Write standards once, Copilot enforces forever!"

**Exercise 10: Create Instruction File** (6 min):

**Instructions** (paste in chat):
```
Exercise 10 (6 min):
Open exercises/module-4-team-customization/exercise-10-instruction-file/sample-project/

1. Create .github/copilot-instructions.md
2. Write standards for:
   - Naming conventions (functions, classes, constants)
   - Async patterns (async/await only, error handling)
   - Security (no logging sensitive data, SQL safety)
   - Documentation (when JSDoc required, what tags)
   - Testing (test file naming, description format)

3. Test: Ask Copilot to "Generate a function that calls an API and saves to DB"
4. Verify: Does generated code follow YOUR standards?
```

**While They Practice**:
- Students' instruction files will vary - that's perfect!
- "Your team's standards might be different - that's the point!"

**Share** (2 min):
> "Did Copilot follow your standards? Will this reduce code review arguments?"

**Teaching Tip**:
- File MUST be at `.github/copilot-instructions.md` (exact path!)
- Standards must be specific: "Use camelCase" not "use good naming"

---

### **2. Custom Agents from Templates** (18 min) ⏱️

**What to Say**:
> "Instruction files are passive - always-on background standards. Custom agents are ACTIVE - specialized AI teammates you call on demand. Let's build a Legacy Code Reviewer agent."

**Demo** (6 min):

1. Navigate to `.github/agents/` (create if needed)
2. Create `legacy-reviewer.agent.md`
3. **Show template structure**:
   ```markdown
   ---
   name: legacy-code-reviewer
   description: Expert in reviewing and modernizing legacy code
   tools: ['codebase', 'terminal']
   ---
   
   You are a senior developer with 15+ years experience in legacy modernization.
   
   When reviewing code, focus on:
   ## Legacy Patterns
   - Callback hell → async/await
   - var → let/const
   - String concatenation → template literals
   
   ## Security
   - SQL injection
   - XSS vulnerabilities
   - Hardcoded credentials
   
   ## Performance
   - N+1 queries
   - Synchronous I/O
   - Memory leaks
   
   Provide specific, actionable feedback with code examples.
   Prioritize by severity: Critical, High, Medium, Low.
   ```

4. Save file
5. **Reload VS Code** (important! Agents load on startup)
6. Open chat → select agent dropdown → should see "legacy-code-reviewer"

**Test Custom Agent**:
7. Open messy legacy file
8. Switch to your custom agent
9. Ask: "Review this file for issues"
10. **Read response aloud** - should be very specific to legacy patterns
11. Say: "Compare this to default Copilot - way more focused!"

**Exercise 11: Custom Agent from Template** (10 min):

**Instructions** (paste in chat):
```
Exercise 11 (10 min):
Open exercises/module-4-team-customization/exercise-11-custom-agent/

1. Use provided template: agent-templates/legacy-reviewer-template.md
2. Copy to .github/agents/your-agent.agent.md
3. Customize focus areas (what patterns matter to YOUR team?)
4. Reload VS Code window (Ctrl+Shift+P → "Reload Window")
5. Select your custom agent in chat dropdown
6. Test on provided messy legacy file
7. Compare: Does feedback match your focus areas?
```

**While They Practice**:
- Common issue: Forgot to reload VS Code
  - "Agent not appearing? Reload window!"
- Students' agent definitions will differ - celebrate the customization!

**Share** (2 min):
> "What issues did your agent find? Is it more specific than default Copilot?"

**Teaching Tip**:
- Agents are team-specific - one size doesn't fit all
- "Your React team needs different agent than your Python team!"

---

### **3. Train Agents on Your Codebase** (10 min) ⏱️

**What to Say**:
> "Your custom agent knows generic legacy patterns. But it doesn't know YOUR codebase yet. Let's train it on your specific architecture."

**Demo** (3 min):

**Before Training**:
1. Switch to custom agent
2. Ask it to review a project file
3. Note: Feedback is generic ("use async/await", "add error handling")
4. Say: "Generic advice. Let's make it project-aware."

**Training**:
5. Keep custom agent selected
6. Train it:
   ```
   @workspace Analyze our authentication system. Learn how we use JWT tokens, where they're validated, and our session management approach.
   ```
7. Wait for response (agent summarizes what it learned)
8. Continue:
   ```
   @workspace Study payment-processor.js. Understand our retry logic, error handling, and Stripe integration patterns.
   ```
9. Agent summarizes payment architecture

**After Training**:
10. Ask agent to review the same file again
11. **Read new response** - should reference YOUR specific patterns:
    - "Based on your JWT implementation in auth-middleware.js..."
    - "Your payment retry logic (3 attempts, exponential backoff) doesn't handle..."
12. Say: "See the difference? Project-specific, not generic!"

**Exercise 12: Train Agent on Codebase** (6 min):

**Instructions** (paste in chat):
```
Exercise 12 (6 min):
Open exercises/module-4-team-customization/exercise-12-train-agent/ecommerce-legacy/

1. Select your custom agent
2. Train it:
   @workspace Analyze our authentication flow. Learn how it works.
   @workspace Study payment-processor.js and our Stripe patterns.
   @workspace Learn our inventory tracking system.

3. After training: Ask agent to review payment-processor.js
4. Compare: Is feedback MORE specific than before training?

Does it reference YOUR auth system, YOUR retry logic?
```

**Share** (1 min):
> "Difference before/after training? Did it reference your specific code?"

**Teaching Tip**:
- Training is per-session (resets when VS Code restarts)
- For permanent knowledge: Put it in the agent's .agent.md file!

---

### **4. Prompt Files - Reusable Commands** (7 min) ⏱️

**What to Say**:
> "Your team converts callbacks to async/await weekly. Typing the same instructions every time is tedious. Create a prompt file: Type /migrate-callback, done!"

**Demo** (2 min):

1. Create `.github/prompts/migrate-callback.prompt.md`
2. **Show structure**:
   ```markdown
   ---
   description: Convert callback to async/await
   name: migrate-callback
   ---
   
   Convert selected callback code to async/await:
   - Replace callbacks with async/await
   - Add try/catch blocks
   - Update function signatures to async
   - Add JSDoc @async tag
   - Preserve error handling
   
   Follow team async patterns from copilot-instructions.md.
   ```

3. Save, reload VS Code
4. Test: Select callback code → chat → type `/migrate-callback`
5. Should execute your prompt automatically!

**Exercise 13: Create Prompt File** (4 min):

**Instructions** (paste in chat):
```
Exercise 13 (4 min):
Open exercises/module-4-team-customization/exercise-13-prompt-file/

1. Create .github/prompts/migrate-callback.prompt.md
2. Define: callback → async/await with standards
3. Test on example-callback-code.js
4. Type: /migrate-callback (should execute your prompt)
5. Verify: Consistent output matching your spec?
```

**Share** (1 min):
> "Will your team use custom prompts? What other tasks could use them?"

**Teaching Tip**:
- Common prompts: /add-tests, /generate-api-endpoint, /add-logging
- "Build a library! Team gets consistent results every time"

---

### **5. Customization Library + Integration** (8 min) ⏱️

**Demo** (3 min):

1. Open Customization Library: https://docs.github.com/en/copilot/tutorials/customization-library
2. Browse pre-built agents: Security Reviewer, Test Generator, etc.
3. Say: "Don't rebuild what exists!"
4. Show how to install (copy .agent.md file to your repo)

**Exercise 14 & 15: Library + Integration** (4 min combined):

**Instructions** (paste in chat):
```
Exercise 14 (2 min): Browse Customization Library, install ONE pre-built agent

Exercise 15 (2 min): Integrated Refactoring
Open exercises/module-4-team-customization/exercise-14-15-integration/messy-function.js

Use ALL THREE together:
1. Your instruction file (from Ex 10) is active
2. Select your custom agent (from Ex 11)
3. Ask agent to review → note issues
4. Use /migrate-callback (from Ex 13) to fix
5. See all 3 systems work in harmony!
```

**Share** (1 min):
> "The power of integration? All systems working together?"

---

### **6. GitHub CLI Copilot** (10 min) ⏱️

**What to Say**:
> "Everything we've done is in VS Code. But what if you LIVE in the terminal? GitHub CLI Copilot brings AI to your shell."

**Demo** (4 min):

1. In terminal: `gh copilot --version` (check installed)
2. Start interactive session: `gh copilot`
3. Ask: "What does the package.json scripts section do?"
4. Ask: "Generate a command to find all console.log statements"  
5. Execute generated command!
6. Say: "Same intelligence, terminal interface"

**Exercise 16: CLI Copilot Workflow** (5 min):

**Instructions** (paste in chat):
```
Exercise 16 (5 min):
Open exercises/module-4-team-customization/exercise-16-cli-copilot/

In your terminal:
1. gh copilot (start interactive session)
2. Ask about package.json
3. Generate: "find all console.log statements"
4. Generate: "count total lines of code"
5. Generate: "create branch feature/oauth2 and switch to it"

Execute at least ONE generated command!
```

**Share** (1 min):
> "Terminal-native developers: Will you use this?"

**Teaching Tip**:
- Not all students have gh CLI installed - that's OK, demonstrate
- Focus on the concept: AI wherever you work!

---

### **7. Advanced Model Strategies Recap** (2 min) ⏱️

**What to Say**:
> "We covered model selection in Module 1. For teams: Document when to use which model. Standardize for consistency."

**Team Model Policy Example** (paste in chat):
```
Our Team's Model Policy:
- Claude 3.5: All architecture decisions, complex refactors
- GPT-4o: Documentation, tests, quick tasks
- Gemini 1.5: Large file analysis (500+ lines)

Cost-conscious? Default to GPT, use Claude for critical work.
```

Say: "That's it! Recap, not deep dive - we already practiced this."

---

**Module 4 Wrap-Up**:

**Key Takeaways** (say aloud):
- "Instruction files = team-wide standards, always on"
- "Custom agents = specialized reviewers, on-demand"
- "Train agents on YOUR codebase for best results"
- "Prompt files = reusable workflows, type /command"
- "Integration = all systems working together"
- "GitHub CLI = AI in the terminal"

---

## **⏸️ BREAK 3** (10 minutes)

Say: "Final break! 10 minutes. Q&A when we return, then you're GitHub Copilot experts!"

---

## **Final Q&A & Wrap-Up** (10 minutes) ⏱️

**What to Say**:
> "You've learned SO MUCH in 4 hours. Inline chat, modes, customization, everything. Questions?"

**Common Questions**:
- Q: "What should I use tomorrow?"
  - A: "Start with Ctrl+I. Use it 10 times tomorrow. Build muscle memory!"
- Q: "Which mode is most important?"
  - A: "For beginners: Ask (understanding) and Agent (doing). Plan comes later."
- Q: "Should we customize immediately?"
  - A: "No! Use default Copilot for 2 weeks. THEN customize based on actual needs."

**Next Steps** (paste in chat):
```
What to do Monday:
1. Use Ctrl+I (inline chat) 10+ times
2. Try /explain on confusing code
3. Use @terminal at least once
4. Pick ONE mode to master this week (Ask, Agent, or Plan)

Week 2:
5. Create instruction file for your team
6. Build one custom agent
7. Share with team!

Resources:
- This repo: [link]
- Official docs: https://docs.github.com/en/copilot
- Questions: [your contact]
```

**Final Words**:
> "You're now Copilot power users. The real learning starts Monday when you use it on real work. Questions? Slack me anytime. Thank you!"

---

## Post-Class Checklist

Within 24 hours:
- [ ] Email recording link (if applicab le)
- [ ] Send follow-up with resources and repo link
- [ ] Answer any outstanding questions from chat
- [ ] Note what went well / what to improve for next class

Within 1 week:
- [ ] Review feedback (if collected)
- [ ] Update materials based on student confusion points
- [ ] Share success stories with team

---

**🎉 CLASS COMPLETE! Great job teaching!**
