---
this_file: README.md
---

# FontLab Python documentation

Use the [scripting guides](src_docs/md/index.md) and API reference to work
with fonts, connect from an external Python process and build PythonQt
dialogs in FontLab 9.1 or later.

Read the [published documentation](https://code.fontlab.com/fontlab-python-docs/).

## Development status

The guides cover [F1 Quick Help](src_docs/md/guide/dialog-help.md) and
[scripting changes in FontLab 9.2](src_docs/md/guide/whats-new-9-2.md).

## Repository and development

Edit pages in `src_docs/md/`. Site configuration is in `src_docs/mkdocs.yml`,
build and check scripts are in `scripts/`, and Python tests are in `tests/`.
`api-sources.lock.json` pins API inputs. `docs/` holds the generated Pages
site, and `archive/` holds the frozen FontLab 7 snapshot.

Use Python 3.12+ (CI uses 3.12), Node 22+ and uv. With the approved sibling
Echopy checkout, run the Python source tests:

```bash
uv sync --locked --group dev
uv run --group dev --with-editable ../fontlab-echopy python -B -m pytest -q -p no:cacheprovider tests
```

The CI build exposes the approved source packet through
`FONTLAB_API_SOURCE_ROOT` and `PYTHONPATH` before running the suite.
Some tests also require matching provider sources or a working Playwright Chromium.

Open checks, remaining work and release history are in [TODO.md](TODO.md),
[PLAN.md](PLAN.md) and [CHANGELOG.md](CHANGELOG.md).

## Build

Provision the locked provider sources as sibling checkouts or use the
package directory described below.

```bash
./build.sh
./build.sh --check
./build.sh --serve
./build.sh --offline
# After reviewing changed producer source:
./build.sh --update-source-lock
```

`api-sources.lock.json` pins every documented input by SHA256. Normal builds
reject missing, new or modified inputs; source changes require an explicit lock refresh. Checkout and installed-artifact modes enforce the same bytes.

The first synchronization may fetch locked build dependencies. Subsequent offline
builds use the provisioned cache and source checkouts. To use installed artifacts,
set `FONTLAB_API_SOURCE_ROOT` to their Python package directory. It must contain
all documented packages, including the Echopy capture metadata. Provider repositories are public on GitHub. Keep credentials out of build configuration.

`./build.sh --refresh-native` requires running FontLab and sibling Echopy and
Remopy checkouts. It captures the native API, regenerates and enriches Echopy,
refreshes the source lock, then builds the site.

A strict build stages the site at `.build/site`, seals the generated-input
and rendered-file manifests, then promotes the verified site into `docs/`.
`--check` regenerates API inputs in a temporary tree and verifies the existing
rendered site against the accepted manifests. Run a normal build to refresh
the baseline. `--serve` previews the site without promoting it.

Run `./scripts/accept-consumer.sh --offline` after provisioning the locked
dependencies, provider inputs and Playwright Chromium. The wrapper runs uv
sync and the browser installer before passing `--offline` to the site build.
The consumer test requires all 20 shipped-worker queries and fails if its
inputs are missing.

Run `uv run python scripts/a11y_check.py --site .build/site --out a11y.json`
for accessibility checks. Use `--pages` to choose pages.
Run `uv run python -m scripts.interaction_check --site .build/site --out DIR/receipt.json`
for link, keyboard and search checks. Screenshots go beside the receipt.

Complete search retains every original row in content-addressed page shards. Its checked global vocabulary/postings load before readiness; queries hydrate
complete matching rows through the original MaterialX/Lunr engine. The initial
5 MiB budget includes bootstrap, metadata, worker and retry UI even on a plain
static server. Explicit `.gz` assets use native `DecompressionStream`; search requires a modern browser and HTTP(S). API pages retain the 2 MiB limit.

Install Node 22+ before building. Ordinary builds invoke the committed pinned engine bundle and never run npm/npx or download language assets. The current
English configuration remains intact; other languages fail explicitly until
their exact engine assets are provisioned. To update handwritten backend source:

```bash
mkdir -p .build/search-compiler
cp scripts/search_backend/package*.json .build/search-compiler/
npm ci --prefix .build/search-compiler --ignore-scripts --no-audit --no-fund
node scripts/search_backend/compile.cjs
```

The compiler uses esbuild 0.25.12 and fflate 0.8.3. Add `--offline` to the
`npm ci` command when its cache is populated. Commit updated bundles and
hashes together. Ordinary site builds use the committed bundles.

## Coverage and archive

Each public source identity and alias has a coverage record. Class indexes retain
every member occurrence; identical captured declaration text is rendered once
and linked, without assuming native inheritance. References are paginated rather
than dropping declarations to fit page budgets.

The frozen archive preserves the original FontLab 7 and PythonQt site bytes.
The published archive adds a banner and retains the original anchors.
`route-map.json` records legacy routes and fragments, exact current targets
when known, and links already broken in the original site. Every full build
checks the archive and its routes.

## Shims of runtime-built APIs

Echopy supplies the native declarations for `fontlab`, `fontgate`,
`fontpr`, `FL` and `PythonQt`. The reference also lists `GlyphsApp` and
the provider APIs separately. FontLab menu and panel declarations come from
Fontlabapp. Aidus tools are documented under `fontlab_aidus_agentus`.
The lock includes the Echopy capture manifests and any shipped `_shim.json`
descriptors.

## Routing and search decisions

- **Pages present in the archive and the current reference.** Old FontLab7 routes
  redirect to their archived pages with the fragment. The root index and 404
  keep their own handling. The checked-in route map records 128,733 old
  route/fragment pairs, including 45,149 with current targets. Where a match
  exists, **Current version of this page** follows the mapped fragment.
- **After the 1.8 s shard deadline.** A search whose shard misses the deadline
  shows **Retry search**. Each retry of the same query doubles the per-shard
  deadline up to 30 s. Typing a new query resets it to 1.8 s.

## Examples

Browse the [separate examples site](https://code.fontlab.com/fontlab-python-examples/) for runnable scripts.

## Release audit

`uv run python scripts/release_audit.py --site .build/site --out audit.json` reads
every published byte (gzip shards and `objects.inv` decompressed) and fails on
local paths, the auditing user's identity, credentials, unreviewed e-mail
addresses, absolute source-map sources and missing licence texts. Text is checked
raw and after each decoded layer (JSON/JS escapes, percent-encoding, HTML character
references, JSON nested in strings); content deeper than the decoder's bounds is a
`decode-limit` finding, so the audit fails closed. Upstream Qt example paths are allowed only within the reviewed list and scope.
The site's [licences page](src_docs/md/licenses.md) carries every applicable text.
The receipt records digests in place of each finding's text and filename.
`--reveal` prints unredacted findings to stderr.

## Contribute

Agree to the [FontLab Individual Contributor License Agreement](https://cla-assistant.io/fontlabcom/fontlab-python-docs) before contributing.
Update source/enrichment or authored guides, regenerate, and verify real rendered
anchors, inventory, search and browser behavior. Do not edit generated output as
its source. Documentation retains the repository Apache 2.0 licence and upstream
Qt/PySide documentation attribution. See [THEME.md](THEME.md) for shared theme ownership.

## Status

The checked-in site snapshot records 260,651 member identities on 9,241
generated reference pages, including all 243,134 captured native identities.
Its complete-search manifest records 92,775 rows. See `docs/build-info.json`
and `docs/search/complete/manifest.json` for the snapshot counts.

The checked-in Pages workflow builds on pushes to `main` with the locked
input packet. It checks the generated commit in a second build before requesting
publication from `main:/docs`. Hosted checks and live Pages acceptance are open
for this release.

## Pinned source checkpoint

The [source checkpoint](src_docs/md/guide/source-checkpoint.md) describes the
workflows introduced in App .98. The current provider inputs are identified by
`api-sources.lock.json`. See the [Scriptmix guide](src_docs/md/packages/scriptmix.md)
for the current menu layout.

## Search backend development lane

Run `node --test scripts/search_backend/tests.cjs` separately from Python tests.
If backend source changes, use the locked compiler recipe under Build. The
archive has two separate Node suites.

## PythonQt archive worker maintenance

The archive has a separately verified literal-completion derivative. See
[scripts/archive_search](scripts/archive_search/README.md) for the frozen query
contract, pinned compiler, immutable provenance, regression and coverage commands.
Ordinary builds use the committed assets. The separate UI derivative preserves
literal help text and highlights matches in context. Provision the locked
archive dependencies before running the worker and UI suites.

```bash
node --test scripts/archive_search/tests.cjs
node --test scripts/archive_search/tests-ui.cjs
```
