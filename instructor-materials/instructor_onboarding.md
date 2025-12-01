# Team Onboarding Guide
## GitHub Copilot Training - Instructor & TA Preparation

**Purpose**: Get instructors and Teaching Assistants (TAs) ready to deliver the 4-hour GitHub Copilot training class.

---

## Quick Start Checklist

✅ **Before You Can Teach** (One-Time Setup):
- [ ] Complete the full 4-hour class as a student yourself
- [ ] Read `implementation_plan.md` completely
- [ ] Practice all 16 exercises with solution code
- [ ] Review `instructor_speaker_notes.md` (detailed teaching guide)
- [ ] Test ALL features mentioned in class (Agent Sessions, CLI, custom agents, etc.)
- [ ] Set up demo environment with legacy codebases

✅ **1 Week Before Class**:
- [ ] Confirm all students have Copilot licenses
- [ ] Send pre-class email with setup instructions
- [ ] Test Microsoft Teams meeting link
- [ ] Verify GitHub repository is accessible
- [ ] Test screen sharing with VS Code + Agent Sessions view

✅ **1 Day Before**:
- [ ] Re-test all demos in YOUR actual VS Code
- [ ] Verify GitHub CLI Copilot is installed and working
- [ ] Check Agent Sessions view is visible
- [ ] Confirm Teams meeting is scheduled
- [ ] Review student list

✅ **30 Min Before Class**:
- [ ] Open `instructor_speaker_notes.md`
- [ ] Open all demo files in VS Code
- [ ] Test Copilot is active (check status bar)
- [ ] Open Agent Sessions view (pin it visible)
- [ ] Start Teams meeting early
- [ ] Post repository link in Teams chat

---

## Technical Requirements

### Instructor Machine Setup

**Required Software**:
- VS Code (latest version)
- GitHub Copilot extension (latest)
- GitHub Pull Requests extension  
- GitHub CLI Copilot: `npm install -g @github/copilot`
- Git
- Node.js (for exercise codebases)

**VS Code Configuration**:
```json
// settings.json
{
  "chat.agentSessionsViewLocation": "chatSessions", // Agent Sessions view enabled
  "copilot.enable": {
    "*": true
  }
}
```

**GitHub Copilot License**: Business or Enterprise (to demonstrate organization features)

**Screen Setup**:
- Primary monitor: VS Code fullscreen
- Secondary monitor (or split screen):
  - Teams chat visible
  - Speaker notes open
  - Timer

**Repository Structure**:
```
copilot-training/
├── README.md
├── student_schedule.md
├── exercises/
│   ├── module-1/
│   │   ├── payment-processor/
│   │   └── user-registration/
│   ├── module-2/
│   │   ├── callback-hell-auth.js
│   │   └── soap-api/
│   ├── module-3/
│   │   ├── sample-project/
│   │   ├── agent-templates/
│   │   └── ecommerce-legacy/
│   └── module-4/
│       ├── monolith-auth/
│       └── model-selection/
├── solutions/
│   └── [mirrors exercises structure]
└── resources/
    ├── quick-reference.md
    ├── agent-templates/
    └── prompt-examples/
```

---

## Delivery Tips & Best Practices

### Teaching Philosophy

**Remember**: Students are BEGINNERS. They may:
- Not know what "async/await" means
- Never have used command line
- Be intimidated by AI
- Need encouragement

**Instructor Mindset**:
- ✅ "Let me show you" not "You should know"
- ✅ Celebrate small wins
- ✅ Real-world examples: "I used this last week to..."
- ✅ Normalize mistakes: "I always forget this too"

### Pacing & Timing

**Module Timing** (Critical):
- Module 1: 25 min (FAST - basics only)
- Module 2: 50 min (CRITICAL - this is the foundation)
- Module 3: 70 min (HEAVY - lots of hands-on)
- Module 4: 65 min (INTEGRATED - pulling it together)

