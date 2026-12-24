---
this_file: TODO.md
---

# Open tasks

Keep the TypeRig snapshot as it is until its refresh is approved.

## Build and site

- [ ] After Echopy has a FontLab 9.2 capture, make a new packet and remove the captured names from `REVIEWED_SOURCE_ADDITIONS` in `scripts/reconcile_coverage.py`.
- [ ] Compare a complete Mac build with the CI output byte by byte. 77 files differed the last time.
- [ ] Check the Pages workflow for unchanged output, code-only pushes, a `main` that moved during the build, and a build that crosses midnight UTC.
- [ ] Look at the live site: light theme, keyboard use, search, archive routes, licences, and the Instamix, 9.1, 9.2 and Fly window pages.
- [ ] Search the final HTML, search data, exports and source maps for private text again; three known raw findings need a decision.
- [ ] Correct skipped heading levels on the 8 TypeRig and Aidus Agentus member pages. The 252 archive pages stay as they are.
- [ ] Finish or close draft pull request 5 (Aidus Agentus inputs and source notices).
- [ ] Check old branches and files for unique work before removing them.

## Examples

- [ ] Run the example catalogue against the sources, then from a clean wheel and a clean sdist installation without source overrides. Check where each import comes from.
- [ ] Check the rendered Glyph Info, constructor, alias and collision examples against the pinned packages.

## In FontLab

- [ ] Run the 9.1 and 9.2 examples: strokes, ink traps, presentation overrides, masks, glyph order, file tags, bones and the location of one glyph. Keep the warning about `bytes` on 9.1.9812.
- [ ] Run the Fly window example, and check F1 focus, balloons and the Quick Help panel in both themes.
- [ ] Run the Echopy identity, signature and descriptor examples against a new capture.
- [ ] Check window recovery, layer identity and the original node actions on all four test fonts, with history and reopen.
- [ ] Run both PythonQt examples. Use a disposable account or virtual machine for `QFileDialog`.
- [ ] Check the installed writer, background preview and Apply, script lifetime, selection changes, chart cells and filtered views.
- [ ] Check Glyport imports with missing and empty layer names, ordered parameters, Arabic encodings, Unicode fields, conversions and old ROS data.
- [ ] Check shared indexes, local and custom managers, resource versions, the 1,580 open factory routes and the production workflows.
- [ ] When permitted, check the seven held UI and native cases, the original workflows, private and default resources, and the CoreFoundation, CoreGraphics, CoreText, NSObject and once bindings.
- [ ] On Windows, check Instamix setup and a second installation, direct script connections and MCP.
