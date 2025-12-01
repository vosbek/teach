# Exercise 3: Ask Mode Practice

**Time**: 2 minutes  
**Difficulty**: Beginner  
**Goal**: Learn when and how to use Ask mode for quick questions

## Scenario

You're reviewing legacy code and have quick questions that need immediate answers. Practice using **Ask mode only** - not Agent or Plan.

## Instructions

1. **Switch to Ask mode** in Copilot Chat (click the mode dropdown, select "Ask")

2. **Answer these 6 code questions** using Ask mode:

### Question 1: Regex Pattern
```javascript
const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
```
**Ask**: "What does this regex pattern match?"

### Question 2: Async Function
```javascript
async function fetchUserData(id) {
  const response = await fetch(`/api/users/${id}`);
  return response.json();
}
```
**Ask**: "What's wrong with this async function?"

### Question 3: Array Method
```javascript
const prices = [10, 20, 30, 40];
const total = prices.reduce((acc, price) => acc + price, 0);
```
**Ask**: "How does reduce work in this example?"

### Question 4: Closure
```javascript
function counter() {
  let count = 0;
  return function() {
    return ++count;
  };
}
```
**Ask**: "Explain how this closure works"

### Question 5: Promise
```javascript
Promise.all([api1(), api2(), api3()])
  .then(results => console.log(results))
  .catch(err => console.error(err));
```
**Ask**: "What happens if api2() fails?"

### Question 6: SQL Query
```sql
SELECT u.name, COUNT(o.id) as order_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id
HAVING COUNT(o.id) > 5;
```
**Ask**: "What does this query return?"

## Success Criteria

✅ You stayed in Ask mode (didn't switch to Agent or Plan)  
✅ You got clear, concise answers to all 6 questions  
✅ You understand WHEN to use Ask mode

## When to Use Ask Mode

**✅ Use Ask Mode When**:
- You need to understand what code does
- Quick clarification questions ("What's this?", "How does X work?")
- Learning syntax or language features
- Understanding error messages

**❌ Don't Use Ask Mode When**:
- You want Copilot to write or refactor code (use **Agent mode**)
- You need a multi-step plan (use **Plan mode**)
- You want code changes applied

## Reflection

After completing these questions, answer in your notes:
1. How is Ask mode different from just googling?
2. Would Ask mode have been helpful earlier in your career?
3. What type of questions work best in Ask mode?

---

**Tip**: Ask mode is your "quick reference teammate". Use it constantly while coding!
