---
this_file: src_docs/md/guide/whats-new-9-2.md
---

# What changed for scripts in FontLab 9.2

You can now clear a mask through its owning layer, reorder glyphs by name
and read file tags and bones directly. Check scripts that assume every
mask has a separate layer. These notes describe the 9.2 bindings and
have not been verified in a live scripting session.

## Masks and bones

Opening a font can turn a simple mask into geometry embedded in its
owner. Masks with their own anchors, guides, notes or locks can remain
separate. Check `hasMask`, then `hasEmbeddedMask` or `hasLegacyMask` if
the distinction matters. The `mask` property holds a list of shapes.

For an embedded mask, `layer.getMaskLayer(False)` returns a geometry view
with the owner's ID and name. Use `isGeometryView` and `ownerLayer` to
identify it. Removing that view with `glyph.removeLayer` does nothing.
Use **`layer.clearMask()`** to delete either form.

Check `layer.hasBones` before reading `layer.bones.shapes` and
`layer.bones.metadata`. Use `createBones()` and `clearBones()` to add or
remove bones, or `getBonesLayer(False)` to inspect them without creating any.

## Glyph order and file tags

Assign a list of names to `flPackage.glyphOrder`. Omitted glyphs go last.
Repeated or unknown names raise `ValueError`. The package's `fileTags`
property gives you ordered `(name, color)` pairs.

## Show one glyph at a different location

To compare two instances in one line, get one occurrence with
`flTextBlock.getGlyphAt(i)` and call `setLocation` on the returned
`flGlyphInfo` with an `flLocation`. This records a text history step.
Check `isEditable` before editing the displayed layer. Call
`clearPresentationOverride()` to follow the font again.

When constructing text, set the location on each `fgSymbol` before
building the `fgSymbolList`. Use `setLayerOverride(name)` to switch
back to a named layer. Assigning `layerName` directly leaves the location
in effect.
