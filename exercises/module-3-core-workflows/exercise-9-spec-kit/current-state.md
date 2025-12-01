# Current Authentication System - State Assessment

## Overview

Our authentication system was built in 2018 as a "temporary" solution. It's still running in production 7 years later, serving 50,000+ active users.

## Architecture

### Components

**Authentication Service** (`auth-service.js`):
- Custom JWT implementation (no library - "for performance")
- HMAC-SHA256 signing with hardcoded secret
- 24-hour session timeout (not configurable)
- Sessions stored in memory (lost on server restart)

**User Database** (`users` table in PostgreSQL):
- Username/email + bcrypt hashed password
- No password reset flow
- No email verification
- No account recovery mechanism

**Authorization** (`middleware/auth.js`):
- Simple role-based access: `admin`, `manager`, `user`
- Roles hardcoded in database
- No fine-grained permissions
- No audit logging

## Known Problems

### Security Issues

1. **No Token Refresh**: Users stay logged in for 24 hours, no re-authentication
2. **No MFA**: Passwords only, no two-factor authentication
3. **Secret Key Management**: JWT secret in environment variable, never rotated
4. **Session Fixation**: Session IDs predictable
5. **No Audit Trail**: No logging of authentication events
6. **Weak Password Policy**: Minimum 8 characters, no complexity requirements
7. **No Account Lockout**: Unlimited login attempts (brute force vulnerable)

### Operational Issues

1. **Memory Sessions**: Server restart logs everyone out
2. **No SSO**: Each application has separate login
3. **Mobile Unfriendly**: Web-only, no mobile SDK
4. **Partner Integration Hard**: Custom auth makes B2B integrations difficult
5. **Compliance Risk**: Not GDPR/SOC2 compliant

### Technical Debt

1. **Custom JWT**: Doesn't follow standards, hard to maintain
2. **No Monitoring**: Can't track failed logins, suspicious activity
3. **No Rate Limiting**: Authentication endpoints unprotected
4. **Hardcoded Timeouts**: Can't adjust per user/role
5. **No Password Reset**: Users call support to reset (costly)

## Business Impact

- **Support Costs**: 30% of tickets are password resets
- **Security Incidents**: 3 breaches in 2 years (credential stuffing)
- **Compliance Gap**: Failed SOC2 audit, authentication cited
- **Partner Friction**: Lost 2 enterprise deals due to lack of SSO
- **User Frustration**: NPS score 6.2 (authentication cited as pain point)

## Why Migrate Now?

1. **Security Mandate**: CSO requires MFA by Q1 2026
2. **Enterprise Sales**: SSO is table stakes for enterprise deals
3. **Compliance**: SOC2 renewal requires modern auth
4. **Technical Risk**: Original developer left, no one fully understands custom JWT
5. **Developer Experience**: New hires expect OAuth, not custom auth

## Migration Constraints

- **Zero Downtime**: 24/7 service, can't take auth offline
- **100K+ Users**: Must migrate seamlessly
- **5 Integrated Apps**: All depend on current JWT tokens
- **No User Disruption**: Users shouldn't notice migration
- **Budget**: $150K allocated for migration (3 months of eng time)

## Success Criteria for New System

- MFA for all admin users
- SSO with Microsoft Entra ID (primary provider)
- Token refresh with configurable timeouts
- Comprehensive audit logging
- Password reset self-service
- SOC2 compliant
- <200ms authentication latency (current: 50ms)
- Support 2x current load (100K concurrent users)
