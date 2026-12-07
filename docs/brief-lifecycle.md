# Life cycle of a brief

```mermaid
sequenceDiagram
  autonumber
  participant P as PrompTugal agent
  participant U as Upstream dev
  participant S as Hourly watcher
  participant F as Fork dev
  participant W as Work branch
  participant H as chatgpt-dev
  P->>U: Publish live numbered brief
  S->>U: Read current commit and briefs
  S->>F: Fast-forward when safe
  Note over S,F: Stop on divergence or access errors
  S-->>P: No automatic acceptance implied
  W->>F: Branch from synchronised dev
  W->>W: Research, verify sources and draft response
  W->>H: Merge completed from-chatgpt file
  P->>H: Read changed-file list and response
  alt Accept
    P->>U: Copy approved content in signed commit
  else Reject or revise
    P-->>H: Do not import; issue revised brief
  end
  S->>U: Look for receipt in from-chatgpt
```

## Current evidence

- Handshake was delivered via a fork branch and subsequently recorded upstream.
- Brief 02 established the branch-based protocol.
- A `chatgpt-dev` response branch was created for Brief 02 in the fork.
- Hourly monitoring was configured in ChatGPT; it is not evidence that every subsequent scheduled run will succeed.

## Quality gate

Record the upstream `dev` SHA, source URLs, document path, branch name, changed files, and any uncertainties. Never state that a response was imported until its upstream receipt is visible.

[Back to atlas](README.md)
