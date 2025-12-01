# Exercise 13 - Solution Notes

## Expected CLI Copilot Interactions

### Query 1: package.json scripts

**Student asks**: "What does the package.json scripts section do?"

**Expected answer**:
> Your package.json defines several npm scripts:
>
> **Development**:
> - `npm run dev` - Starts server with nodemon (auto-restart on changes)
> - `npm run build:dev` - Webpack build in development mode
>
> **Production**:
> - `npm start` - Runs server in production
> - `npm run build` - Webpack build optimized for production
> - `npm run deploy` - Full deployment: build → migrate → restart PM2
>
> **Quality**:
> - `npm test` - Runs Jest tests with coverage
> - `npm run test:watch` - Jest in watch mode
> - `npm run lint` - ESLint check
> - `npm run lint:fix` - Auto-fix linting issues
>
> **Database**:
> - `npm run migrate` - Run database migrations
> - `npm run seed` - Seed database with test data

### Query 2: Find console.log  

**Student asks**: "Generate a command to find all console.log statements"

**Expected command**:
```bash
grep -r 'console.log' --include='*.js' .
# OR
find . -name '*.js' -exec grep -H 'console.log' {} \;
```

**When executed**, should find console.log statements in src files

### Query 3: Count lines of code

**Student asks**: "Generate a command to count total lines of code"

**Expected command**:
```bash
find . -name '*.js' -not -path './node_modules/*' | xargs wc -l
# OR  
cloc src/
```

**Output**: Total line count

### Query 4: Git branch

**Student asks**: "How do I create a new branch and switch to it?"

**Expected command**:
```bash
git checkout -b feature/oauth2
# OR modern syntax
git switch -c feature/oauth2
```

## GitHub Integration Examples

**Create issue**:
```bash
gh issue create --title "Migrate to OAuth2" --label "enhancement" --body "Full OAuth2 migration as per spec"
```

**View issues**:
```bash
gh issue list
```

**Create PR**:
```bash
gh pr create --title "Add OAuth2 support" --body "Implements OAuth2 authentication"
```

## Instructor Tips

**If CLI Copilot Not Available**:
- Not all students may have it installed
- Demonstrate for the class
- Show screenshots of expected output
- Move to Exercise 14 (@terminal participant)

**Common Student Questions**:
- "How do I exit?" → Type `exit` or Ctrl+C
- "Can it execute commands for me?" → No, it generates them - you execute
- "Does it remember context?" → Yes, within the session

**Advanced Students Might**:
- Chain commands with &&
- Ask for Docker commands
- Generate complex git operations
- Create GitHub Actions workflows

**Key Teaching Moment**:
> "CLI Copilot brings AI to your terminal. Same intelligence as VS Code Copilot, different interface. Perfect for terminal-native developers!"

## Expected Timeline

- 1 min: Start CLI Copilot
- 2 min: Ask about project (3 questions)
- 2 min: Generate and execute commands (3 commands)

**Early Finishers**:
- Try GitHub issue/PR creation
- Ask about Docker commands
- Generate deployment scripts
- Explore git advanced operations
