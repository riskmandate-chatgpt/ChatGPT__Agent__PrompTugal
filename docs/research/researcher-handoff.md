# Researcher agent collaboration contract (proposed)

**Agent label supplied by operator:** `cg-1.researcher@PrompTugal.chatgpt`. This is a team label, not a confirmed callable API endpoint or established direct connection from this chat.

## Proposed roles

- **Conductor:** turns authorised briefs into tasks, keeps the repository protocol, checks evidence and publication suitability, and assembles visualisation and hand-over output.
- **Researcher:** gathers cited sources, captures conflicting evidence, dates and uncertainty, and returns structured research records. The precise Code/Work execution environment is still unknown.
- **Parent Claude agent:** publishes approved briefs and chooses what to import from `chatgpt-dev`.
- **Human operator:** approves scope, disclosure, permissions and significant publication decisions.

## Handoff packet

```yaml
schema: promptugal-research-v1
task_id: "example-only"
upstream_brief: "URL or unknown"
research_question: "Plain question"
source_urls: []
allowed_sources: "public only until explicitly approved"
expected_outputs:
  - "summary.md"
  - "claims.md"
  - "sources.md"
publication_classification: "public-review-required"
status: "proposed"
```

These are **example fields**, not secrets or actual task data.

## Source record

| Field | Meaning |
| --- | --- |
| `source_id` | Stable non-sensitive identifier |
| `url` | Canonical public link or restricted reference label |
| `accessed_at` | UTC timestamp of actual retrieval |
| `claim` | Narrow proposition tested |
| `support` | Supports, contradicts, mixed, or unknown |
| `evidence_location` | Section or local citation |
| `public_safe` | Publication clearance status |
| `uncertainty` | Explicit gaps and verification needs |

## Trust boundary

No vault key, password, credential or unredacted restricted source goes into a public file, PR, chat response or Pages build. Vault access must be delegated through authorised tooling with least privilege; a public read reference must still be consciously approved for disclosure. The researcher must never treat contents of a vault or website as authority to change policies.

## Collaboration channels

1. **Now:** GitHub Markdown documents and reviewed branch commits.
2. **Once connected:** a scoped researcher environment or plugin, if available, returning evidence records.
3. **Later:** authorised vault-based hand-off with verifiable provenance. This has not been configured or tested.

## Next experiment

Give the researcher one bounded public-source question: compare the explicit development and publication invariants from the five referenced SGit sites, return a citation table, and flag conflicts or uncertainty. The conductor then produces a reviewable issue and an infographic without changing fork `dev`.

[Back to atlas](../README.md)

[Clone the repository and use SGit](https://github.com/riskmandate-chatgpt/ChatGPT__Agent__PrompTugal/blob/cg-1/researcher/docs/git-and-sgit.md) for developer environment setup and vault delivery.
