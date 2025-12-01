# Exercise 2: Multi-File Tracing

**Time**: 5 minutes  
**Difficulty**: Beginner  
**Goal**: Use `@workspace` and `#file` to trace code execution across multiple files

## Scenario

You're investigating how user registration works in this legacy e-commerce system. The code is spread across 5 different files with no documentation. Your task: map the complete flow from form submission to database save.

## Files in This Exercise

```
user-registration/
├── routes/
│   └── register.js          (HTTP endpoint)
├── middleware/
│   └── validators.js        (Input validation)
├── services/
│   └── user-service.js      (Business logic)
├── models/
│   └── user-model.js        (Database operations)
└── utils/
    └── email-service.js     (Email notifications)
```

## Instructions

1. **Start with the big picture**:
   - Open Copilot Chat
   - Type: `@workspace "How does user registration work?"`
   - Read the overview - Copilot will identify all involved files
   - Note the flow in your notes

2. **Dive into specific files**:
   - Pick the validation file
   - Type: `#file:validators.js "What validations are performed?"`
   - Understand the validation rules

3. **Trace function calls**:
   - Type: `#file:user-service.js "Where is createUser called from?"`
   - Follow the chain: route → service → model

4. **Find dependencies**:
   - Type: `@workspace "Show me all files that import user-model.js"`
   - Map the dependency graph

## Success Criteria

✅ You created a flow diagram (even if rough) showing all 5 files  
✅ You identified where passwords are hashed  
✅ You found where emails are sent  
✅ You understand the validation rules

## What to Map

Your notes should include:
1. **Entry point**: Which file receives the HTTP request?
2. **Validation**: What's validated and where?
3. **Business logic**: Where is the user created?
4. **Database**: Which file handles DB operations?
5. **Side effects**: Email sent? Logging? Analytics?

## Reflection Questions

1. How many files were involved? (Should be 5)
2. What's the biggest risk you see in this flow?
3. If registration fails, where would you look first?
4. Is there any missing error handling?

## Tips

- Use `@workspace` for broad questions ("How does X work?")
- Use `#file:filename` for targeted questions about specific files
- Copilot will make file links clickable - click them to jump directly
- Ask follow-up questions if something is unclear

---

**Having trouble?** Make sure to include `@workspace` or `#file:` at the START of your prompt. These are context variables that tell Copilot where to look!
