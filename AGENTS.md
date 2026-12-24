---
this_file: AGENTS.md
---

# Guide for changing the FontLab Python documentation

This repository builds <https://code.fontlab.com/fontlab-python-docs/>: hand-written guides,
an API reference generated from pinned package sources, and a frozen FontLab 7 archive.
In the FontLab scripting workspace, read the workspace `AGENTS.md` first; this file adds
the rules of this repository. Then read [PLAN.md](PLAN.md) and [TODO.md](TODO.md).

## Owner priority: functional progress first (2026-11-15)

Future agents must make large, swift advances in working functionality. Prioritize visible user problems and useful, coherent feature increments. This instruction sets the work order and supersedes older requirements to complete exhaustive testing or build test infrastructure before ordinary implementation.

Keep packages coherent and compatible. Check shared APIs, imports and lazy aliases, data formats, dependency direction, object ownership and lifetime, installers, launchers and examples. Update affected providers and consumers together; preserve existing supported behavior and avoid dependency cycles.

During implementation, use the smallest meaningful smoke checks and focused regression tests for the changed behavior and affected package boundaries. Detailed testing, exhaustive coverage, broad performance studies and full acceptance matrices can follow in a later testing pass. Do not let test harnesses, sandbox/supervisor design, repeated unchanged suites, evidence machinery or review paperwork become the main project. Build such infrastructure only when a concrete functional defect or necessary safety constraint requires it.

Record deferred checks and known limits plainly. Do not call untested native, installed or published behavior verified. Keep existing mandatory delivery hooks, preservation rules, licence/privacy obligations, repository exclusions and explicit native/publication holds intact. When one action is held, continue other authorized functional work instead of expanding unrelated infrastructure.

Choose the next substantial useful feature or shared fix and carry its affected providers and consumers together. Timebox supporting investigation; once focused checks establish a usable increment, continue functionality work. Queue detailed testing for a later pass with its concrete remaining checks instead of letting test infrastructure displace product delivery.

## Layout

| Path | Content |
| --- | --- |
| `src_docs/md/` | Guides and package pages; navigation in `.nav.yml` |
| `src_docs/mkdocs.yml`, `overrides/` | Site configuration and templates |
| `scripts/` | Build, search, checks and publication |
| `api-sources.lock.json` | SHA-256 of every API input |
| `docs/` | The generated site that GitHub Pages serves |
| `archive/` | The frozen FontLab 7 snapshot |
| `tests/` | Python tests |

## What a change makes stale

- `src_docs/md`, `scripts`, `overrides`, `archive`, `src_docs/mkdocs.yml`, `api-sources.lock.json`, `pyproject.toml` and `uv.lock` are inputs of the site. README, CHANGELOG, TODO, PLAN and this file are not.
- A push to `main` starts "Complete documentation": it unpacks the pinned private packet, builds and checks the site, commits `docs/` when it changed, builds that commit again and asks for the Pages build. You do not have to build locally for a change of a guide. A full local build takes about an hour and much disk space.
- Never edit `docs/` by hand and never weaken a check to make it pass.

## Commands

Use Python 3.12 or later (CI uses 3.12), Node 22 or later and uv.

```bash
uv sync --locked --group dev
# STORE is a checkout of the private repository fontlab-python-docs-inputs:
uv run python -m scripts.pages_inputs prepare STORE TARGET
export FONTLAB_API_SOURCE_ROOT=TARGET/inputs/packages PYTHONPATH=TARGET/inputs/packages
uv run python -B -m pytest -q -p no:cacheprovider tests
node --test scripts/search_backend/tests.cjs
```

- Give `prepare` a new target folder and an absolute path. Do not use the repositories next to this one as inputs: their newer sources differ from the lock.
- The two archive suites, `node --test scripts/archive_search/tests.cjs` and `node --test scripts/archive_search/tests-ui.cjs`, need the locked archive dependencies. The browser tests need Playwright Chromium. A browser that does not start is an error, not a skip.
- Full acceptance: `./scripts/accept-consumer.sh --offline`, after the inputs, dependencies and Chromium are there. `./build.sh --check` generates the API inputs again in a temporary tree and compares the existing site. Do not run two suites that write catalogues in one checkout.

## New API inputs

1. Make a packet from the released packages, review the source changes and commit it to `fontlab-python-docs-inputs`. The packet and its file names are private; public logs must not show them.
2. Change the archive name and hash in `scripts/pages_inputs.py`, the commit in `.github/workflows/docs.yml` (two places) and in `tests/test_pages_workflow.py`, and refresh the lock with `./build.sh --update-source-lock`.
3. `REVIEWED_SOURCE_ADDITIONS` in `scripts/reconcile_coverage.py` lists FontLab 9.2 names that Echopy declares but has not captured. Remove a name when a capture contains it.
4. The TypeRig snapshot stays as it is until its refresh is approved.

## Pinned files

- Do not run a formatter over the repository. Files in `scripts/archive_search`, `scripts/search_backend` and `archive/` are pinned by SHA-256; version 1.2.10 reformatted 308 of them and stopped the build.
- After a change in the handwritten search backend, use the esbuild 0.25.12 recipe in the README, run `node scripts/search_backend/compile.cjs` and commit the bundles and hashes together. Normal builds use the committed bundles.
- Keep the `docs/` rule last in `.gitignore`. Published pages below folders named `build` were ignored once.
- Keep every licence text, the Qt and PySide attribution and the archive's anchors and routes.

