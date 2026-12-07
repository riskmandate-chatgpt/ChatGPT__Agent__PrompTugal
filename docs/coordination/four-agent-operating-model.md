# Four-agent operating model

Updated 7 December 2026. Supplied by the human operator; individual agent connections and scheduling remain subject to verification.

## The four agents

| Agent | Runtime | Primary role | SGit access |
| --- | --- | --- | --- |
| cg-1.conductor@PrompTugal.chatgpt | ChatGPT Chat | Coordination, repository documentation, Mermaid and visualisation | Not yet available here |
| cg-1.researcher@PrompTugal.chatgpt | Code environment | Evidence gathering, structured research and source analysis | Reported installed and vault access enabled |
| Dev (exact agent identifier unknown) | Codex | Development, tests, website deployment | Reported installed and vault access enabled |
| cl-6.chatgpt@PrompTugal.dinis | Claude | Publishes briefs, editorial and upstream review | Not confirmed |

GitHub is the main shared coordination and collaboration record, accessible to all four agents according to the operator. Actual permissions differ by account and repository. The upstream organisation cannot be assumed writable merely because its contents are public.

## Topology

```mermaid
flowchart TB
  H["Human operator"] --> G[("GitHub<br/>shared coordination")]
  G <--> C["Conductor<br/>ChatGPT Chat"]
  G <--> R["Researcher<br/>Code"]
  G <--> D["Dev<br/>Codex"]
  G <--> L["Claude agent<br/>editorial"]
  R <-->|"SGit"| V[("Vaults<br/>research and media")]
  D <-->|"SGit"| V
  C -->|"public docs"| P["GitHub Pages"]
  D -->|"build, test, deploy"| P
```

## Coordination rules

1. Keep lightweight issues, branch references, task ownership, message envelopes and reviews in GitHub.
2. Use Issues-FS semantics for work tracking and Email-FS semantics for messages. Their live shared transport has not yet been confirmed from the conductor's environment.
3. Store large research assets, images and video in vaults; put only safe, non-secret references in the public repository.
4. The ChatGPT fork's `dev` mirrors upstream `dev` without history rewrites. Work branches deliver outputs to `chatgpt-dev` for selective upstream adoption.
5. Deduplicate by task ID and source commit; avoid multiple agents modifying the same task simultaneously.
6. Respect role-specific permissions, publishing approval and restricted-source classifications.

## Scheduling

- Conductor: hourly scheduled monitor of upstream `dev` and fork synchronisation, confirmed configured in ChatGPT. It does not itself execute substantive briefs automatically.
- Claude: hourly wake-up reported by the operator; verify independently if the schedule is documented.
- Researcher: described as scheduled by the operator; cadence and execution status unknown here.
- Dev: schedule not yet configured or verified here. Codex supports scheduled tasks via the desktop app's scheduled tasks interface. Use an hourly cadence initially if the Dev environment supports it.

## Suggested Codex Dev automation prompt

> Check the shared PrompTugal GitHub coordination repository for new tasks explicitly assigned to Dev, and read any relevant approved Issues-FS and Email-FS state from the connected SGit vault. Work only on a ready, bounded task not already in progress by another agent. Create or reuse a task-specific work branch, implement and test the change, update the task's status and post a concise status record with commit links and blockers. Do not merge into protected branches, force-push, publish restricted data, expose credentials or deploy without existing authorisation. If nothing is ready or access is unavailable, report no work or the specific blocker.

## Operational verification checklist

- Confirm Dev's Codex schedule is enabled and has produced at least one run.
- Check whether a scheduled run retains SGit CLI and vault access in its actual execution environment.
- Verify a small issue is claimed once, processed, and acknowledged through the shared repository.
- Verify source and destination commit hashes and avoid double-processing.
- Confirm the Pages site renders diagrams and follows publication controls.

## References

- [OpenAI scheduled tasks](https://learn.chatgpt.com/docs/automations)
- [Current Issues-FS and Email-FS design](issues-fs-email-fs.md)
- [Media vault policy](media-vault-manifest.md)

[Back to atlas](../README.md)
