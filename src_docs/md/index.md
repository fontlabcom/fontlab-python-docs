---
this_file: src_docs/md/index.md
---

<div class="api-hero" markdown="1">

<p class="api-kicker">FontLab · Python · Qt</p>

# Python, inside FontLab.

Work with native font objects, control a running FontLab from another Python
process, and build interfaces with the application's Qt runtime in FontLab 9.1 or later.

[Connect to FontLab](guide/install.md){ .md-button .md-button--primary }
[Browse the API](reference/index.md){ .md-button }

</div>

The [manager state, ranks and placeholder-font experiments](guide/glyport-manager-state.md)
show raw container identity, retained rank caches, debug/shared construction,
observer cleanup and source-derived font/error control flow over visible owned
primitives. Actual native fonts/defaults/resources remain separately qualified.

## Start outside the application

For Glyphs metadata reads and local-manager source qualification, see
[Select the metadata manager](guide/glyport-managers.md). The guide separates
public global queries from local initialization with explicit resources, and
executes complete Chinese/Hangul algorithms over invented lawful inputs.

For changing sidebar trees, visibility, count publication and document URLs,
see [Understand sidebar trees and document metadata](guide/glyport-sidebar.md).
Its independent owned experiments execute the actual source algorithms and
identify the adapters still needed for FontLab.

```python
from fontlab_remopy import FontLab

with FontLab() as app:
    print(app.output())
    print(app.eval("21 * 2"))
```

## Use the native objects inside FontLab

```python
from echopy import fontlab as fl

node = fl.flNode(120, 340)
node.x = 160
```

Echopy exposes the original native objects. This reference is built off-host
from Python source captured in FontLab and enriched with typing and documentation.
Unknown signatures remain explicit; PySide2 reference signatures describe an
upstream binding and may differ from PythonQt.

## Find the right surface

| Task                                  | API                                                                  |
| ------------------------------------- | -------------------------------------------------------------------- |
| Edit fonts and outlines               | [fontlab](reference/fontlab.md), [fontgate](reference/fontgate.md)   |
| Use native command helpers            | [fontpr](reference/fontpr.md)                                        |
| Write native Qt interfaces            | [PythonQt](reference/PythonQt.md)                                    |
| Control FontLab remotely              | [Remopy](packages/remopy.md)                                         |
| Access panels and draw                | [Fontlabapp](packages/fontlabapp.md), [Grablab](packages/grablab.md) |
| Run Glyphs scripts and plugins        | [Glyport](packages/glyport.md)                                       |
| Use FontParts, fontTools pens and UFO | [Fontport](packages/fontport.md)                                     |
| Port PySide2 code                     | [Pythonqtside](packages/pythonqtside.md)                             |
| Short imports                         | [Fly](packages/fly.md)                                               |
| Glyph and outline library             | [TypeRig](packages/typerig.md)                                       |
| Chat with an AI agent in FontLab      | [Aidus Agentus](packages/aidus-agentus.md)                           |

Every package has an [overview, install and quick-start page](packages/index.md).
Echopy maintainers can check [module values, aliases and value documentation](guide/echopy-values.md)
with independent owned examples and explicit native/installed evidence limits.
Glyphs compatibility and full PySide2 app compatibility are partial; their guides
state what works today.

## Historical documentation

The <a href="archive/fontlab7/index.html">FontLab 7 and PythonQt archive</a> preserves the previous reference and its original deep links.

Echopy maintainers can also follow [complete namespace discovery](guide/echopy-discovery.md):
five owned experiments verify hidden dictionary names, loaded child scopes,
resolution precedence, dependency errors, cancellation and actual declarations.
These source experiments do not refresh native captures or generated reference.

For contour construction, see [original node-duplication actions](guide/original-node-actions.md):
first-reference all-layer broadcast, current-layer copies, two handles, repeated
parents, metadata and explicit missing-target reports.

[Keep distinct foreground identities](guide/glyport-layer-identities.md): eight owned backend/proxy experiments.
