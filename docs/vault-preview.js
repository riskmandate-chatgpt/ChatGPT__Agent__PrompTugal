// Published read-only key from the repository's PUBLIC-VAULT.md.
const publicReadKey = "18ca94abdcaa2def1b14d13494882a6d4f62359a25405ba9d71479b5977b4f1a";
const imageObject = "https://dev.send.sgraph.ai/api/vault/read/5096agn0/bare/data/obj-cas-imm-27e267a02b1f";
const preview = document.querySelector("#research-vault-preview");
const status = document.querySelector("#research-vault-preview-status");

try {
  const keyBytes = Uint8Array.from(publicReadKey.match(/../g), byte => parseInt(byte, 16));
  const key = await crypto.subtle.importKey("raw", keyBytes, "AES-GCM", false, ["decrypt"]);
  const response = await fetch(imageObject, { credentials: "omit", cache: "force-cache" });
  if (!response.ok) throw new Error(`Vault returned HTTP ${response.status}`);
  const encrypted = new Uint8Array(await response.arrayBuffer());
  const plaintext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: encrypted.subarray(0, 12) },
    key,
    encrypted.subarray(12),
  );
  const url = URL.createObjectURL(new Blob([plaintext], { type: "image/png" }));
  try {
    preview.src = url;
    await preview.decode();
    preview.hidden = false;
    status.textContent = "Research app preview. The image is served from the public SGit vault.";
  } finally {
    URL.revokeObjectURL(url);
  }
} catch {
  status.textContent = "The preview could not load. Open the research vault using the link above.";
}
