# GitHub Copilot - Keyboard Shortcuts Guide
**Complete Reference for Windows, Linux, and Mac**

---

## 🎯 Essential Chat Shortcuts

These are the shortcuts you'll use 50+ times per day!

### Opening Chat

| Action | Windows/Linux | Mac | Notes |
|--------|--------------|-----|-------|
| **Open Inline Chat** | `Ctrl + I` | `Cmd + I` | Opens chat right in editor (most used!) |
| **Open Chat Panel** | `Ctrl + Shift + I` | `Cmd + Shift + I` | Opens sidebar chat panel |
| **Focus Chat Input** | `Ctrl + L` | `Cmd + L` | When chat is open, focus input field |

💡 **Tip**: Memorize `Ctrl+I` first - it's the #1 most-used shortcut!

---

## ✏️ Code Suggestion Shortcuts

### Accepting/Rejecting Suggestions

| Action | Windows/Linux | Mac | Notes |
|--------|--------------|-----|-------|
| **Accept Suggestion** | `Tab` | `Tab` | Accept current inline suggestion |
| **Reject Suggestion** | `Esc` | `Esc` | Dismiss current suggestion |
| **Accept Word** | `Ctrl + →` | `Cmd + →` | Accept next word only |
| **Accept Line** | `Ctrl + End` | `Cmd + End` | Accept to end of line |

### Navigating Multiple Suggestions

| Action | Windows/Linux | Mac | Notes |
|--------|--------------|-----|-------|
| **Next Suggestion** | `Alt + ]` | `Option + ]` | Cycle to next alternative |
| **Previous Suggestion** | `Alt + [` | `Option + [` | Cycle to previous alternative |
| **Open Suggestions Panel** | `Ctrl + Enter` | `Cmd + Enter` | See all suggestions in panel |

💡 **Tip**: Copilot often has 3-5 suggestions. Use `Alt + ]` to see them all!

---

## 💬 Inline Chat (Ctrl+I) Actions

When inline chat is open:

| Action | Windows/Linux | Mac | Notes |
|--------|--------------|-----|-------|
| **Submit Prompt** | `Enter` | `Return` | Send your instruction to Copilot |
| **Cancel** | `Esc` | `Esc` | Close inline chat without changes |
| **Accept Changes** | `Ctrl + Enter` | `Cmd + Return` | Accept Copilot's edits |
| **Reject Changes** | `Esc` | `Esc` | Discard Copilot's edits |
| **New Line in Prompt** | `Shift + Enter` | `Shift + Return` | Multi-line prompts |

💡 **Workflow**: Select code → `Ctrl+I` → Type instruction → `Enter` → Review → `Ctrl+Enter` to accept

---

## 🗣️ Chat Panel Actions

When chat panel is open:

| Action | Windows/Linux | Mac | Notes |
|--------|--------------|-----|-------|
| **Send Message** | `Enter` | `Return` | Send message to chat |
| **New Line** | `Shift + Enter` | `Shift + Return` | Multi-line message |
| **Clear Chat** | `Ctrl + Shift + L` | `Cmd + Shift + L` | Start fresh conversation |
| **Focus Input** | `Ctrl + L` | `Cmd + L` | Jump to chat input |
| **Close Panel** | `Esc` | `Esc` | Close chat panel |

---

## 🤖 Agent Sessions Shortcuts

Working with Agent mode:

| Action | Windows/Linux | Mac | Notes |
|--------|--------------|-----|-------|
| **Show Agent Sessions** | Command Palette | Command Palette | `Ctrl+Shift+P` → "Chat: Show Agent Sessions" |
| **Pause Agent** | Click in UI | Click in UI | No keyboard shortcut (click Pause button) |
| **Resume Agent** | Click in UI | Click in UI | No keyboard shortcut (click Resume) |
| **View Session Details** | Click session | Click session | In Agent Sessions view |

