# Exercise 1: Deep Dive with /explain

**Time**: 5 minutes  
**Difficulty**: Beginner  
**Goal**: Master the `/explain` command to understand complex legacy code

## Scenario

You've just joined an e-commerce company. The payment processing system is critical but poorly documented. Your first task: understand how payments are processed before making any changes.

## Instructions

1. Open `payment-processor.js` in this directory
2. You'll see three functions marked with comments: `Function 1`, `Function 2`, and `Function 3`
3. For each function:
   - Select the entire function (click line number, drag to end)
   - Open Copilot Chat (Ctrl+Shift+I / Cmd+Shift+I)
   - Type: `/explain`
   - Read the explanation
   - Ask ONE follow-up question, such as:
     - "What are the edge cases?"
     - "Why was this approach used?"
     - "What could go wrong here?"

## Success Criteria

✅ You understand what each function does  
✅ You identified at least one edge case per function  
✅ You asked thoughtful follow-up questions

## What to Look For

- Payment validation logic
- Error handling (or lack of it)
- Security concerns
- Performance issues
- Magic numbers without explanation

## Reflection Questions

After completing this exercise, answer in your notes:
1. What surprised you most about the payment logic?
2. What's the biggest risk you identified?
3. If you had to refactor one function, which would it be and why?

## Next Steps

In a real scenario, you'd:
- Document your findings
- Share risks with the team
- Plan refactoring with `/plan` mode (covered in Module 2!)

---

**Having trouble?** Make sure you're selecting the ENTIRE function before using `/explain`. Copilot needs context!
