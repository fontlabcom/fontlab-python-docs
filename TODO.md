---
this_file: TODO.md
---

# Open tasks

- [ ] Deliver the reviewed eleven-file Instamix source update through normal CI; verify source X/generated Y lineage, exact-SHA Actions and live Pages/browser behavior. Retain the locally reviewed generated candidate and existing execution/recovery holds.

- [ ] Verify the documented Instamix installation and direct-script/MCP connection workflows in the supported native build.

- [ ] Reconcile the pending Aidus provider/source-lock rename and current App/Plugmix/Fly teaching with focused affected-page checks before the full rendering/search/browser pass.

- [ ] live-verify 9.1 JSON/stroke/inktrap declarations on the "What's new in FontLab 9.1" page (FontLab 9.1.9812, serialized native lane), then remove the source-derived warnings that pass.

- [ ] Run `./build.sh --check` with the private input packet (`FONTLAB_API_SOURCE_ROOT`) to render `guide/whats-new-9-1.md`, then regenerate and review `docs/`.

- [ ] After Echopy ships a 9.1 capture, refresh the input packet and `api-sources.lock.json` so the API reference pages list the 9.1 members.

- [ ] Rename the Aidus provider in `scripts/build_reference.py:37` (`"fontlab-aidus-code": ("", "fontlab_aidus_code")`, also line 291) and in the `fontlab_aidus_code/*` entries of `api-sources.lock.json` to the current `fontlab-aidus-agentus` checkout and its `src/fontlab_aidus_agentus` package. Until then `./build.sh` finds no `fontlab-aidus-code` sibling and stops with `Missing source package: fontlab_aidus_code`, so a local build needs a stand-in checkout. Refreshing the lock needs a matching input packet (see the 2026-11-12 Remopy entry in CHANGELOG.md).

- [ ] Decide whether the website package keeps static `version = "0.1.0"` in pyproject.toml: release tags (v1.2.4 on e7594b6) carry the version, but `uv build` cannot reflect them; switch to hatch-vcs only if the owner wants tag-derived builds.

- [ ] Task 414: provision matching native sidecars/provider sources and browser permissions, rerun full Python/offline build gates, then verify actual Mac/CI generated-byte parity.

- [ ] Independently review the complete frozen-input light-theme/CI candidate, then qualify actual main X/Y Actions, Pages main:/docs, live search/browser behavior, code-only and unchanged-output runs without conflating current-provider or native acceptance.

- [ ] Reconcile Issue 207 provider/source-lock and generated documentation with current App/Plugmix APIs. The D46 snapshot refresh is done (CHANGELOG 2026-11-12); remaining are the Aidus provider rename (row above) and TypeRig, whose frozen wheel snapshot stays until the owner allows a refresh.

- [ ] Qualify strict rendering, every provider, complete search, archive routes, browser accessibility and licences; owner installation, native capture and publication need their own evidence.

- [ ] Run the exact repository checks on the integrated source, obtain independent review, commit/push the scoped milestone and verify its remote head.

- [ ] After qualified main integration, inventory obsolete branches/files, preserve unique work and remove only proven stale items with recovery evidence.

- [ ] Native-qualify the owned-window guide's windows/lifetime/four-font/history and D29rendering/publication; verified source/ordinary work moved to CHANGELOG.md.

- [ ] Native-qualify the ordinary-tested layer-identity guide with all four fonts and full history/preservation, then complete D29generated/rendered/publication gates.

- [ ] Qualify the original-node guide in native four-font/history/window workflows, then complete its D29source-lock/generated/rendered/browser/publication gates.

- [ ] Retain actual native capture/full completeness, source-lock/generated site, browser/archive/accessibility and publication holds.

- [ ] Carry global Unicode guidance through reviewed source-lock, generated reference/site, archive/routes, browser/accessibility and publication gates after D29 permits them; keep D30, native workflows, remaining fields, bridge conversion and proprietary-data qualification separate.

- [ ] Carry legacy Unicode/ROS guidance through reviewed source-lock, generated build, archive/routes, browser/accessibility and publication gates after D29 permits them; retain D30 and separate full native workflow qualification.

- [ ] Review the actual range from the accepted documentation baseline to the chosen current source/artifact tuple. Reconcile the completed dated X4 review of df35182..HEAD, D14 Fontport reference, fly.fp exception removal d2ed4c1, lunr #503 and final-10 lock6395a8f with current inputs. Preserve these historical identities; do not reset current inputs to an old lock.

- [ ] Short rebuild after the glyport release candidate and echopy's final shim refresh: all 16 gates exit 0; commit the reviewed lock.

- [ ] Verify authored Echopy native identity examples in FontLab and the rendered guide (including signature-reading and owned descriptor examples) after the D29 gates permit rebuilding.

- [ ] Verify the two authored UI examples in native PythonQt and their rendered page after D29 permits a full build. Standalone Qt cases pass; actual QFileDialog isolation requires a disposable OS account or VM.

