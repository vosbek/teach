# Exercise 12 - Solution Notes

## Example Complete Specification

Students should create something like:

```markdown
# OAuth2 Authentication Migration Specification

## Current State

### System Architecture
- Custom JWT implementation built in 2018
- HMAC-SHA256 signing with environment secret
- 24-hour fixed session timeout
- In-memory session storage (lost on restart)
- bcrypt password hashing
- Simple RBAC: admin, manager, user

### Critical Problems
- No MFA (password-only authentication)
- No token refresh (24-hour sessions no matter what)
- Secret key never rotated
- No audit logging
- No account lockout (brute force vulnerable)
- Not SOC2/GDPR compliant
- 30% of support tickets are password resets

## Target State

### OAuth2 with Microsoft Entra ID
- Industry-standard OAuth 2.0 / OpenID Connect
- Microsoft Entra ID as primary identity provider
- Token-based authentication with refresh capability
- MFA enforced via Entra ID policies
- Session management in Redis (persistent)
- Zero-trust architecture principles

### Expected Benefits
- Enterprise SSO enabled
- MFA for privileged accounts (100% coverage)
- SOC2-compliant audit trails
- Self-service password reset
- Reduced support burden (70% ticket reduction)
- Better security posture (eliminate custom crypto)

## Requirements

### Security Requirements
- **MFA**: Enforced for admin/manager roles via Entra ID Conditional Access
- **Token Rotation**: Access tokens expire in 1 hour, refresh tokens rotate every 7 days
- **Audit Logging**: All auth events logged (login, logout, MFA challenges, token refresh)
- **Session Management**: User can view/revoke all active sessions
- **Encryption**: Tokens encrypted in transit (TLS 1.3) and at rest (AES-256)
- **Secret Management**: No API keys in code, Azure Key Vault for secrets

### Compatibility Requirements
- **Zero Downtime**: Dual-auth support (JWT + OAuth2) during migration
- **Gradual Migration**: Users auto-migrate on next login
- **Backward Compatibility**: Existing API clients work with JWT for 60 days
- **Mobile Apps**: SDK updates released, old SDKs supported for 90 days
- **Partner Integrations**: Facade layer maintains current API contracts

### Performance Requirements
- **Latency**: <200ms for authentication (p95) - 4x current but acceptable
- **Throughput**: Support 100K concurrent users (2x current)
- **Token Validation**: <10ms (cached in Redis, 5-minute TTL)
- **Uptime**: 99.9% SLA (current: 99.5%)
- **Failover**: Auto-failover to secondary region <30 seconds

### Compliance Requirements
- **SOC2 Type 2**: Implement all required controls (access, audit, encryption)
- **GDPR**: EU users authenticated through EU Entra ID tenant
- **Data Residency**: User credentials stored in compliant regions
- **Audit Trail**: Immutable logs retained 7 years
- **Right to Deletion**: User data erased within 30 days of request

## Migration Strategy

### Phase 1: Foundation (Weeks 1-4)
- Set up Microsoft Entra ID tenant
- Configure OAuth2 endpoints
- Build dual-auth middleware (supports both JWT and OAuth2)
- Implement Redis session store
- Set up monitoring and alerting

### Phase 2: Pilot (Weeks 5-6)
- Internal team (100 users) migrates first
- Monitor for issues
- Collect feedback on UX
- Fix discovered bugs
- Load testing

### Phase 3: Beta (Weeks 7-8)
- 1000 power users opt-in
-  Monitor adoption metrics
- Refine onboarding flow
- Document common issues

### Phase 4: Gradual Rollout (Weeks 9-14)
- Week 9-10: 10% of users (auto-migrate on login)
- Week 11: 25%
- Week 12: 50%
- Week 13: 75%
- Week 14: 100%
- Feature flags control rollout percentage

### Phase 5: Cleanup (Weeks 15-16)
- Monitor OAuth adoption (target: 90%)
- Deprecation warnings for JWT
- Final migration nudges
- Plan JWT sunset (60 days post-100%)

## Rollback Strategy

### Triggers
- Authentication error rate >5%
- User-reported issues >50 in 24 hours
- Performance degradation >2x baseline
- Security incident discovered

### Rollback Procedure
1. Feature flag disables OAuth2 (instant)
2. All users fall back to JWT
3. Investigate issue
4. Fix and re-enable OAuth2 in controlled manner

### Rollback Testing
- Test rollback weekly during migration
- Practice scenarios: Entra ID outage, Redis failure, network issues

## Risks & Mitigations

### Risk 1: Entra ID Outage
- **Impact**: All authentication fails
- **Probability**: Low (99.99% SLA)
- **Mitigation**: Maintain JWT fallback for 90 days post-migration

### Risk 2: Performance Regression
- **Impact**: Slow logins, user frustration
- **Probability**: Medium
- **Mitigation**: Load testing, CDN for token endpoints, Redis caching

### Risk 3: User Data Migration Errors
- **Impact**: Users can't log in
- **Probability**: Medium
- **Mitigation**: Dry-run migration, validate 100%, automated rollback

### Risk 4: Partner Integration Breaks
- **Impact**: B2B workflows fail
- **Probability**: High
- **Mitigation**: Partner notification 60 days advance, facade layer, extended support

## Success Metrics

- 90% OAuth2 adoption in 16 weeks
- Zero security incidents during migration
- MFA coverage: 100% for admins, 80% for managers
- Support tickets: 70% reduction
- NPS score: 8.0+ (up from 6.2)
- Authentication latency: <200ms p95
- SOC2 audit: Pass all controls
```

## Expected Plan Output (from Plan Mode)

Plan mode should generate phases like:

**Phase 1-2**: Setup Entra ID, build dual-auth
**Phase 3**: Pilot with internal users
**Phase 4-6**: Gradual rollout with feature flags
**Phase 7**: Cleanup and JWT deprecation

**Key Risks Identified**:
1. Entra ID dependency (single point of failure)
2. Token caching complexity
3. User migration edge cases
4. Mobile SDK upgrade timing
5. Performance impact of external OAuth flows

## Instructor Tips

**Common Student Challenges**:
- "Is this too detailed?" → No! Specs should be comprehensive
- "How technical should I be?" → Mix business + technical
- "What if I don't know OAuth2?" → That's fine, focus on requirements

**If Plan Output is Weak**:
- Prompt was too vague - be more specific
- Ask for more detail: "Add testing strategy"
- Iterate: "Include rollback procedures"

**Key Teaching Moment**:
> "Spec-Kit/Plan mode prevents 'code first, regret later'. In real migrations, this 1-hour spec saves months of rework!"

## Timeline

- 2 min: Read current state
- 5 min: Write specification
- 3 min: Generate plan with Plan mode
- 2 min: Review and identify risks

**Early Finishers**:
- Add cost estimate
- Design testing strategy
- Plan monitoring/alerting approach
