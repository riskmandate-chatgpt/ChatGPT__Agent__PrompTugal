# Researcher agent and vault collaboration

**Status: proposal, not a connected integration.** The researcher sub-agent, its runtime, and any vaults have not been configured or verified in this conversation.

```mermaid
flowchart TD
  B["Research brief<br/>scope and sources"] --> C["cg-1.conductor<br/>coordination and review"]
  C -->|"scoped research request"| R["Researcher agent<br/>proposed"]
  R -->|"approved read-only connector"| V[("Vaults<br/>restricted source repository")]
  V -->|"cited excerpts / references only"| R
  R -->|"claim, source, uncertainty"| C
  C -->|"public, sanitised output"| D["Markdown research note"]
  D -->|"review"| H["Hand-over branch<br/>from-chatgpt/"]
```

## Proposed research record

Each record should carry an explicit title, stable source URL or vault item identifier, date accessed, claim, evidence, confidence level, and whether it may be published. Avoid copying sensitive source contents into public material.

## Open decisions

- Which vault product is intended and how it will be connected?
- Which documents are public, internal or restricted?
- Is the researcher allowed to commit to a repository, or to return research only?
- What review or redaction step is required before publication?
- Which precise URL was meant by the spoken reference to 'issues dot FS / newsroom dot SG'? **Unverified.**

Never paste or commit a vault key. Prefer permission-scoped connector access and redacted outputs.

[Back to atlas](README.md)

[Clone the repository and use SGit](https://github.com/riskmandate-chatgpt/ChatGPT__Agent__PrompTugal/blob/cg-1/researcher/docs/git-and-sgit.md) for developer environment setup and vault delivery.