- [ ] Qualify the native writer guide with real installed FontLab operations and final rendered pages after D29 permits rebuilding; fourteen offline snippet checks do not close those gates.

- [ ] Qualify the authored background preview/apply example in native FontLab and its rendered page once D29 permits a full build. Offline snippets pass with installed App .158 and owned native doubles.

- [ ] Qualify the bound selection examples in native FontLab and verify their rendered page after D29 permits rebuilding; installed-helper/double checks do not prove chart-cell or filtered-view preservation.

- [ ] Verify authored Glyport layer-name guide rendering after D29 permits rebuilding, and qualify native import None/empty preservation before presenting the predicate as native workflow guidance. Offline candidate examples and older-artifact negative control pass; see WORK.md.

- [ ] Carry the verified Glyph Info authored example through the reviewed source-lock, site build, browser and publication gates when D29 permits.

- [ ] Carry the installed-tested constructor-binding example through source-lock, generated/site build, browser and publication gates once D29 permits; native capture remains separate.

- [ ] Carry the installed-tested collision-preservation example through source-lock, site build/browser and publication gates once D29 permits.

- [ ] Carry the installed-tested top-level alias example through the reviewed generated/site build, browser and publication gates; owned doubles do not qualify native effects.

- [ ] Qualify the authored script-lifecycle example in native FontLab and rendered documentation after D29 permits rebuilding; ten offline examples pass against the new installed artifacts.

- [ ] Carry ordered-parameter/Arabic guidance through reviewed source-lock, generated build, browser and native-workflow gates after D29/D30 permit them.

- [ ] Qualify new genuine Echo/docs/provider artifacts and complete normal installed consumers/examples before native/publication acceptance.

- [ ] Qualify genuine matching provider artifacts and the full normal installed provider/consumer/example tuple; source acceptance is separate.

- [ ] Document only reviewed current behavior and execute new examples against matching source and ordinary artifacts.

- [ ] Complete applicableD29 native/generated/strict-build/routes/archive/browser/accessibility/licence/publication gates.

- [ ] Reconcile and qualify one current semantic example matrix from inventoried case identities and the chosen source/artifact tuple. Run the normal Docs gate, source examples and both fresh ordinary wheel/sdist prefixes. Assert all provider origins and run complete consumers without source overrides in installed mode. Preserve every original tag/scenario and dated 142/117/99/90/82/75/63/56 stage identity in CHANGELOG/WORK. Keep the seven held native/UI bodies, two Echopy native identity snippets, complete resources, CF/CG/CT/NSObject/once ABI, default/private data and original/native workflows separate under D16/D29/D30/D31.

- [ ] Root verifies the normal docs gate and both fresh ordinary tuples/consumer cohorts; native/current captures/generated references/site/publication and D16/D29/D30/D31 remain independent.

- [ ] Root normal docs gate and matching ordinary wheel/sdist/consumers; native/default/private-resource and D16/D29/D30/D31 gates remain independent.

- [ ] Qualify the matching ordinary tuples/full consumers and complete lawful resource/native/original workflows separately; retain D16/D29/D30/D31.

- [ ] Qualify the H companion ordinary artifact/consumer tuple, native/full original workflows and generated/site/publication gates independently.

- [ ] Qualify the full production factory, custom/local/resource/version/native and glyph/application production workflows; retain D16/D29/D30/D31 and generated/site/publication gates.

- [ ] Qualify corrected shared-index native/full-original workflows and generated/reference/source-lock/site/archive/browser/publication stages after D29/D30 permit them; retain D16/D31 and custom-manager/production/resource/version limits.

- [ ] Root runs the normal docs gate and both matching fresh ordinary installed tuples/consumer checks; native/current capture/generated-reference/site/publication and D16/D29/D30/D31 remain separate.

- [ ] Root runs the normal docs gate and matching ordinary wheel/sdist consumer qualification independently; native, full default resources, D16/D29/D30/D31 and publication remain held.

- [ ] Qualify matching ordinary artifact/consumer tuples and native/full original workflows independently; D16/D29/D30/D31 and all publication/resource holds remain.

- [ ] Qualify matching ordinary artifacts/consumers, native and D29/D30 gates separately.

- [ ] Complete original native/resource/version/custom-manager/1,580 unqualified factory routes, glyph/application production contracts and D29/D30 generated/publication gates.

- [ ] Qualify native/full-original workflows and generated/reference/source-lock/site/archive/browser/publication stages after D29/D30 permit them; keep D16/D31 and custom/local-manager/production/resource/version boundaries open.

- [ ] Carry global Unicode guidance through reviewed source-lock, generated reference/site, archive/routes, browser/accessibility and publication gates after D29 permits them; keep D30 and full native workflow, bridge-conversion, remaining-field and proprietary-data qualification open.

- [ ] Carry legacy Unicode/ROS guidance through reviewed source-lock, generated build, archive/routes, browser/accessibility and publication gates after D29 permits them; retain the D30 native hold and all full-workflow qualification limits.