**If Running Behind**:
- **Cut**: Extra demos in Module 1 (just show /explain once)
- **Cut**: Customization Library (Exercise 10) - make it optional
- **Keep**: ALL mode explanations (Ask/Agent/Plan)
- **Keep**: Custom agent creation (Exercise 7) 
- **Keep**: Spec-Kit demo

**If Running Ahead**:
- Add: More Q&A time
- Add: Extra examples from student questions
- Add: Office hours preview

### Demo Execution

**Before EVERY Demo**:
1. Say what you'll show: "I'm going to use /explain on this payment function"
2. Show it: [Actually do it]
3. Explain what happened: "See how it broke down the logic?"

**Common Demo Mistakes**:
- ❌ Typing too fast - students can't follow
- ❌ Not reading Copilot's responses aloud
- ❌ Skipping errors - show how to fix them!
- ❌ Assuming students see your screen clearly

**Demo Best Practices**:
- ✅ Zoom in (VS Code: Ctrl/Cmd +)
- ✅ Read responses OUT LOUD
- ✅ Point with cursor: "See this line here?"
- ✅ Pause after each step: "Make sense?"

### Exercise Management

**Starting Exercises**:
> "Okay, timer starting NOW. You have X minutes. Go!"

**During Exercises**:
- Monitor Teams chat actively
- Answer questions publicly when possible (others likely have same question)
- Walk struggling students through first step
- At halfway point: "You should be at step X by now"
- 2 min warning: "Wrap up your current step"

**Common Student Issues**:
1. **"Copilot isn't working"**: Check status bar, restart VS Code
2. **"I don't see Agent Sessions view"**: Help them enable it in settings
3. **"My custom agent doesn't appear"**: Check file location `.github/agents/`
4. **"Plan mode isn't asking questions"**: They may have typo in prompt
5. **"GitHub CLI says command not found"**: They need to install it

**Exercise Sharing**:
- Don't force everyone to share - volunteers only
- Read chat responses aloud for those not looking at chat  
- React positively: "Great job!", "Exactly!"
- Call out interesting discoveries: "Ooh, John found something cool..."

###  Handling Questions

**During Demos**: "Hold that thought - I'll address in 2 minutes after this demo"

**During Exercises**: Answer immediately if quick, defer if complex

**Can't Answer?**: "Great question - I'll look that up and follow up after class"

**Off-Topic**: "That's about [X], which is outside this class scope, but let's chat after!"

### Teams Chat Management

**Use Chat For**:
- Exercise instructions (paste them)
- Repository link
- Resource links
- Student sharing results
- Questions

**During Class**:
- TA monitors chat, flags questions for instructor
- Instructor checks chat during exercise time
- Read aloud good questions/discoveries

---

## Troubleshooting Guide

### Pre-Class Issues

**Student doesn't have Copilot license**:
- Can they join as observer? (Check with team lead)
- Can temporary license be provisioned?
- If no: Offer next session

**Student can't clone repository**:
- Check GitHub access permissions
- Provide direct download link as backup
- TA can share files via Teams if desperate

### During-Class Issues

**Copilot not working for student**:
1. Check status bar (should show Copilot icon)
2. Try: Reload VS Code window
3. Try: Sign out/in of GitHub in VS Code
4. Last resort: Pair them with another student

**Agent Sessions view not showing**:
- Open Command Palette (Ctrl/Cmd+Shift+P)
- Type: "Chat: Show Agent Sessions"
- Or: Settings → search "agent sessions" → enable

**GitHub CLI Copilot not installed**:
- If mid-class, skip Exercise 13
- Show `@terminal` participant instead
- They can install later

**Screen share issues**:
- Teams freezing: Stop share, restart
- Students can't see: Zoom in more
- Show in chat: Screenshot key points

**Timing Disaster (way behind)**:
- Skip Exercise 10 (Customization Library)
- Combine Exercises 13+14 to demo-only
- Cut Q&A to 5 min

---

## TA Role & Responsibilities

### Before Class
- [ ] Test all exercises yourself
- [ ] Be ready to help with technical setup
- [ ] Have troubleshooting guide open

