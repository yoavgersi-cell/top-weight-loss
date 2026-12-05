# Operator inbox

Screenshots and other files the operator hands to the team go here **as files** (not pasted into chat, not described from memory). Agents read them from this folder.

## Naming

`<provider>-<step>-<yyyymmdd>.<ext>`: lowercase, hyphens, the date the screenshot was taken.

- `embody-checkout-20261205.png`
- `trimrx-cancel-confirmation-20261203.png`
- `ro-intake-step3-20261130.jpg`

Several shots of one step: add `-1`, `-2` before the extension.

## Nothing here is committed

`.gitignore` ignores everything in `ops/inbox/` except this README, so a raw screenshot cannot reach the repository or the public site by accident. Do not force-add files from this folder.

Anything that shows personal or payment data **must not be committed anywhere in the repo**, in any folder: names, email or postal addresses, phone numbers, dates of birth, order or prescription numbers, card or bank details, health answers from an intake form.

## Using a screenshot on the site

1. Crop and redact a copy with `scripts/redact-image.mjs` (usage at the top of the script). Use `--block` (a solid rectangle) over personal or payment data; a blur can sometimes be read back.
2. Write the redacted copy to its place under `public/`, never back into this folder.
3. Open the result and look at it before committing: every personal or payment detail covered, nothing legible at the edges of a block.
4. The original stays here, uncommitted.
