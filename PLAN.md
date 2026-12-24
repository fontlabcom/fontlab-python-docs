---
this_file: PLAN.md
---

# Remaining work

[TODO.md](TODO.md) has the single checks.

## Keep the reference in step with the packages

Each package release needs a new input packet, a reviewed lock and a build. Now this is
manual work after the last package is tagged. Echopy still takes the FontLab 9.2 names
from source; after a new capture, the reviewed exceptions can go. Choose one exact set of
sources for a packet. Keep the Issue 207 candidate, installed packages, FontLab checks and
publication apart from each other. Issue 123 stays paused, and its checks stay open.

## Prove the examples

Guides and examples were checked in different ways: against the source, with stand-in
objects, or in FontLab. Make one list of the examples that are tagged today and run it
three times: from source, from ordinary installed packages, and in FontLab. Old counts of
examples belong to their own versions; do not add them up. Keep the seven held examples
and do not invent missing private or default resources.

## Native guides

The guides for windows, node actions, layers, Glyph Info and managers describe contracts
that only FontLab can prove: the owner and lifetime of windows, history with Undo, Redo and
reopen, exact raw and missing values, order, shared caches, and real Foundation and font
objects. Check them on all four test fonts. Passing code outside FontLab is not enough.

## Accept the whole site

Check the published site as a reader uses it: complete search with slow or missing shards,
page sizes, keyboard and focus, archive routes, licences and source offers, and a last
search for private text in every published file. Review the Fontport docstrings and
signatures and their licence against the current packet.