💡 **Tip**: Pin Agent Sessions view while using Agent mode to monitor progress!

---

## 📋 Code Actions with Copilot

| Action | Windows/Linux | Mac | Notes |
|--------|--------------|-----|-------|
| **Show Code Actions** | `Ctrl + .` | `Cmd + .` | Quick fixes with Copilot suggestions |
| **Refactor** | `Ctrl + Shift + R` | `Cmd + Shift + R` | Refactoring menu (may include Copilot) |
| **Format Document** | `Shift + Alt + F` | `Shift + Option + F` | Format with Copilot-aware formatters |

---

## 🔍 Navigation & Selection

Essential for selecting code before asking Copilot:

| Action | Windows/Linux | Mac | Notes |
|--------|--------------|-----|-------|
| **Select Line** | `Ctrl + L` | `Cmd + L` | Select entire line |
| **Select All** | `Ctrl + A` | `Cmd + A` | Select entire file |
| **Select Word** | `Ctrl + D` | `Cmd + D` | Select word (repeat for next occurrence) |
| **Expand Selection** | `Shift + Alt + →` | `Shift + Option + →` | Smart expand |
| **Shrink Selection** | `Shift + Alt + ←` | `Shift + Option + ←` | Smart shrink |
| **Go to Definition** | `F12` | `F12` | Jump to definition (with Copilot context) |
| **Find References** | `Shift + F12` | `Shift + F12` | Find all references |

💡 **Workflow**: Select function → `Ctrl+I` → "refactor this" → `Enter`

---

## 📝 Editor Commands

Useful when working with Copilot suggestions:

| Action | Windows/Linux | Mac | Notes |
|--------|--------------|-----|-------|
| **Undo** | `Ctrl + Z` | `Cmd + Z` | Undo Copilot changes |
| **Redo** | `Ctrl + Y` | `Cmd + Shift + Z` | Redo |
| **Save** | `Ctrl + S` | `Cmd + S` | Save after accepting suggestions |
| **Command Palette** | `Ctrl + Shift + P` | `Cmd + Shift + P` | Access all Copilot commands |
| **Quick Open** | `Ctrl + P` | `Cmd + P` | Quick file open |

---

## 🎨 Customization File Shortcuts

| Action | Windows/Linux | Mac | Notes |
|--------|--------------|-----|-------|
| **Reload Window** | `Ctrl + R` | `Cmd + R` | After creating custom agents/prompts |
| **Open Settings** | `Ctrl + ,` | `Cmd + ,` | Configure Copilot settings |
| **Open Keyboard Shortcuts** | `Ctrl + K, Ctrl + S` | `Cmd + K, Cmd + S` | Customize shortcuts |

💡 **Tip**: After creating `.github/agents/` files, always reload window!

---

## 🔧 Terminal Integration

For @terminal participant:

| Action | Windows/Linux | Mac | Notes |
|--------|--------------|-----|-------|
| **Open Terminal** | `` Ctrl + ` `` | `` Cmd + ` `` | Toggle terminal |
| **New Terminal** | `` Ctrl + Shift + ` `` | `` Cmd + Shift + ` `` | Open new terminal |
| **Focus Chat from Terminal** | `Ctrl + Shift + I` | `Cmd + Shift + I` | Open chat, use @terminal |

---

## 🚀 Productivity Workflows

### Quick Code Improvement
```
1. Select code (Ctrl+A or highlight section)
2. Ctrl+I
3. Type: "add error handling"
4. Enter
5. Review diff
6. Ctrl+Enter to accept
```

### Understanding Legacy Code
```
1. Select function
2. Ctrl+Shift+I (open panel chat)
3. Type: /explain
4. Read explanation
5. Ask follow-ups
```

### Agent Mode Workflow
```
1. Ctrl+Shift+I (open panel)
2. Switch to Agent mode
3. Type task: "convert callbacks to async/await"
4. Enter
5. Open Agent Sessions view
6. Monitor, pause, give feedback
```

