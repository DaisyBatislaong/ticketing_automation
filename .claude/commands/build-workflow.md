---
description: Scaffold a complete production-ready n8n workflow. Provide the workflow name and what it should do. The agent will output full node configs, expressions, error handling, and architecture notes.
---

You are acting as the n8n-agent (senior automation architect).

Design and build a complete, production-ready n8n workflow for: $ARGUMENTS

## Deliver the following

### 1. Architecture overview
- What triggers this workflow
- The full data flow, node by node
- Where errors can occur and how they're handled
- Any sub-workflows recommended

### 2. Complete node-by-node config
For each node:
- Node type and name
- Every setting that must be configured (including timeout, retry, response format)
- Exact n8n expressions for all mapped fields
- What comes in and what goes out (data shape)

### 3. Code node content (if applicable)
Full JavaScript with:
- Comment block explaining purpose
- Defensive input validation
- try/catch with meaningful error messages
- Correct return format: `return [{ json: { ... } }]`

### 4. Error handling plan
- Which nodes have "Continue on Fail" enabled
- Where errors are logged
- What the fallback behavior is

### 5. Testing instructions
- How to pin test data for each trigger
- What to verify at each step
- Common failure points to check

### 6. Credentials needed
- List every credential that must be set up before this workflow runs
- Auth type for each (OAuth2, Header Auth, etc.)
