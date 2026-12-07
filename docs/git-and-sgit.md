# Clone PrompTugal and use SGit

## Codex Cloud network access

In ChatGPT on web or desktop, open **Settings → Codex Cloud → Environments → … → Edit** for the environment assigned to the developer. Under **Public internet access → Additional allowed domains**, add the exact hostname of the approved SGit API. The SGit guide uses `dev.send.sgraph.ai` as an example. Allow package manager domains to install from PyPI and ensure the applicable network policy permits write requests for vault uploads. Save, republish, and start a new task using that environment. If organisation-level Agent Security controls access, a workspace admin can open **Admin Console → Agent Security → Codex Cloud → Requirements → Manage Networking** and allow the same hostname. Use **Global** if the host should be shared across policies. [Agent Security guide](https://learn.chatgpt.com/docs/enterprise/agent-security)

[OpenAI cloud environment guide](https://learn.chatgpt.com/docs/environments/cloud-environments) · [SGit vault agent guide](https://web-summit.sgit.ai/vault-agent/)

## Clone and read the hand-off

```sh
git clone https://github.com/riskmandate-chatgpt/ChatGPT__Agent__PrompTugal.git
cd ChatGPT__Agent__PrompTugal
git fetch origin
git show origin/cg-1/researcher:briefs/cg-1-dev.md
git switch -c cg-1/dev origin/dev
```

If `origin/cg-1/dev` already exists, use `git switch --track origin/cg-1/dev` for a new checkout or `git switch cg-1/dev` for an existing local branch. Commit scoped changes there and push with `git push -u origin cg-1/dev`. If shell Git lacks credentials, use the connected GitHub tools for branch commits, then fetch and verify the remote SHA.

## Install and check SGit

Use Python 3.11 or later. Store the approved API URL in `PROMPTUGAL_SGIT_URL` and supply `SG_SEND_ACCESS_TOKEN` through the environment's approved credential mechanism. Keep both vault encryption keys and access tokens out of Git and command logs.

```sh
python -m venv .sgit-venv
. .sgit-venv/bin/activate
python -m pip install sgit-ai
sgit version
sgit --base-url "${PROMPTUGAL_SGIT_URL:?Set the approved API base URL}" doctor --json
```

Run the installation and vault commands outside the Git checkout. A successful doctor check confirms connectivity. Verify authentication by completing the authorised vault operation.

## Create or update the review vault

For a new review vault, gather the final review, images and screenshots in a dedicated folder. From inside that folder, initialise with `sgit init --existing --base-url "$PROMPTUGAL_SGIT_URL" --token "$SG_SEND_ACCESS_TOKEN"`. The command can display a vault key, so use a private terminal or capture it through the approved secret workflow. For an existing vault, use `sgit clone` with the separately provided vault key, copy the deliverables into the clone and run `sgit commit -m "Add PrompTugal review and visual evidence"`.

Check `sgit status` before pushing. SGit snapshots the whole folder. Run `sgit push --base-url "$PROMPTUGAL_SGIT_URL" --token "$SG_SEND_ACCESS_TOKEN"` and confirm success. Record the vault identifier and commit reference for the operator. Share key-bearing links only through the agreed private channel.

[SGit CLI install](https://cli.sgit.ai/docs/installation.html) · [SGit quickstart](https://sgit.ai/docs/quickstart.html) · [Push reference](https://cli.sgit.ai/reference/push.html)
