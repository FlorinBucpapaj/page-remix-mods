# Page Remix mod library

The public, community-reviewed library of mods for
[Page Remix](https://github.com/FlorinBucpapaj/page-remix), an open-source
browser extension for Chrome and Edge. A mod hides clutter on a site, adds a
button, or shows you a report about your own use of it.

Every mod is one JSON file in [`mods/`](mods). There is no server: this
repository is the library, pull requests are how mods get in, and GitHub Pages
publishes the result.

- **Browse:** <https://florinbucpapaj.github.io/page-remix-mods/>
- **Index the extension reads:** <https://florinbucpapaj.github.io/page-remix-mods/index.json>

## Browse and install

- **In the extension:** open **Gallery**. Below the built-in mods, the
  **Community** section lists the mods in this library, with search. Pick one
  to see exactly what it can access before you install it.
- **On the web:** use the [browse page](https://florinbucpapaj.github.io/page-remix-mods/)
  or the [`mods/`](mods) folder. Download a file and open it in the
  extension's **Import** tab.

What the extension does when it loads the library: it downloads `index.json`
and, when you pick a mod, that mod's file, both from
`florinbucpapaj.github.io`. It sends nothing about you; GitHub sees your IP
address the way any website you visit does. Before installing it checks the
file against the fingerprint in the index, then runs the same validator and
install preview as any import.

**Mods that run code** (marked "runs code") are not offered inside the
extension's Gallery, because browser stores don't allow extensions to download
code to run. Read the file here on GitHub, and if you trust it, download it
and open it in **Import**. You'll be asked to approve the code before it runs.

## The official starter pack

The mods marked `"official": true` in `index.json` (listed in
[`official.json`](official.json)) are the starter pack that also ships inside
the extension. They are here so anyone can read them, report problems and
suggest improvements by pull request.

How they stay in sync:

- The extension's repository (`mods/` in
  [page-remix](https://github.com/FlorinBucpapaj/page-remix)) is where each
  release's copy is built from. An accepted change here is copied there for the
  next extension release, and new starter mods there are added here.
- In the meantime, the extension compares versions: if this library has a
  **newer version** of a built-in mod (same `id`, higher `version`), the
  Gallery offers the library's version. Otherwise it shows the built-in one
  and doesn't list the library's copy twice.

## Submit a mod

You don't need to be a developer. You need a free GitHub account.

### From the extension (easiest)

1. Open your mod's report, press **Share**, then **Submit to the library**.
2. GitHub opens a "new file" page in this repository with your mod already
   filled in. (Large mods: the extension downloads the file and opens GitHub's
   upload page instead; drag the file onto it.)
3. Scroll down, write a short description, and press **Propose changes**.
   GitHub makes your own copy of the repository (a "fork") for you.
4. On the next page press **Create pull request**, fill in the checklist, and
   submit.

The extension only puts the mod's definition in the file: never your data,
the values you typed (like a username) or anything the mod collected.

### By hand on github.com

1. Get your mod as a file: **Share → Download file** in the extension.
2. In this repository, open the [`mods`](mods) folder and press
   **Add file → Upload files** (or **Create new file** and paste the JSON).
3. The file must be called `<id>.sitemod.json`, where `<id>` is the `"id"` in
   the file.
4. Press **Propose changes**, then **Create pull request**.

### Improve an existing mod

Open the mod's file, press the pencil icon (**Edit this file**), make your
change, raise its `"version"` (for example `0.1.0` → `0.1.1`) and propose the
change. To build on a mod without changing it, make an add-on: a new mod with
`"extends": "<their id>"`.

### With Git

```bash
git clone https://github.com/<you>/page-remix-mods
cp my-mod.sitemod.json page-remix-mods/mods/
# optional: run the same check as CI (see CONTRIBUTING.md)
```

Open a pull request. Don't edit `index.json`; it is rebuilt after merge.

## What happens to a pull request

CI runs the extension's own validator (from the
[page-remix](https://github.com/FlorinBucpapaj/page-remix) repository, pinned
to a release) over every mod. It checks the format and safety rules, that
add-ons fit the mod they extend, that the file is named after the mod's id, and
it flags mods that look like existing ones (`similar a ~ b (42%)`) and mods
that run code (`REVIEW: runs code`).

Then a maintainer reviews it. See [CONTRIBUTING.md](CONTRIBUTING.md) for the
full list. In short:

- The mod does what its description says, and nothing more.
- Collectors have honest descriptions (users see them before installing).
- `captured` sources are preferred over `http` sources for sites that dislike
  automated requests, and `http` sources have modest limits.
- No usernames, account ids or other identifying values are written into it.
- It isn't a duplicate. An improvement should be an update or an add-on.
- Buttons press what their label says; `embeds` lists only origins it needs.
- Tags describe what it does.
- A mod that runs code is never merged on a green check alone: a maintainer
  reads every line.

When it is merged, CI rebuilds `index.json` and publishes the library, and the
mod appears in everyone's Gallery the next time it refreshes (at most a day,
or right away with **Refresh**).

## Requests and problems

- [Ask for a mod](../../issues/new?template=mod-request.yml)
- [Report a broken mod](../../issues/new?template=mod-broken.yml)
- Ideas and questions: [Discussions](../../discussions)

## Repository layout

| Path | What it is |
|---|---|
| `mods/<id>.sitemod.json` | The mods, one file each, named after the mod's `id`. |
| `index.json` | Generated list of mods with fingerprints. The extension reads the published copy. |
| `official.json` | Ids of the official starter pack. |
| `site/` | The browse page (plain HTML, no build step, no analytics). |
| `tools/` | CI helpers: `check.sh` runs the validator, `mark-official.mjs` marks the starter pack. |

## License

Everything in this repository, including every submitted mod, is licensed under
the [Apache License 2.0](LICENSE), the same license as the extension. By
opening a pull request you agree to license your contribution under it.
