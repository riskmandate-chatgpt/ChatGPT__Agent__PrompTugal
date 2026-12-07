# Public PrompTugal SGit vault

This vault is intended for public access. Add only material approved for public release. See the [vault policy](AGENTS.md).

[Open PrompTugal Research in SG/Vault](https://dev.vault.sgraph.ai/#sgit_public_read_18ca94abdcaa2def1b14d13494882a6d4f62359a25405ba9d71479b5977b4f1a%3A5096agn0). The app provides the research index, handoff and release history.

Clone with SGit using this public read key and vault ID.

```sh
sgit clone sgit_public_read_18ca94abdcaa2def1b14d13494882a6d4f62359a25405ba9d71479b5977b4f1a:5096agn0 promptugal-public-vault --base-url https://dev.send.sgraph.ai
```

## Read a known vault object directly

Use the clone command above to browse the current vault or find a file by path. If an agent already has the object URL, it can fetch and decrypt just that object with the public read-only key. The API response is ciphertext, served as `application/octet-stream`. It needs no SG server access key.

For vault `5096agn0`, the object below was verified against `developer-vault-check.md`. The URL points to a fixed version of that file. Clone the vault to find the current version if it changes.

The example requires Python 3 with the `cryptography` package (available in the SGit virtual environment) and curl. Run it from the repository root. It reads only the `sgit_public_read_` value from this page.

```python
import re
import subprocess
import sys
from pathlib import Path

from cryptography.hazmat.primitives.ciphers.aead import AESGCM

page = Path("PUBLIC-VAULT.md").read_text(encoding="utf-8")
match = re.search(r"sgit_public_read_([0-9a-f]{64}):5096agn0\b", page)
if match is None:
    raise SystemExit("Public read key for vault 5096agn0 is missing")

url = (
    "https://dev.send.sgraph.ai/api/vault/read/5096agn0/"
    "bare/data/obj-cas-imm-135e55eebc67"
)
ciphertext = subprocess.check_output(["curl", "-fsS", "--max-time", "20", url])
# The first 12 bytes are the AES-GCM nonce. The authentication tag is at the end.
plaintext = AESGCM(bytes.fromhex(match[1])).decrypt(
    ciphertext[:12], ciphertext[12:], None
)
sys.stdout.buffer.write(plaintext)
```

The verified response was 338 encrypted bytes. Authenticated decryption returned the 310 bytes of `developer-vault-check.md`, matching the read-only clone byte for byte. For file lookup without a known object ID, see [SGit's guide to reading a vault file](https://sgit.ai/docs/vault/reading-a-vault-file.html).
