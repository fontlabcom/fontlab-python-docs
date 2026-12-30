# this_file: tests/test_remove_tree.py
"""A folder that Finder writes to during the removal is still removed."""

import shutil

import pytest

from scripts import remove_tree as module


def _disturbed(monkeypatch, failures):
    """Let Finder add .DS_Store at the end of the first removals."""
    calls = []
    original = shutil.rmtree

    def rmtree(path):
        calls.append(path)
        original(path)
        if len(calls) <= failures:
            path.mkdir()
            (path / ".DS_Store").touch()
            raise OSError(66, "Directory not empty")

    monkeypatch.setattr(module.shutil, "rmtree", rmtree)
    return calls


def test_remove_tree_when_finder_writes_during_removal_then_repeats(
    tmp_path, monkeypatch
):
    tree = tmp_path / "tree"
    (tree / "sub").mkdir(parents=True)
    calls = _disturbed(monkeypatch, module.TRIES - 1)
    module.remove_tree(tree)
    assert not tree.exists()
    assert len(calls) == module.TRIES


def test_remove_tree_when_every_try_fails_then_raises(tmp_path, monkeypatch):
    tree = tmp_path / "tree"
    tree.mkdir()
    _disturbed(monkeypatch, module.TRIES)
    with pytest.raises(OSError):
        module.remove_tree(tree)


def test_remove_tree_when_folder_is_missing_then_does_nothing(tmp_path):
    module.remove_tree(tmp_path / "missing")
