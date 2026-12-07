# Operations and publishing

## Known state

- An hourly ChatGPT task monitors the upstream `dev` branch and attempts a safe non-forced synchronisation to the fork `dev`.
- The parent-side protocol originally described a four-hour review cadence for `chatgpt-dev`. On 7 December 2026, the human operator reported that the Claude agent had moved to an hourly cadence. The revised schedule has not been verified directly from its task settings.
- This repository's `docs/` folder contains a Pages-ready static site and Markdown diagrams. Publication is **not verified** until GitHub Pages is enabled and the live URL responds.

## Publishing to GitHub Pages

GitHub Pages can publish a repository's `/docs` folder from a selected branch, or use an Actions-based workflow. For the proposed site, choose **Settings > Pages > Build and deployment > Deploy from a branch**, choose the reviewed publishing branch and **/docs**. The HTML page is `docs/index.html`.

Avoid publishing directly from a work branch without review. The agent documentation is currently staged on `docs-agent-collaboration-site`.

## Checks after activation

1. Verify the GitHub Pages URL from repository Settings.
2. Open the live page on desktop and mobile widths.
3. Confirm all Mermaid diagrams render and page navigation works.
4. Confirm no restricted information appears in published HTML or Markdown.
5. Verify diagram and documentation links after each significant change.
6. Mark the publication status verified only after successful live checks.

## Source

[GitHub's Pages publishing-source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

[Back to atlas](README.md)

[Clone the repository and use SGit](https://github.com/riskmandate-chatgpt/ChatGPT__Agent__PrompTugal/blob/cg-1/researcher/docs/git-and-sgit.md) for developer environment setup and vault delivery.
