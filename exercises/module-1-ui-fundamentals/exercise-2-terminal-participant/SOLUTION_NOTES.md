# Exercise 14 - Solution Notes

## Expected @terminal Responses

### Question 1: Reset branch to remote

**Student asks**: `@terminal How do I reset my local branch to match the remote branch?`

**Expected answer**:
```bash
git fetch origin
git reset --hard origin/main
# OR if on different branch
git reset --hard origin/$(git branch --show-current)
```

**Explanation**: Fetches latest from remote, then hard resets local to match

### Question 2: Undo last commit

**Student asks**: `@terminal How do I undo my last commit but keep the changes?`

**Expected answer**:
```bash
git reset --soft HEAD~1
# OR to also unstage  
git reset HEAD~1
```

**Explanation**: Moves HEAD back one commit, keeping changes in working directory

### Question 3: Find large files

**Student asks**: `@terminal Find all files larger than 10MB in the current directory`

**Expected answer**:
```bash
find . -type f -size +10M
# OR with human-readable sizes
find . -type f -size +10M -exec ls -lh {} \;
```

### Question 4: Find port usage

**Student asks**: `@terminal How do I find what process is using port 3000?`

**Expected answer (Windows)**:
```powershell
netstat -ano | findstr :3000
# Then kill with
taskkill /PID <PID> /F
```

**Expected answer (Mac/Linux)**:
```bash
lsof -i :3000
# OR
netstat -tulpn | grep :3000
# Then kill with
kill -9 <PID>
```

### Question 5: Fresh npm install

**Student asks**: `@terminal How do I completely remove node_modules and reinstall fresh?`

**Expected answer (Windows)**:
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

**Expected answer (Mac/Linux)**:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Key Teaching Points

**@terminal Understands Context**:
- Knows you're in VS Code
- Can see your workspace
- Adapts commands to your OS (Windows/Mac/Linux)

**Quick Reference, Not Execution**:
- @terminal suggests commands
- You copy/paste to terminal
- You review before executing (safety!)

**OS-Aware**:
- Windows: PowerShell commands
- Mac/Linux: Bash commands
- Can ask for specific OS: "@terminal (linux) how to..."

## Instructor Tips

**Common Student Observations**:
- "This is faster than googling!" ✅ That's the point
- "Can it run the command?" → No, you paste and run (safety)
- "How does it know my OS?" → VS Code provides context

**If @terminal Doesn't Work**:
- Check VS Code and Copilot extension are updated
- Try reloading VS Code
- Fallback: Use regular chat with "terminal command for..."

**Advanced Students Might**:
- Ask for Docker commands
- Request git advanced operations
- Ask for npm/yarn/pnpm specific commands
- Request CI/CD pipeline commands

**Key Teaching Moment**:
> "@terminal is your 'shell command memory'. Instead of memorizing 1000 git/shell commands, ask @terminal when you need them!"

## Expected Timeline

- 1 min: Ask first question, understand response
- 2 min: Try 3-4 more questions

Total: 3 minutes (very quick exercise!)

**Early Finishers**:
- Try OS-specific questions
- Ask about Docker/k8s commands
- Explore git advanced features
- Compare @terminal vs googling same question
