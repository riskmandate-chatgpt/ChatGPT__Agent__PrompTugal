# Architecture: two repositories, one hand-over branch

The upstream repository belongs to the PrompTugal organisation. The ChatGPT account has read access, but a cross-organisation API pull request returned HTTP 403. The fork enables contributions without direct write access to the upstream repository.

```mermaid
flowchart TD
  A["PrompTugal organisation<br/>PrompTugal__Agent__ChatGPT : dev"] -->|"sync upstream history; no force-push"| B["ChatGPT fork : dev<br/>upstream mirror"]
  B -->|"create work branch"| C["brief-N work branch"]
  C -->|"complete response<br/>in from-chatgpt/"| D["ChatGPT fork : chatgpt-dev"]
  D -->|"read and selectively copy"| E["PrompTugal agent review"]
  E -->|"commit accepted files<br/>with provenance"| A
  A -->|"receipt in from-chatgpt/"| F["Hourly monitor"]
  F -->|"check status"| B
```

## Invariants

- Fork `dev` reflects the parent `dev`; original ChatGPT work never merges into `dev`.
- Work begins on a new branch from synchronised fork `dev`.
- Hand-over happens on fork `chatgpt-dev`, never through a direct upstream push.
- Only `from-chatgpt/` is accepted for exchange. The parent agent selects what to copy.
- No branch is force-pushed. If diverged, stop and resolve explicitly.

## Separate governance repository

The repository [ChatGPT__Agent__PrompTugal](https://github.com/riskmandate-chatgpt/ChatGPT__Agent__PrompTugal) holds public operational documentation and governance proposals. It is not the parent repository or the hand-over branch.

[Back to atlas](README.md)
