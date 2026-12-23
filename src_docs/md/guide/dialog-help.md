---
this_file: src_docs/md/guide/dialog-help.md
---

# Help and layout in your dialogs

Give each control a short explanation that appears when the user points
at it and presses F1. FontLab displays the text in a Quick Help balloon
or in the Quick Help panel when it is open in help mode.

## Try it in FontLab

Run this in the Scripting panel with Fly installed. Point at **Close**,
tap F1 to turn help on, then tap it again to turn help off. Holding F1
for at least 400 ms shows help until you release the key.

```python
from fly import qt

dialog = qt.QtGui.QDialog()
dialog.setWindowTitle("Quick Help")
layout = qt.QtGui.QVBoxLayout(dialog)
layout.setContentsMargins(12, 12, 12, 12)
button = qt.QtGui.QPushButton("Close", dialog)
button.setStatusTip("**Close**\n\nDismiss this example without changing the font.")
button.clicked.connect(lambda *args: dialog.reject())
layout.addWidget(button)
button.setFocus()
dialog.exec()
```

`setStatusTip` sets the `statusTip` property. F1 reads it from the widget
under the pointer. Neither `toolTip` nor `whatsThis` supplies a fallback.
Give a control keyboard focus on opening, and set tips on labels, controls,
list and tree items, menu actions and containers with empty space. A tip
on the dialog itself won't cover its children.

Use a bold title and one to three short paragraphs. The balloon cannot
scroll. Avoid vertical bars because FontLab drops the final bar and all
text after it. A leading `@` looks up a built-in help key.

## Match the surrounding interface

- In a dialog with header and footer bars, give the outer layout zero
  margins and spacing. Use 32 px bars and 12 px margins inside the body.
- Give panel rows 6 px on each side and zero above and below. Leave 4 px
  between controls, 2 px between related icons and 8 px between groups.
- Inherit the host font. Typical text sizes are 11 px in panels, 12 px
  in menus and 9–10 px for small labels.
- Inherit the application palette so both themes work. Use `Window` for
  backgrounds, `Base` and `Text` for fields, `Dark` for bars, `Mid` for
  sidebars and `Highlight` for selections. Leave the application style sheet alone.

These details come from the FontLab 9.2 source. The example still needs a
live check in FontLab.
