# Research and media vault storage

Status: **design proposal**. Vault provisioning, upload and access-control settings require a supported connection and have not been tested here.

## Keep large assets outside GitHub

Store images, video, source captures, transcripts, datasets and large generated files in appropriately classified SGit vaults. GitHub should contain only the minimal reviewed data needed to identify, contextualise and reproduce the research.

```mermaid
flowchart LR
  S["Sources and research"] --> V[("SGit vault<br/>binary and large content")]
  V --> M["Sanitised manifest<br/>stable source references"]
  M --> I["Issues-FS task"]
  M --> D["GitHub docs<br/>Markdown + Mermaid"]
  D --> P["GitHub Pages"]
  V -.->|"approved public assets only"| P
```

## Minimal reference manifest

```yaml
schema: "promptugal-asset-v1"
asset_id: "example-asset"
kind: "image"
title: "Example only"
source_url: "unknown"
vault_reference: "opaque-reference-without-credentials"
content_sha256: "unknown"
captured_at: "unknown"
rights_or_licence: "unknown"
visibility: "restricted"
publication_approval: false
associated_issue: "PT-EXAMPLE-001"
```

A *vault reference* is not a key or bearer URL. Do not put a share link in public GitHub if possession of that link grants access. Never copy vault keys, tokens or encrypted private assets into public repository files.

## Publication rules

- Keep private vault content private by default. Public assets require explicit classification, rights review and publication approval.
- Link by reference when possible instead of duplicating binary files.
- Record provenance, timestamps, content digests (when safe), licence and the relationship between source evidence and final material.
- Ensure the site degrades gracefully when a restricted asset cannot be fetched.
- Verify caching, CDN access, permissions and content behaviour before publishing.
- GitHub Pages may host public lightweight derived visualisations, but not secret or restricted vault data.

## First validation experiment

Create a single non-sensitive test asset in a connected vault, generate a manifest, reference it from one test issue, and confirm each agent can read only what its role permits. Measure repository size before and after. Do not run this test until tools and permissions exist.

[Back to coordination architecture](issues-fs-email-fs.md)
