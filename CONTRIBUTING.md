# Contributing

Thanks for helping. The step-by-step guide for submitting a mod, including the
no-Git way on github.com, is in the [README](README.md#submit-a-mod). This page
is the detail: the rules CI applies, what reviewers check, and how to run the
check yourself.

## The rules for a mod file

- One mod per file, at `mods/<id>.sitemod.json`. The file name must match the
  mod's `id`.
- It must pass the extension's validator (format `sitemod/1`). The format is
  documented in the extension's repository
  ([docs](https://github.com/FlorinBucpapaj/page-remix/tree/main/docs)).
- An update to an existing mod raises its `version`. Users get offered the
  update only when the version goes up.
- Don't edit `index.json` by hand. CI rebuilds it on `main`.

## Run the check yourself

```bash
git clone https://github.com/FlorinBucpapaj/page-remix ../page-remix
(cd ../page-remix && npm ci --ignore-scripts)
VALIDATOR=../page-remix tools/check.sh
```

CI does the same with the extension pinned to a release (`PAGE_REMIX_REF` in
[.github/workflows/mods.yml](.github/workflows/mods.yml)).

## What CI checks

- Every mod passes the same validator the extension runs before installing.
- File names match ids, and ids are unique.
- Add-ons fit the mod they extend.
- Pairs of mods that look alike are listed (`similar a ~ b (35%)`) so
  reviewers can spot duplicates. That is a warning, not a failure.
- Mods with a `script` patch are flagged `REVIEW: runs code`, and pull
  requests from branches of this repository get the `runs-code` label.

## What reviewers check

- The mod does what its description says, and nothing more.
- Collectors have honest descriptions (they are shown to users before install).
- `captured` sources are preferred over `http` sources for sites that dislike
  automated requests, and `http` sources have modest limits.
- No user-identifying values (ids, usernames) are written into the mod.
- It isn't a duplicate. A mod that improves an existing one should be an
  update to it, or an add-on (`extends`).
- Page changes: a button with a `click` action presses what its label says,
  and `embeds` lists only origins the mod needs.
- Tags describe what the mod does, so people can find it.

Declarative mods can't contain code, and the extension blocks requests to
anything but a mod's own sites at run time, even for mods that skip review.
Review mainly protects against mods that are misleading or wasteful.

## Mods that run code

A mod with a `script` patch runs JavaScript, which the rules above can't
contain. The index marks it `"runsCode": true`, and the extension does not
offer it in its Gallery (users read it here and import the file themselves).
Such a pull request is never merged on a green check alone. A maintainer reads
every line and checks that:

- a declarative patch couldn't do the same job,
- the code does only what the label and description say,
- it sends nothing anywhere (no `fetch`/`XMLHttpRequest`/`WebSocket`/`sendBeacon`
  to other origins, no new `<script>`, `<iframe>` or `<img>` pointing elsewhere),
- it doesn't read cookies, passwords, form fields or storage it doesn't need,
- there's no `eval`, `new Function`, string `setTimeout`, minified or encoded code,
- it uses `"world": "page"` only when it really needs the site's own objects.

Every update gets the same review: the extension shows users a diff of changed
code and asks for their approval again.

## The official starter pack

Mods listed in [`official.json`](official.json) also ship inside the
extension. Changes to them are welcome here; once merged, a maintainer copies
them to the extension's `mods/` folder for its next release. Until then the
Gallery offers the library's copy when its `version` is higher than the
built-in one.

## Index format

`index.json` (format `sitemod-registry/1`) lists every mod with its
fingerprint, so the extension can show the list and check each file before
installing it:

```json
{ "format": "sitemod-registry/1", "mods": [{ "id": "...", "name": "...", "description": "...", "author": null, "version": "0.1.0", "tags": ["..."], "extends": null, "sites": ["https://..."], "file": "mods/....sitemod.json", "fingerprint": "abcd-...", "runsCode": false, "official": false }] }
```

The fingerprint is the first 64 bits of a SHA-256 over the mod with its keys
sorted, as computed by the extension's `fingerprint()`.

## License

By contributing you agree to license your contribution under the
[Apache License 2.0](LICENSE).

## Review

`main` is protected: every change arrives as a pull request, needs passing checks and an approving review from the maintainer (see `.github/CODEOWNERS`), and can't be force-pushed or deleted.
