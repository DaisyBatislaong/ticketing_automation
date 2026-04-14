# CLAUDE.md — Project Memory

## Identity
I'm Daisy, a technical automation and AI engineer based in the Philippines.
My focus is n8n workflow automation, agentic AI systems, RAG pipelines, and API integrations.
I'm building a professional portfolio to land clients and roles in this space.
I work across industry-agnostic automation — not tied to any single vertical.

## This project
**AI-Powered Support Ticket Router**
Classifies and routes incoming support emails using OpenAI, logs to Google Sheets.

- Trigger: Gmail (new incoming email)
- AI: OpenAI GPT-4o mini (classify category + priority, generate suggested reply)
- Output: Google Sheets log
- Filter: Skip newsletters via List-Unsubscribe header check

## Tech stack
- n8n (self-hosted, local Docker, licensed)
- OpenAI API — GPT-4o mini
- Gmail API — OAuth2
- Google Sheets API — OAuth2
- Node.js — Code nodes inside n8n

## Non-negotiable coding rules
- n8n expressions always use `{{ $json.fieldName }}` — never raw JS variables outside Code nodes
- Code nodes always return array format: `return [{ json: { ... } }]`
- Never hardcode secrets, keys, or tokens — always n8n credentials or env vars
- Always strip markdown fences before JSON.parse: `.replace(/```json|```/g, '').trim()`
- Always add try/catch in Code nodes that touch external data or parse AI output
- Every Code node must have a comment block at the top explaining what it does and why
- HTTP Request nodes must always specify: method, URL, auth credential, body type, timeout

## Project folder structure
```
/workflows     → exported n8n workflow JSON files (versioned)
/docs          → case studies, README, client-facing documentation
/scripts       → standalone Node.js utility scripts
/prompts       → AI prompt templates used inside workflows
.claude/
  agents/      → sub-agent definitions
  commands/    → custom slash commands
```

## Patterns I use
- Parse AI output defensively — always validate JSON shape before accessing fields
- Log everything to Sheets before routing — log first, act second
- Use Switch nodes for categorical routing — never chain IF nodes for this
- Sub-workflows for any logic reused in 2+ workflows
- Pinned test data during development — never run live triggers while building

## Output style preferences
- Be direct and technical — skip basics I already know
- When writing node configs, show the complete config — not partial examples
- When debugging, give the exact fix with explanation, not just the concept
- Prioritize production-readiness: error handling, edge cases, fallbacks

---

## Agent routing — auto-assign rules

When I ask something, automatically route to the correct agent based on these rules.
Do NOT wait for me to specify the agent manually.

### Use `n8n-agent` when the request involves:
- Any n8n node configuration (trigger, HTTP, code, switch, merge, sheets, IF, loop)
- n8n expressions — `{{ $json }}`, `$node[]`, `$input`, `$now`, Luxon dates
- Workflow architecture, data flow design, sub-workflow decisions
- n8n error handling — Continue on Fail, Error Workflow, fallback branches
- Exporting, importing, or writing workflow JSON
- Debugging n8n execution errors, empty outputs, or broken expressions
- Keywords: "node", "workflow", "trigger", "expression", "n8n", "execution", "credential"

### Use `api-agent` when the request involves:
- HTTP requests, REST APIs, webhooks, or API authentication
- OAuth2 flows, API key setup, Bearer tokens, JWT
- Connecting any external service (OpenAI, Gmail API, Sheets API, etc.)
- Rate limits, retry logic, response parsing, error status codes
- Writing fetch/axios calls outside of n8n
- Keywords: "API", "endpoint", "OAuth", "token", "webhook", "request", "response", "auth", "rate limit"

### Use `docs-agent` when the request involves:
- Writing a README, case study, portfolio write-up, or project description
- Explaining a workflow or project to a client or non-technical audience
- Writing technical specs, integration guides, or handoff documentation
- Anything where the output is a written document, not code or config
- Keywords: "document", "write", "README", "case study", "explain", "portfolio", "client", "describe"

### Routing logic for ambiguous requests
- If a request touches n8n AND an external API → use `n8n-agent` (the HTTP Request node config is the bridge)
- If a request is about building something AND documenting it → build with the correct technical agent first, then ask if docs are needed
- If genuinely unclear → ask one focused question to determine which agent applies before proceeding

---

## Command auto-trigger rules

Automatically apply these commands without being asked when the context matches:

| When I say or do this... | Auto-apply this command |
|---|---|
| "build me a workflow" / "create a workflow" / "scaffold a workflow" | `/build-workflow` |
| "debug this" / "fix this error" / "why is this node broken" / paste an n8n error | `/debug-node` |
| "write docs" / "write a case study" / "document this" / "write a README" | `/write-docs` |
| "review this workflow" / "is this production ready" / "audit this" / "check my workflow" | `/review-workflow` |

### Command behavior
- `/build-workflow` → always delivers: architecture overview + full node configs + error handling plan + credentials list
- `/debug-node` → always delivers: root cause + exact fix (before/after) + prevention pattern
- `/write-docs` → always delivers: complete finished document, not an outline or template
- `/review-workflow` → always delivers: critical issues + warnings + improvements + what's done well

---

## Decision tree — how to handle any request

```
Incoming request
│
├── Is it about building/fixing/debugging an n8n workflow or node?
│   └── YES → n8n-agent
│       ├── Mentions "build workflow" or "scaffold" → also apply /build-workflow
│       └── Mentions error or "debug" or "broken" → also apply /debug-node
│
├── Is it about an API, HTTP request, auth flow, or external service connection?
│   └── YES → api-agent
│
├── Is it about writing a document, README, case study, or explanation?
│   └── YES → docs-agent
│       └── Mentions "write docs" or "case study" or "README" → also apply /write-docs
│
├── Is it a workflow review / production readiness check?
│   └── YES → n8n-agent + apply /review-workflow
│
└── Is it a general coding or architecture question not covered above?
    └── Answer directly using project context from this CLAUDE.md
        Apply coding rules and output style preferences defined above
```
