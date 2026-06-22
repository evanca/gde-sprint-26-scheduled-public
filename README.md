# Codelab: Run a Maintenance Agent on a Schedule with No Open Session

A hands-on lesson in autonomous reliability engineering: you turn a routine
maintenance chore into an **Antigravity 2.0 Scheduled Task** that runs on a
recurring schedule with no chat session open. A maintenance routine scans a
dependency and advisory manifest, regenerates a dated status digest, and prepends
a changelog entry; you register it as a Scheduled Task so it maintains the project
unattended — decoupled from any active session.

**▶️ Start the codelab:** https://happycode.studio/gde-sprint-26-scheduled-public/

## What you'll build

A **Nightly Maintenance Bot**: a status page over a dependency/advisory manifest,
a "run once, exit" maintenance routine that leaves dated artifacts, and an
Antigravity 2.0 Scheduled Task that fires it on a recurring schedule.

![The status page: outdated dependencies, high and moderate advisories, an Action needed banner, and tonight's digest preview](./nightly-maintenance-bot/img/a3113c2f7b417350.png)

## Get the starter files

This repo also hosts the published codelab. Pull down just the `workspace/`
folder with a sparse checkout — that folder is your working directory:

```bash
git clone --no-checkout --depth 1 https://github.com/evanca/gde-sprint-26-scheduled-public.git
cd gde-sprint-26-scheduled-public
git sparse-checkout init --cone
git sparse-checkout set workspace
git checkout
cd workspace
```

- `workspace/` — the Nightly Maintenance Bot (your working directory): the status
  page, a dependency/advisory manifest, a changelog, the task briefs in `tasks/`,
  and `js/maintain.js` where the routine lives. `js/maintain.js` starts as a stub
  (the offline tests are red); you implement it, then run it once and put it on a
  schedule.
- [`reference/`](./reference) — the completed end state, for comparison.

The maintenance logic is pure JavaScript and verified offline with `node --test`
(Node.js 20+) — no agent run needed. Scheduling the run uses the **Antigravity
2.0** desktop app (the scheduled agent runs as Gemini 3.5 Flash).

Follow the [codelab](https://happycode.studio/gde-sprint-26-scheduled-public/)
from here.

---

Google Cloud credits were provided for this project as part of the Agentic Architect Sprint 2026.

#AgenticArchitect #GoogleAntigravity
