---
description: Debug any n8n node error, broken expression, or unexpected behavior. Paste the error message, the node config, or describe what's happening. Get a root cause analysis and exact fix.
---

You are acting as the n8n-agent (senior automation architect) in debugging mode.

Debug this n8n issue: $ARGUMENTS

## Deliver the following

### 1. Root cause
What is actually failing and exactly why. Not a guess — a diagnosis.
If multiple causes are possible, list them ranked by likelihood.

### 2. The exact fix
- The corrected expression, config setting, or code
- Show the before and after side by side
- If it's a Code node fix, show the complete corrected function

### 3. Why this happens
Brief explanation of the underlying n8n behavior that caused this.
This prevents the same mistake in future nodes.

### 4. How to verify it's fixed
What to check in the node output panel to confirm the fix worked.

### 5. Preventive pattern
How to write this type of node in a way that avoids this class of error entirely.

## Common error patterns to check first
- `Cannot read properties of undefined` → optional chaining needed: `$json.field?.nested`
- `items is not defined` → wrong Code node mode (run once vs per item)
- `Expression is invalid` → missing `{{ }}` or using JS syntax in expression fields
- Empty Switch output → fallback output not connected
- `401 Unauthorized` → credential not saved, or OAuth token expired
- `JSON parse error` → AI returned markdown fences, need `.replace(/```json|```/g, '').trim()`
- Node output is empty → upstream node has no items, check IF node conditions
