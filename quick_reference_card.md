# GitHub Copilot - Quick Reference Card
**One-Page Cheat Sheet**

---

## 🔥 Essential Keyboard Shortcuts

| Action | Windows/Linux | Mac |
|--------|--------------|-----|
| **Inline Chat** (most used!) | `Ctrl + I` | `Cmd + I` |
| **Panel Chat** | `Ctrl + Shift + I` | `Cmd + Shift + I` |
| **Accept Suggestion** | `Tab` | `Tab` |
| **Reject Suggestion** | `Esc` | `Esc` |
| **Next Suggestion** | `Alt + ]` | `Option + ]` |
| **Previous Suggestion** | `Alt + [` | `Option + [` |

---

## 💬 Chat Commands

| Command | What It Does | Example |
|---------|-------------|---------|
| `/explain` | Understand code | `/explain` (select code first) |
| `/fix` | Fix problems | `/fix` (select code with errors) |
| `/docs` | Generate documentation | `/docs` (select function) |
| `/tests` | Generate tests | `/tests` (select function) |
| **Custom Prompts** | Your team's commands | `/migrate-callback`, `/add-tests` |

---

## 🎯 Chat Modes (Choose Wisely!)

| Mode | When to Use | Example |
|------|------------|---------|
| **Ask** | Understanding, no changes | "What does this regex do?" |
| **Agent** | Do multi-step work | "Convert callbacks to async/await" |
| **Plan** | Strategy before coding | "Plan auth system migration" |

**Rule**: Ask = Understand, Agent = Do, Plan = Strategize

---

## 🔧 Participants (@ Commands)

| Participant | Purpose | Example |
|------------|---------|---------|
| `@workspace` | Ask about entire project | "@workspace How does auth work?" |
| `@terminal` | Shell command help | "@terminal Find large files" |
| `#file:name.js` | Reference specific file | "#file:auth.js What validations?" |

---

## 🤖 Model Selection

**When to Switch Models**:

| Model | Best For | Trade-off |
|-------|---------|-----------|
| **Claude 3.5** | Complex refactoring, architecture | Slower, deepest reasoning |
| **GPT-4o** | Speed, docs, general tasks | Faster, less detail |
| **Gemini 1.5** | Huge files (500+ lines) | Massive context window |

**Where**: Dropdown at top of chat panel

---

## 📝 Inline Chat vs Panel Chat

### Use **Inline Chat** (Ctrl+I) For:
- ✅ Quick edits ("add error handling")
- ✅ Refactoring selected code
- ✅ Adding comments/docs
- ✅ Fast iterations

### Use **Panel Chat** (Ctrl+Shift+I) For:
- ✅ Understanding code
- ✅ Asking questions
- ✅ Using @ participants
- ✅ Longer conversations

**Pro Tip**: Use Ctrl+I 50x per day, panel chat 5x per day!

---

## 🎨 Team Customization Files

| File | Location | Purpose |
|------|----------|---------|
| **Instruction File** | `.github/copilot-instructions.md` | Team-wide standards (always active) |
| **Custom Agent** | `.github/agents/your-agent.agent.md` | Specialized reviewers (on-demand) |
| **Prompt File** | `.github/prompts/your-prompt.prompt.md` | Reusable commands (type /command) |

💡 **Tip**: Create instruction file first, then custom agents, then prompt files!

---

## 🚀 Quick Workflows

### Understanding Legacy Code
1. Select function → `/explain`
2. Ask: "What are security issues?"
3. Ask: "What are edge cases?"

### Quick Refactor
1. Select code → `Ctrl+I`
2. Type: "Add error handling"
3. Accept → Done!

### Multi-File Navigation
1. `@workspace "How does feature X work?"`
2. `#file:specific.js "What does this do?"`

### Delegate Big Work
1. Switch to **Agent mode**
2. "Convert all callbacks to async/await"
3. Watch Agent Sessions view
4. Pause, review, give feedback

### Plan Major Change
1. Switch to **Plan mode**
2. "Plan migration of auth system"
3. Answer clarifying questions
4. Review generated strategy

---

## 📌 Remember

**The Golden Rules**:
1. **Ctrl+I is your best friend** - Use it constantly!
2. **Understand before changing** - /explain first, then edit
3. **Right mode for right task** - Ask, Agent, or Plan
4. **Switch models** - Claude for complexity, GPT for speed
5. **@workspace knows all** - Use it for architecture questions

**Common Mistakes to Avoid**:
- ❌ Using panel chat for quick edits (use Ctrl+I!)
- ❌ Using Agent mode for questions (use Ask!)
- ❌ Never switching models (try them all!)
- ❌ Not reading instruction files (create them!)

---

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| Copilot not working | Check status bar - green ✓ means active |
| No suggestions | Wait 1-2 seconds, check internet |
| Wrong suggestions | Be more specific in prompt |
| Agent not appearing | Reload VS Code window |
| Custom agent not visible | Check file path, reload window |
| Prompt file not working | YAML frontmatter required, reload |

---

## 📚 Quick Links

- [Official Docs](https://docs.github.com/en/copilot)
- [Keyboard Shortcuts](https://code.visualstudio.com/docs/copilot/copilot-chat)
- [Customization Library](https://docs.github.com/en/copilot/tutorials/customization-library)
- [Training Course Repo](https://github.com/[your-repo])

---

**Print this page and keep it visible while coding!** 🖨️