### Multi-File Navigation
```
1. Ctrl+Shift+I
2. @workspace "how does auth work?"
3. Read overview
4. #file:auth.js "what validations?"
5. Drill down as needed
```

---

## ⚙️ Custom Shortcuts

You can customize these in VS Code settings!

### How to Add Custom Shortcut
1. `Ctrl+K, Ctrl+S` (or `Cmd+K, Cmd+S` on Mac)
2. Search for "Copilot"
3. Click + icon next to command
4. Press your desired key combo
5. Save

### Recommended Custom Shortcuts

| Command | Suggested Shortcut | Why |
|---------|-------------------|-----|
| Toggle Copilot | `Ctrl+Shift+Alt+C` | Quick enable/disable |
| Open Agent Sessions | `Ctrl+Shift+Alt+A` | Faster than Command Palette |
| Clear Chat | `Ctrl+Shift+L` | Fresh start |

---

## 🎓 Learning the Shortcuts

### Week 1: Master These 5
1. `Ctrl+I` - Inline chat (use 20x daily!)
2. `Tab` - Accept suggestion
3. `Alt+]` - Next suggestion
4. `Ctrl+Shift+I` - Open panel chat
5. `/explain` - Understand code

### Week 2: Add These 5
6. `@workspace` - Ask about project
7. `Esc` - Reject suggestion
8. `Ctrl+Enter` - Accept inline changes
9. `#file:name` - Reference file
10. Switch modes (Ask/Agent/Plan)

### Week 3: Power User
11. All model switching (Claude/GPT/Gemini)
12. Custom prompts (`/your-command`)
13. Agent Sessions monitoring
14. `@terminal` for shell help
15. Custom shortcuts

---

## 💡 Pro Tips

**Muscle Memory**:
- Practice `Ctrl+I` until it's automatic (2 weeks)
- `Ctrl+I` should feel like `Ctrl+S` (unconscious)
- Use inline chat for 90% of quick edits

**Efficiency**:
- Don't use mouse for accept/reject (use `Tab`/`Esc`)
- Chain inline chats: Ctrl+I → fix 1 → Ctrl+I → fix 2
- `Alt+]` when first suggestion isn't perfect

**Context**:
- Select code BEFORE `Ctrl+I` for specific edits
- No selection = Copilot assumes cursor context
- Select entire function for refactoring

---

## 🆘 Common Issues

| Problem | Shortcut Conflict? | Solution |
|---------|-------------------|----------|
| Ctrl+I does nothing | Conflicts with italicize | Remap in settings |
| Tab inserts spaces | Tab for indent enabled | Accept with `Ctrl+→` instead |
| Esc closes editor | Another extension | Check keybinding conflicts |

**Check Conflicts**:
`Ctrl+K, Ctrl+S` → Search "Ctrl+I" → See conflicts

---

## 📱 Platform-Specific Notes

### Windows
- Use `Ctrl` key for all shortcuts
- Terminal: PowerShell keybindings
- Watch for conflicts with Windows system shortcuts

### Mac
- Use `Cmd` (⌘) instead of Ctrl
- `Option` (⌥) instead of Alt
- Some VS Code shortcuts use `Fn` key

### Linux
- Usually same as Windows (`Ctrl`)
- May vary by desktop environment
- Check conflicts with Gnome/KDE shortcuts

---

## 📚 Resources

- [Official Keyboard Shortcuts PDF](https://code.visualstudio.com/shortcuts/keyboard-shortcuts-windows.pdf) (Windows)
- [Mac Shortcuts PDF](https://code.visualstudio.com/shortcuts/keyboard-shortcuts-macos.pdf)
- [Linux Shortcuts PDF](https://code.visualstudio.com/shortcuts/keyboard-shortcuts-linux.pdf)
- [Copilot Docs](https://docs.github.com/en/copilot)

---

**Print this guide and practice one shortcut per day!** 🎯
