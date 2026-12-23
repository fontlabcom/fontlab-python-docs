---
this_file: src_docs/md/guide/build.md
---

# Rebuild and contribute

The reference consumes Echopy's captured/enriched Python sources and adjacent
stubs. It renders as the actual `fontlab`, `fontgate`, `fontpr`, `PythonQt.*`
namespaces. Runtime inspection is disabled throughout normal documentation builds.

Use Python 3.12 or later, Node 22 or later, and uv.
Source checkout mode uses sibling ecosystem repositories. Installed artifact
mode selects one provisioned Python package directory with
`FONTLAB_API_SOURCE_ROOT`. Private sources are provisioned using authenticated
GitHub tooling, without embedding credentials in the project.

```bash
./build.sh
./build.sh --check
./build.sh --serve
```

The first environment synchronization may fetch locked dependencies. Once the
dependency cache and source inputs exist, run `./build.sh --offline` to build without network access or FontLab.
`--check` regenerates API inputs in a temporary directory and verifies the
existing rendered site against the accepted build. Run `--serve` for a local
preview. Explicit native refresh captures inside FontLab before generation
and enrichment.

Generated coverage records every identity and exact source hash. Class indexes
retain each member occurrence; identical captured text is linked to one full
declaration. This sharing does not assert native inheritance or object identity.

Before contributing, agree to the repository's FontLab contributor license
agreement. Change source or enrichment inputs, regenerate, verify rendered
references and cross-links, and include tests for changed behavior. Preserve
source attribution and the Qt/PySide documentation licenses.

## Include build source

The source-lock helper compares documented inputs with their recorded SHA256
hashes. A normal build refuses changed input bytes. Review producer changes
before requesting a lock refresh.

<!--codeinclude-->

[Source-lock helper](../../../scripts/source_lock.py)

<!--/codeinclude-->
