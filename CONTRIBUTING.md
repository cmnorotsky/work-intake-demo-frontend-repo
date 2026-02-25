# Contributing to Frontend Repo

## Intake Workflow Integration

If your work comes from an **intake request**, follow these steps:

### Creating a Delivery Issue

1. **Add label:** `from-intake`
2. **Link the intake:**
   ```markdown
   ## Related Intake Request
   This is part of: accenture-engineering-lab/work-intake#<number>
   ```
3. **Add to org Project:** "Intake & Delivery"
4. **Set Project fields:**
   - Status: Planned
   - Priority: (copy from intake)
   - Domain: Frontend
   - Target repo(s): work-intake-demo-frontend-repo

### Using Copilot to Draft Issues

Use the **Delivery Issue Writer** agent from work-intake:

```
Open Copilot Chat → Paste from agents/4-delivery-issue-agent.md →
Include deliverable text + intake link → Copy output → Create issue here
```

See: [accenture-engineering-lab/work-intake/agents](https://github.com/accenture-engineering-lab/work-intake/tree/main/agents)

### Creating a PR

Use the **PR Scribe** agent:

```
Open Copilot Chat → Paste from agents/5-pr-agent.md →
Include delivery issue + changes → Copy output → Paste in PR description
```

PR should include:
- Title (matches issue title)
- Context & links to delivery issue
- What changed
- How to test (step-by-step)
- Risks & monitoring
- Rollout notes

Link the issue: `Closes #<number>`

## Issue Types

- **from-intake** — work from planned intake requests
- **bug** — production or quality issues
- **tech-debt** — refactoring, optimization, cleanup
- **docs** — documentation, guides, runbooks

## Branch Naming

```
feature/intake-42-export-csv
bugfix/issue-123-null-pointer
docs/api-README
refactor/component-cleanup
```

## PR Review Checklist

- [ ] Tests pass
- [ ] Code review approved
- [ ] Metrics/monitoring configured (if applicable)
- [ ] Docs updated
- [ ] Related intake issue linked
- [ ] Acceptance criteria met

## Questions?

- See [work-intake/CONTRIBUTING.md](https://github.com/accenture-engineering-lab/work-intake/blob/main/CONTRIBUTING.md)
- Slack: `#eng-intake`
- Org workflow: [work-intake](https://github.com/accenture-engineering-lab/work-intake)
