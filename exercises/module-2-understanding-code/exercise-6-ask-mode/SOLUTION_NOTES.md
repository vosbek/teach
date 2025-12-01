# Exercise 3 - Solution Notes

## Expected Answers from Ask Mode

### Question 1: Regex Pattern
**Answer**: Password validation regex requiring:
- At least one lowercase letter
- At least one uppercase letter  
- At least one digit
- Minimum 8 characters total
- Only letters and digits allowed

**Teaching point**: Ask mode explains complex patterns clearly

### Question 2: Async Function Error
**Answer**: Missing error handling! Should have try/catch:
```javascript
async function fetchUserData(id) {
  try {
    const response = await fetch(`/api/users/${id}`);
    if (!response.ok) throw new Error('HTTP error');
    return response.json();
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw error;
  }
}
```

**Teaching point**: Ask mode catches bugs in code examples

### Question 3: Reduce Method
**Answer**: `reduce` adds all prices starting from 0:
- acc = 0, price = 10 → acc = 10
- acc = 10, price = 20 → acc = 30  
- acc = 30, price = 30 → acc = 60
- acc = 60, price = 40 → acc = 100
- Returns: 100

**Teaching point**: Ask mode explains iterative processes step-by-step

### Question 4: Closure
**Answer**: `counter()` returns a function that has access to the private `count` variable. Each call to the returned function increments and returns count. The count persists between calls (closure).

**Teaching point**: Ask mode explains advanced concepts clearly

### Question 5: Promise.all Failure
**Answer**: If any promise (including api2()) fails:
- Promise.all immediately rejects
- .catch() block runs with the error
- Other promises may still be running but their results are ignored
- To handle partial failures, use Promise.allSettled() instead

**Teaching point**: Ask mode teaches JavaScript nuances

### Question 6: SQL Query
**Answer**: Returns users who have more than 5 orders, showing:
- User name
- Count of their orders
Left join ensures all users are considered, GROUP BY aggregates orders per user, HAVING filters for >5 orders.

**Teaching point**: Ask mode works across languages (SQL, not just JS)

## Instructor Tips

**Common Student Discoveries**:
- "Ask mode is like having a senior dev next to me!" ✅ Exactly!
- "Can I ask anything?" → Yes, try it! Works for most programming questions
- "It explained regex better than documentation" ✅ That's the power

**If Students Try Agent/Plan Mode**:
- Gently remind: "For this exercise, stay in Ask mode - we'll use the others soon!"
- Show: If you switch  to Agent and ask a question, it will suggest switching

 to Ask

**Advanced Students Might Ask**:
- "Can Ask mode write code?" → It can show examples, but won't apply changes
- "What if Ask doesn't know?" → It will say so, or suggest resources

**Key Teaching Moment**:
> "Ask mode is for understanding. You ask, Copilot explains. No actions taken, just knowledge shared. Use it 100x per day!"

## Expected Timeline

- 30 seconds per question = ~3 minutes total
- Faster students can try asking more complex questions

**Extension Activities** (for early finishers):
- Ask about error messages they've seen before
- Ask "What's the difference between X and Y?" questions
- Try asking in plain English vs technical terms