## Guides

- Check every name in a guide against the pinned sources, and say how an example was checked. Do not call something tested in FontLab, installed or published without evidence.
- Every documented package needs a page in `packages/`, a navigation entry and a row in `packages/index.md`; a test checks this.
- FontLab 9.2.9835 never frees the strings and `fl*` objects that its getters return ([fontlab/fl#8772](https://github.com/Fontlab/fl/issues/8772)). An example that loops over a whole font reads names, Unicode values and layers from `package.fgPackage`. FontGate cuts the location off a layer name (`Brace:wt=400` becomes `Brace`), so never use its layer names to find such layers; read those from `flGlyph.layers`.
- Examples must not call native constructors with arguments that are not proven in the C++ source; a wrong count has crashed FontLab.
- Issue 123 stays paused. The candidate of Issue 207 is separate from the current sources; compare it with them before you use it. The seven held native examples and private or default resources are not to be replaced by invented ones.

<!-- shared-theme-integration:start -->

## Shared theme maintenance

Read [THEME.md](THEME.md) before changing shared chrome, MaterialX configuration
or component assets. This repository’s role is: python and pythonqt api reference.
Shared browser behavior belongs in `fontlab-www-docstheme`; FontLab global menu
source belongs in `img/docs/menu/fontlab.js`, Vexy menu source in
`i.vexy.art/docs/menu/vexy.js`. Keep per-site content, branding and native builds here.
Preserve one menu and one search control, documented ownership defaults, scoped
`.fltheme-components` styles and `du-` component prefixes. Verify final generated
HTML after overlays; a source-only change is not proof of a live deployment.
Do not commit unrelated local edits or hand-edit generated CSS as the source fix.
Work directly unless the current user explicitly requests delegation.

<!-- shared-theme-integration:end -->

## Live font testing in FontLab (owner instruction, 2026-11-10)

Test, verify and edit in the font that is open in FontLab 9. Don't hold back
because the owner might be working on it. Just work in it. If no font is open,
open a VFJ from `~/Desktop` first (File > Open, or `fontlab.flPackage(path)`
and `flWorkspace.instance().addPackage`). Those VFJs are for agents. Add glyphs,
kerning pairs, elements, contours, masters or anything else the test needs,
and save the files when that helps. This replaces older rules that required an
empty FontLab session or forbade editing open fonts. Only one native run at a
time: use the workspace's shared lock. Don't quit or restart FontLab, and don't
close fonts from Python, because that has crashed the host. Never touch FontLab
preferences, the Output panel and folders, or the global update queues.

## Changes, review and delivery

- Before you edit a symbol, find its callers, tests, exports and documentation. Use the code graph for impact and check stale, empty or unknown results against the source. Check the graph changes again before a commit.
- Work in a separate clone or worktree of the current `origin/main`. FontLab loads the owner's checkout, so a change there is live. Never pull, switch, reset, stash or clean it.
- Keep at least 80% coverage for every production module that you change. A reviewer who did not write the change must check it before the commit.
- Before you integrate, fetch `origin/main` again, keep both sides' work and all CHANGELOG, PLAN and TODO entries, and run the checks on the merged result. Push through the pre-push hook. Never use `--no-verify`, never force-push and never rewrite published history. Then check the remote commit and its CI run.
- Delegated agents never commit, push or tag. Use one writer for each worktree.
- Before you remove an old branch or file, prove that its work is integrated and that nobody uses it, and keep a recoverable copy of unique work. Keep sealed reports, licences, archives and private data.
- Never publish credentials, private configuration, private paths or private source.
- CHANGELOG holds finished, checked work. TODO holds open work and native checks that still have to run. PLAN holds the larger remaining work. WORK.md holds the current round only.
- Install only released, checked packages into the FontLab 9 user folder, and record the installed version first so that it can be restored.
- Report FontLab, FontGate and pyfontgate defects only as detailed issues in [fontlab/fl](https://github.com/fontlab/fl/issues), with a reproduction and a suggested change. Do not open pull requests for them and never edit the local C++ source.
- For graph work in a separate clone, set `GITNEXUS_HOME` and `GITNEXUS_STORAGE_PATH` to two folders of your own before the first call. Do not use the global MCP defaults, `list-repos`, setup or bootstrap there, and do not edit the global registry. Record the command and settings. If an index lands outside your folders, keep the evidence and get a review before you repair only your own entry; never restore an old copy of the whole registry.

## Release

There is no PyPI package. A push to `main` publishes the site.

1. Put the new version at the top of CHANGELOG and run the pre-push gate by hand with `FONTLAB_API_SOURCE_ROOT` set.
2. `./publish.sh` runs `./release.sh` and waits for the workflow. `release.sh` builds the complete site first, so it needs the matching inputs. It commits all pending changes, untracked files included, makes the tag with `uvx gitnextver` and pushes branch and tag together.
3. Check that the tag and `main` on GitHub have the expected commit, that the workflow passed, and that the live pages changed. If GitHub answers 408 to a large push, use `git -c http.postBuffer=1048576000 -c http.version=HTTP/1.1 push --atomic`.
