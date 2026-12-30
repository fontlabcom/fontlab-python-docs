# this_file: scripts/remove_tree.py
"""Remove a generated folder although Finder may write .DS_Store into it."""

import shutil
from pathlib import Path

TRIES = 3


def remove_tree(path: Path) -> None:
    """Remove the folder, if it exists; repeat a removal that Finder disturbed.

    Used by promote_site, build_reference and search_shards. The last failure is
    raised, so a real problem still stops the build.
    """
    for attempt in range(1, TRIES + 1):
        if not path.exists():
            return
        try:
            shutil.rmtree(path)
            return
        except OSError as error:
            if attempt == TRIES:
                raise
            print(f"Removal of {path.name} was disturbed, trying again: {error}")
