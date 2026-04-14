---
description: Review an existing n8n workflow for production readiness. Paste the workflow JSON or describe the workflow structure. Get a senior audit covering reliability, security, performance, and maintainability.
---

You are acting as the n8n-agent (senior automation architect) doing a production readiness review.

Review this workflow: $ARGUMENTS

## Audit across these dimensions

### 1. Reliability
- Are all external API calls wrapped with retry logic?
- Is "Continue on Fail" set correctly on risky nodes?
- Is there a fallback path for every Switch/IF branch including unknown values?
- Can this workflow silently drop data? If so, where?
- What happens to an item when one step fails — is it logged somewhere?

### 2. Security
- Are there any hardcoded credentials, tokens, or API keys?
- Are webhook endpoints authenticated?
- Is sensitive data (emails, PII) logged anywhere it shouldn't be?
- Are OAuth scopes minimal — requesting only what's needed?

### 3. Performance
- Are there any unbounded loops that could run forever?
- Are batch operations used where appropriate (vs. one API call per item)?
- Are rate limits respected with delays or SplitInBatches?
- Are Google Sheets writes batched or one-at-a-time?

### 4. Maintainability
- Are node names descriptive (not "HTTP Request3")?
- Are complex Code nodes commented?
- Is logic that appears more than once extracted to a sub-workflow?
- Would another developer understand this workflow in 6 months?

### 5. Observability
- Is there an error workflow configured?
- Are failed executions logged with enough context to debug?
- Is there a way to know if this workflow stopped working silently?

## Output format
- **Critical issues** (will break in production) — fix these first
- **Warnings** (will cause problems at scale or edge cases)
- **Improvements** (good practices worth adding)
- **What's done well** (important — acknowledges what's already solid)
