<!-- Thanks for sharing a mod! Fill in what you can; a reviewer will help with the rest. -->

## What this mod does

<!-- One or two sentences, and the site(s) it is for. -->

## New mod, update, or add-on?

- [ ] New mod
- [ ] Update to an existing mod (I raised its `version`)
- [ ] Add-on for another mod (`extends`)

## Checklist

- [ ] The file is `mods/<id>.sitemod.json`, named after the mod's `id`.
- [ ] I tried it in Page Remix on the site(s) it is for.
- [ ] It contains no usernames, account ids or other values that identify me or anyone else.
- [ ] I didn't add `index.json` changes by hand (CI rebuilds it after merge).
- [ ] I agree to license this mod under the [Apache License 2.0](../LICENSE), like everything in this repository.

## For reviewers

- [ ] Does what its description says, and nothing more.
- [ ] Collector descriptions are honest (users see them before installing).
- [ ] `captured` sources are preferred over `http` ones for sites that dislike automated requests; `http` sources have modest limits.
- [ ] No user-identifying values written into the mod.
- [ ] Not a duplicate (check CI's "similar" warnings). Improvements are updates or add-ons.
- [ ] Buttons with a `click` action press what their label says; `embeds` lists only origins the mod needs.
- [ ] Tags describe what the mod does.
- [ ] **If CI says `REVIEW: runs code`:** a maintainer has read every line (see "Mods that run code" in CONTRIBUTING.md). Never merge on a green check alone.
