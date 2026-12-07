# SGraph library and Issues-FS reading guide

Updated 7 December 2026.

## Primary indexes supplied by the operator

- [SGraph library](https://sgraph.ai/en-gb/library)
- [SGraph LLM index](https://sgraph.ai/llms.txt)

**Access note:** These two exact URLs could not be retrieved directly with the current web tool. Do not claim their contents have been directly inspected. The public SGit and GitHub references below provide independent entry points for further reading.

## What the available evidence establishes

1. **Issues-FS is a file-based, graph-oriented issue tracking library**, with issue JSON under `.issues/` directories, hierarchy and pluggable backends. See [package description](https://pypi.org/project/issues-fs/) and [source repository](https://github.com/owasp-sbot/Issues-FS).
2. **The Issues-FS Lexicon** describes a linked vocabulary without treating one central schema as absolute authority. See [Lexicon source page](https://graphs.sgit.ai/v1/docs/issues-fs-lexicon.html), which also records source provenance.
3. **Compatibility Through Connectivity** links architectural intent, implementation and observable behaviour across different types of artefact. See [concept document](https://graphs.sgit.ai/v1/docs/compatibility-through-connectivity.html).
4. **The SGraph library uses browser-side decryption of vault content**, according to public architecture descriptions. Consequently, a text-only fetch may not expose the content users see after client-side decryption. See [SGit technical discussion](https://sgit.ai/demos/fractal-graphs/performance.html) and [updates](https://sgit.ai/updates/index.html).
5. **Agent access may encounter host restrictions** distinct from a website outage. See [SGit agent documentation](https://sgit.ai/docs/agents.html). This is a possible explanation for access problems, not a confirmed diagnosis of this session.

## Implications for PrompTugal

```mermaid
flowchart TD
  L["SGraph reference indexes"] --> Q["Research questions"]
  I["Issues-FS<br/>file and graph model"] --> M["Issue records and linked evidence"]
  Q --> M
  M --> C["Cited claims"]
  C --> V["Visualisations and explanatory pages"]
  V --> P["Reviewed public publication"]
  S["Private vault artefacts"] -.->|"approved, redacted references only"| C
```

### Distinguish two representations

- **Plain Markdown**, suitable for GitHub review, branch diffs and introductory explanations.
- **Structured issue files**, such as Issues-FS `issue.json`, suitable for machine-processable hierarchy and graph links when adopting the actual library. Do not imply a Markdown note implements the Issues-FS data format.

### Next research questions

- Which subset of Issues-FS semantics is useful for a news organisation: issue, evidence, claim, source, story, and relationship?
- How should each research artefact record origin, retrieval date, licensing and publication clearance?
- Can a public read-only vault be used to publish a documentation site without exposing private vault data or keys?
- How should scheduled agents report stale refs, missing citations and conflicting updates?
- What is the exact navigation schema published in `llms.txt`? **Unknown until accessible and verified.**

[Back to research source map](source-map.md)