### During Class
- [ ] Monitor Teams chat continuously
- [ ] Answer technical questions privately
- [ ] Flag good questions for instructor
- [ ] Help struggling students 1-on-1
- [ ] Track time, signal instructor if behind
- [ ] Take notes on what confuses students

### During Exercises
- [ ] Watch for stuck students (not typing, frustrated in chat)
- [ ] Reach out proactively: "Need help with Exercise X?"
- [ ] Don't give full solution - guide to answer
- [ ] Note common issues for instructor

### During Breaks
- [ ] Stay online to help stragglers
- [ ] Test next module's demos for instructor
- [ ] Summarize chat questions for instructor

---

## Post-Class Follow-Up

### Immediately After
- [ ] Save Teams chat log
- [ ] Note which exercises caused most confusion
- [ ] Collect student-created agents/prompts (with permission)
- [ ] Send thank-you message in chat

### Within 24 Hours
- [ ] Send follow-up email:
  - Recording link (if applicable)
  - Repository reminder
  - Office hours schedule
  - Feedback form link
- [ ] Answer any outstanding questions
- [ ] Share resources mentioned during class

### Within 1 Week
- [ ] Review feedback
- [ ] Update materials based on what went well/poorly
- [ ] Note timing adjustments needed
- [ ] Share lessons learned with other instructors

---

## Instructor Certification Path

**To become a certified instructor**:

1. **Shadow** a live class (attend as observer)
2. **Co-teach** a class (deliver 1-2 modules)
3. **Solo teach** with TA support
4. **Certified** - teach independently

**Skills to Develop**:
- VS Code Copilot mastery (all features)
- Public speaking & pacing
- Handling diverse skill levels
- Technical troubleshooting
- Adapting on the fly

---

## FAQs for New Instructors

**Q: What if a feature doesn't work during demo?**
A: Acknowledge it: "Technology! Let me show you the screenshot instead." Students understand.

**Q: What if student asks something I don't know?**  
A: "Excellent question - I don't know off the top of my head. Let me research and follow up." Honesty builds trust.

**Q: How do I handle a student who dominates Q&A?**
A: "Great questions! Let's table them for after class so others get a chance."

**Q: What if GitHub Copilot has an outage?**
A: Unlikely but possible. Have screenshots of all demos as backup. Reschedule if complete outage.

**Q: Student says "This is too fast/slow"**
A: Fast: "We'll cover this again in exercises." Slow: "Let's move on, you can explore more after."

**Q: How technical should I get?**
A: Beginner level. If you mention "callbacks" define it. If advanced question: "That's advanced topic, happy to chat after!"

---

## Resources for Instructors

**Official Docs to Know**:
- [GitHub Copilot Docs](https://docs.github.com/en/copilot)
- [VS Code Copilot Guide](https://code.visualstudio.com/docs/copilot)
- [Agent Sessions Documentation](https://code.visualstudio.com/docs/copilot/chat/chat-sessions)
- [Customization Library](https://docs.github.com/en/copilot/tutorials/customization-library)

**Internal Resources**:
- `implementation_plan.md` - Full course plan
- `instructor_speaker_notes.md` - Detailed teaching guide (USE THIS!)
- `student_schedule.md` - What students see
- Exercise solutions in `/solutions` directory

**Community**:
- Internal instructor Slack/Teams channel
- Monthly instructor meetups
- Lesson learned wiki

---

## Final Checklist: Day of Class

**✅ 1 Hour Before**:
- [ ] Open VS Code with all demo files
- [ ] Test Copilot (generate something)
- [ ] Open Agent Sessions view
- [ ] Test GitHub CLI Cop ilot in terminal
- [ ] Start Teams meeting
- [ ] Post repo link in chat
- [ ] Test screen share
- [ ] Have speaker notes open
- [ ] Put phone on silent
- [ ] Water/coffee ready

**✅ 5 Minutes Before**:
- [ ] Welcome early joiners
- [ ] Verify screen share visible
- [ ] Start recording (if applicable)
- [ ] Take deep breath - you've got this! 💪

---

**You're ready to teach! Students will leave inspired. Go make them Copilot experts! 🚀**
