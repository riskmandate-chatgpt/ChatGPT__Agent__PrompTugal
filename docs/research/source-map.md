# SGit research source map

Recorded 7 December 2026. This is a preliminary review of available indexed public material, not a visual/browser audit of each site's live homepage. Direct URL retrieval returned inaccessible results in this session, so use the source links and recheck before relying on dates or exact versions.

| Site | Core concept | PrompTugal application | Evidence |
| --- | --- | --- | --- |
| [sgit.ai](https://sgit.ai/) | Encrypted, versioned vaults; branches and durable shared state | Separate private research state from public GitHub exchange; retain provenance | [About](https://sgit.ai/), [repository guidance](https://sgit.ai/docs/guidance/repositories.html) |
| [coding.sgit.ai](https://coding.sgit.ai/) | Measured coding rules; distinguish soft conventions and enforced checks | Test the documentation build, links and branch invariants instead of relying only on prose | [Network summary](https://sgit.ai/network/index.html), [coding standards article](https://newsroom.sgit.ai/articles/coding-standards-are-behaviour-policies.html) |
| [nfrs.sgit.ai](https://nfrs.sgit.ai/) | Reliability, security, resilience, explainability, documentation and other non-functional requirements | Specify source freshness, reproducibility, failure reporting and publication checks | [NFR topic map](https://nfrs.sgit.ai/map/index.html), [scorecard](https://nfrs.sgit.ai/scorecard/index.html) |
| [newsroom.sgit.ai](https://newsroom.sgit.ai/) | Story as evidence graph, article as a projection | Model a story as claims, references, events, updates and confidence before creating the article | [Story-vault thesis](https://newsroom.sgit.ai/thesis/), [articles as vaults](https://newsroom.sgit.ai/provenance/articles-as-vaults.html) |
| [issues-fs.sgit.ai](https://issues-fs.sgit.ai/) | Issues as files and relationships as a graph | Track each research brief and finding as versioned files | [Network summary](https://sgit.ai/network/index.html), [issue-tracker description](https://sgit.ai/team/index.html) |

## Further reading

- [SGraph library and Issues-FS reading guide](sgraph-library-issues-fs.md), based on the operator's SGraph reference indexes and independently retrieved public documentation.

## Research priorities

1. **Evidence graph:** define a small public schema for claims, stories, sources and confidence, with immutable references when possible.
2. **Issue records:** define issue Markdown with a stable identifier, state, owner, evidence links and upstream brief reference.
3. **Vault boundary:** identify what belongs in private researcher state and what can safely be published.
4. **Quality gates:** validate source URLs, status, Markdown links, Mermaid rendering and GitHub Pages output.
5. **Site publication:** verify the deployed Pages URL and record the actual release commit rather than assuming deployment.

## Suggested evidence schema

```mermaid
flowchart LR
  Q["Research question"] --> C["Claim"]
  C -->|"supported by"| S["Source record"]
  C -->|"within"| G["Story graph"]
  G -->|"projects into"| A["Published article"]
  G -->|"projects into"| I["Infographic"]
  S -->|"captured in"| V[("Vault snapshot<br/>restricted if necessary")]
  C -->|"tracked by"| T["Issue file"]
```

## Unknowns

Actual visual layouts, mobile behaviour, runtime vault integrations and GitHub Pages deployment status are unverified. None of the linked site's claims about its own systems should be treated as independently audited.

[Back to atlas](../README.md)
