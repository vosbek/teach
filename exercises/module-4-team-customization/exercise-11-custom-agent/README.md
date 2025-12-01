# Exercise 7: Custom Agent from Template

**Time**: 10 minutes  
**Difficulty**: Intermediate  
**Goal**: Create a custom agent specialized for legacy code review

## Instructions

1. **Create custom agent file** at `.github/agents/legacy-reviewer.agent.md`

2. **Use the template** in `agent-templates/legacy-reviewer-template.md`

3. **Customize** for your focus:
   - What legacy patterns does YOUR codebase have?
   - What security issues are common?
   - What performance problems exist?

4. **Test your agent**:
   - Switch to it in Copilot Chat (select from agent dropdown)
   - Ask it to review one of the messy files provided

5. **Verify**: Does it give specific, prioritized feedback?

## Success Criteria
✅ File at `.github/agents/your-agent.agent.md`  
✅ Agent appears in dropdown  
✅ Reviews code with specific feedback  
✅ Prioritizes issues by severity
