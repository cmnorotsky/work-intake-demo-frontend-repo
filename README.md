# Frontend Repo

Welcome to the Frontend team's repository!

This repo is part of the **Intake & Delivery** workflow managed at the org level.

## 🔗 Intake & Delivery Integration

- **Intake requests** live in: [accenture-engineering-lab/work-intake](https://github.com/accenture-engineering-lab/work-intake)
- **Delivery issues** in this repo are labeled with `from-intake`
- **Org project:** [Intake & Delivery](https://github.com/orgs/accenture-engineering-lab/projects) — track all work across repos

## 📋 Creating an Issue

If your issue comes from an **intake request**:

1. Add label: `from-intake`
2. Reference the intake issue in the description:
   ```markdown
   ## Related Intake Request
   Part of: [accenture-engineering-lab/work-intake#42](https://github.com/accenture-engineering-lab/work-intake/issues/42)
   ```
3. Add to org Project "Intake & Delivery"
4. Set Project fields:
   - Status: Planned (or In progress)
   - Priority: (copy from intake)
   - Domain: Frontend
   - Target repo(s): work-intake-demo-frontend-repo

## 📖 Using Copilot Agents

When creating delivery issues from a plan, use the **Delivery Issue Writer** agent:

→ [accenture-engineering-lab/work-intake/agents/4-delivery-issue-agent.md](https://github.com/accenture-engineering-lab/work-intake/blob/main/agents/4-delivery-issue-agent.md)

When writing a PR, use the **PR Scribe** agent:

→ [accenture-engineering-lab/work-intake/agents/5-pr-agent.md](https://github.com/accenture-engineering-lab/work-intake/blob/main/agents/5-pr-agent.md)

## 📂 Agents Directory (Local Copy)

Optional: Copy agents to this repo under `.agents/` folder. See [SYNC.md](https://github.com/accenture-engineering-lab/work-intake/blob/main/SYNC.md) in work-intake for sync strategies.

## 🚀 Workflow Overview

```
Requester submits intake in work-intake
          ↓
Triager generates delivery plan (Copilot)
          ↓
Implementer creates delivery issues here (labeled from-intake)
          ↓
Developer builds and submits PR
          ↓
Triager closes intake when all work is done
```

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📚 Resources

- [Intake & Delivery Docs](https://github.com/accenture-engineering-lab/work-intake)
- [Setup Guide](https://github.com/accenture-engineering-lab/work-intake/blob/main/SETUP.md)
- [Demo Instructions](https://github.com/accenture-engineering-lab/work-intake/blob/main/INSTRUCTIONS.md)
- [Workflow Agents](https://github.com/accenture-engineering-lab/work-intake/tree/main/agents)

---

**Questions?** Reach out in `#eng-intake` or see the work-intake README.
