# Exercise 5 - Solution Notes

## Expected Plan from Plan Mode

### Typical Plan Structure

Plan mode should generate a comprehensive migration strategy with ~4-6 phases:

**Phase 1: Preparation & Analysis (2-3 weeks)**
- Audit all SOAP clients and usage patterns
- Set up dual-stack infrastructure (SOAP + REST can run side-by-side)
- Create REST API design (RESTful resource mapping)
- Define versioning strategy (e.g., `/v1/` in URL)
- Set up monitoring/metrics for both APIs

**Phase 2: REST API Development (4-6 weeks)**
- Build REST endpoints mirroring SOAP operations:
  - `POST /v1/orders` (createOrder)
  - `GET /v1/orders/:id` (getOrder)
  - `PATCH /v1/orders/:id/status` (updateOrderStatus)
  - `DELETE /v1/orders/:id` (cancelOrder)
  - `GET /v1/customers/:id/orders` (listOrders)
  - etc.
- Implement API gateway/proxy to route to SOAP backend initially
- Add comprehensive API documentation (OpenAPI/Swagger)
- Build test suite for REST endpoints

**Phase 3: Gradual Client Migration (3-6 months)**
- Migrate internal tools first (lowest risk)
- Then web application (gradual rollout, feature flags)
- Mobile apps next (require app updates)
- Partner integrations last (requires coordination)
- Keep SOAP running in parallel
- Monitor metrics: latency, error rates, adoption percentage

**Phase 4: Backend Modernization (2-3 months)**
- Once REST proves stable, optimize backend
- Replace SOAP-specific code with REST-native implementation
- Improve data models for REST patterns
- SOAP facade calls REST backend (reverse the dependency)

**Phase 5: SOAP Deprecation (6+ months)**
- Announce SOAP deprecation timeline (12 months notice)
- Provide migration guides and support for partners
- Monitor SOAP usage decline
- When < 5% traffic, enter maintenance mode
- When < 1% traffic, sunset SOAP completely

**Phase 6: Cleanup**
- Remove SOAP infrastructure
- Archive SOAP documentation
- Update all documentation to REST-only

### Key Risks Identified

Plan should call out:
1. **Client Breaking**: Existing SOAP clients break during migration
   - Mitigation: Run both in parallel, no forced migration
2. **Data Consistency**: SOAP and REST see different data
   - Mitigation: Shared database, transaction handling
3. **Performance Regression**: REST slower than SOAP
   - Mitigation: Performance testing, optimization, caching
4. **Partner Resistance**: Partners refuse to migrate
   - Mitigation: Long deprecation window, migration support
5. **Feature Parity**: REST missing SOAP features
   - Mitigation: Feature checklist, comprehensive testing

### Rollback Strategy

Should include:
- Feature flags to toggle REST on/off per client
- Ability to route all traffic back to SOAP immediately
- Database migration rollback procedures
- Communication plan for rollback announcement

### Monitoring & Metrics

Should cover:
- API response times (SOAP vs REST comparison)
- Error rates per endpoint
- Client adoption percentages
- Traffic split (SOAP % vs REST %)
- Success metrics: 90% REST adoption in 12 months

## Instructor Tips

**Common Student Reactions**:
- "This is way more detailed than I expected!" ✅ Yes, Plan mode is thorough
- "Can I use this plan to actually do the migration?" → Absolutely!
- "How does it know all this?" → Trained on thousands of API migrations

**If Plan Asks Unexpected Questions**:
- Encourage students to think through answers (good practice!)
- Questions like:"Which clients are most critical?", "What's your risk tolerance?" are valuable

**Advanced Students Might Notice**:
- Plan uses industry best practices (API versioning, feature flags, gradual rollout)
- Realistic timelines (doesn't say "2 weeks")
- Considers organizational factors (partner coordination)

**Key Teaching Moment**:
> "Without Plan mode, you'd start coding REST endpoints and discover the client migration problem 3 months in. Plan mode thinks through the ENTIRE journey before you write line one. This is code prevention - preventing bad code by planning first!"

## Expected Timeline

- 2 min: Initial prompt + answering clarifying questions
- 2 min: Review generated plan, take notes
- 2 min: Iterate (add rollback, metrics)
- 1 min: Final reflection

**Students Finishing Early Can**:
- Ask Plan: "What tools should we use for this migration?"
- Request: "Add a cost estimate for this migration"
- Explore: "What if we had only 1 month instead of 12?"

## Real-World Value

This exercise mimics actual architecture planning. In real companies:
- Senior architects would spend days creating this plan
- Plan mode does it in minutes
- Students learn migration strategy thinking
- Prevents "cowboy coding

" anti-patterns
