# Exercise 12: Spec-Kit Hands-On

**Time**: 12 minutes  
**Difficulty**: Advanced  
**Goal**: Use GitHub Spec-Kit to create a modernization specification and implementation plan

## Scenario

Your legacy monolithic authentication system is a security nightmare. Management approved a migration to OAuth2 with Microsoft Entra ID. Before writing ANY code, you need a comprehensive spec that non-technical stakeholders can review and developers can implement from.

## Files Provided

- `current-state.md` - Documentation of existing auth system
- `requirements.md` - Business requirements for OAuth2 migration

## Instructions

### Part 1: Read Current State (2 min)

1. **Open and read** `current-state.md`
2. **Understand the problems**:
   - What's wrong with current auth?
   - What risks exist?
   - Why migrate to OAuth2?

### Part 2: Write the Specification (5 min)

1. **Create** `oauth2-migration.spec.md`

2. **Write specification** with these sections:

   **Current State**:
   - What exists today
   - Known problems
   - Technical debt

   **Target State**:
   - What you're building
   - OAuth2 with Microsoft Entra ID
   - Expected improvements

   **Requirements**:
   - **Security**: Token rotation, MFA, audit logging
   - **Compatibility**: Dual-auth during migration, gradual rollout
   - **Performance**: Auth latency < 200ms
   - **Compliance**: GDPR, SOC2

3. **Be SPECIFIC**: Include acceptance criteria, metrics, constraints

### Part 3: Generate Implementation Plan (3 min)

**If Spec-Kit is available**:
```bash
specify generate-plan oauth2-migration.spec.md
```

**If Spec-Kit NOT available** (likely):
1. Copy your spec
2. Switch to **Plan mode** in Copilot
3. Paste spec and prompt:
   ```
   Based on this specification, generate a detailed implementation plan with phases, dependencies, risks, and rollback strategy
   ```

### Part 4: Review & Iterate (2 min)

1. **Review the generated plan**:
   - Does it address all requirements?
   - Are risks identified?
   - Is timeline realistic?
   - Migration strategy safe?

2. **Ask Plan to refine**:
   ```
   Add more detail on the rollback procedure if OAuth provider has an outage
   ```

3. **Identify 3 implementation risks** from the plan

## Success Criteria

✅ You wrote a comprehensive spec (Current → Target → Requirements)  
✅ Plan was generated (Spec-Kit or Plan mode)  
✅ Plan includes phases, dependencies, risks  
✅ You identified 3+ implementation risks  
✅ Plan has rollback strategy

## What a Good Spec Looks Like

```markdown
# OAuth2 Migration Specification

## Current State
- Custom JWT implementation (2018, no library)
- Hardcoded 24-hour session timeout
- No token refresh
- No MFA support
- Sessions stored in memory (lost on restart)
- Secret key in environment variable (no rotation)

## Target State
- OAuth2 with Microsoft Entra ID
- Token refresh with sliding expiration
- MFA enforced for admin roles
- Session persistence in Redis
- Zero-trust architecture
- Configurable policies per role

## Requirements

### Security
- All tokens must support rotation
- MFA required for privileged access
- Comprehensive audit logging (who, what, when)
- GDPR-compliant credential storage

### Compatibility
- Zero downtime migration
- Dual-auth support (JWT + OAuth2) for 60 days
- Auto-migrate users on next login
- Rollback capability if <90% adoption

### Performance
- Auth latency <200ms (p95)
- Support 1000 concurrent auth requests
- Token validation cacheable (5-minute TTL)

### Compliance
- SOC2 audit trail
- GDPR right-to-deletion support
- Session termination on account closure
```

## Reflection Questions

1. How long would writing this spec take without AI?
2. Would non-technical stakeholders understand your spec?
3. How does spec-first compare to code-first?
4. What risks did the generated plan identify?

---

**Pro Tip**: Spec-Kit bridges product/engineering. Product writes requirements, Spec-Kit generates technical plan, engineers execute. Everyone stays aligned!
