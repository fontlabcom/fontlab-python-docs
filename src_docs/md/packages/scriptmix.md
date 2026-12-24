---
this_file: src_docs/md/packages/scriptmix.md
---

# Scriptmix

Use Scriptmix to space a word, compare masters or check a family before export.
Its 47 tools appear in 14 categories in FontLab 9’s **Scripts** menu. The tools
share one window: a preview at the top, the controls in the middle and one bar
with the buttons at the bottom. Scriptmix 1.2.19 needs App 1.2.45 or later.

## Install and use

Open Scriptmix’s `install.vfpy` in FontLab and restart FontLab. Use matching
versions of Fly, [Fontlabapp](fontlabapp.md), Fontport and Glyport. For a
manual upgrade, move the old Scriptmix files out of the Scripts folder first.
Keep your own scripts and edits. See the [installation guide](https://github.com/fontlabcom/fontlab-python-scriptmix/blob/main/src_docs/md/install.md).

Open a copy of your font. Select the glyphs and master you want to work on.
Point at a control and hold **F1** to read its Quick Help. Release the key
to hide it. Tap **F1** once to keep help on as you move between controls.
Tap it again to turn help off.

## Where did my script go?

The old menu had 197 entries. In the Scriptmix source, open
`src_docs/md/moved.md` for the A–Z list of former scripts.
Choose the category and tool, then open the tab listed for that task.

| Former script | Category → tool → tab |
| --- | --- |
| Scale Advances | Metrics → Advance Widths → Round & scale |
| Duplicate Unicodes | Names → Glyph Identity → Duplicates |
| Text Filter | Proof → Proof Studio → Text |

The 31 demonstrations moved to [FontLab Python Examples](examples.md).
For example, find **TGlyph Window** under **Contours** and **Text Holder**
under **Utilities** in the Examples collection. Open **Names → Glyph Browser**
for the **Character Info**, **Glyph Finder**, **Glyph Metadata Tree** and
**Glyph Name Completion** tabs.

## Categories

### Metrics

- **Advance Widths** — Compare widths, make figures tabular or give marks zero advance.
- **Spacing Studio** — Balance sidebearings and judge spacing in unkerned text.
- **Vertical Metrics** — Compare heights across masters and set alignment zones.

### Proof

- **Glyph Grid** — Compare selected glyphs across masters at one scale.
- **Highest & Lowest Glyphs** — Find the drawings that extend furthest above and below the baseline.
- **Proof Studio** — Make spacing strings, find words and compare text across masters.
- **Show All Layers** — Open a proof of all foreground layers, one row per glyph.

### Masters

- **Background Tools** — Copy outlines to backgrounds or scale and shift existing backgrounds.
- **Display Next Layer** — Step forward through each selected glyph’s layers within its master.
- **Display Previous Layer** — Step back through each selected glyph’s layers within its master.
- **Interpolation Doctor** — Find incompatible masters and preview the blend before making repairs.
- **Layer Manager** — Back up, restore, copy and clean up glyph layers.
- **Reorder Shapes** — Match shape order across layers without rearranging individual contours.
- **Selection Layer Navigator** — Compare matching layers by name or step along a design axis.
- **Use Layer As Master** — Promote a displayed backup or alternate to replace its master drawing.

### Contours

- **Align and Nudge** — Line up, distribute or move nodes with their handles.
- **Contour Selection** — Select whole contours, runs of nodes or tiny shapes.
- **Curve Editor** — Convert lines and curves, retract handles or simplify outlines.
- **Derived Glyphs** — Build small caps, figures and variants from existing glyphs.
- **Hint Tools** — Add or remove PostScript hints on selected layers.
- **Node Editor** — Duplicate nodes or inspect their coordinates while drawing.
- **Outline Compatibility** — Compare contour order and node counts before interpolation.
- **Outline Doctor** — Find and fix outline problems across glyphs and masters.
- **Shape Generators** — Cut ribbons into strips, punch holes or turn curves into angular outlines.
- **Transform Studio** — Slant, rotate or reflect drawings and adjust ascenders.

### Anchors

- **Anchor Studio** — Place, align and rename anchors across masters.
- **Anchor Transfer** — Reuse anchors from glyphs, masters, other fonts or a CSV file.
- **Mark Attachment** — Check mark placement, align components and add cursive anchors.

### Components

- **Component Audit** — Trace component use and find missing bases or nested composites.
- **Component Studio** — Build composites, replace bases and edit or decompose components.

### Kerning

- **Kerning Batch** — Round, scale, limit or copy kerning across masters.
- **Kerning Browser** — Compare pairs, classes and exceptions across masters.
- **Kerning Studio** — Edit kerning pairs across masters and judge the result in context.

### Reports

- **Font Audit** — Find empty glyphs, missing case partners and gaps in Unicode coverage.
- **Font Revision Comparison** — Compare glyph sets and composite construction in open fonts.
- **Geometry Audit** — Find open contours, near misses and risky handles.
- **Live Glyph Info** — Watch widths, sidebearings and bounds across masters as you draw.

### Names

- **Character Consistency** — Check character coverage, case pairs and style links.
- **Glyph Identity** — Rename glyphs, change suffixes and resolve duplicate Unicode values.
- **Glyph Labels** — Add notes, tags and colour marks to groups of glyphs.

### Guides

- **Guide Studio** — Create grids and named or metric guides, then copy them between masters.

### Font Info

- **Encoding and Order** — Check coverage and export a custom glyph order for the Font window.
- **Font Identity** — Update names, credits and versions or make trial fonts from exported files.

### Features

- **Feature Authoring** — Write OpenType substitutions and inspect classes, alternates and ligatures.
- **Nastaliq Connections** — Compare joins between Qalmi alternates and save contextual substitutions.

### Cleanup

- **Start From Scratch** — Clear selected glyph data, stickers or backgrounds without deleting glyphs.

### Utilities

- **Magic Remover** — Remove matching details from compatible masters and intermediate layers.
