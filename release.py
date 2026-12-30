#!/usr/bin/env -S uv run -s
# /// script
# requires-python = ">=3.11"
# dependencies = []
# ///
# this_file: release.py
"""Release this documentation repository: build, commit, tag, push.

./build.py builds the site first, so that `uvx gitnextver` commits the new output
with the other pending changes and makes the next vX.Y.Z tag. The branch and the
tag are pushed together. GitHub Pages serves main; the tag starts
.github/workflows/release.yml, which makes the GitHub release. There is no PyPI
package here. ./publish.py does the same and waits for the workflows.

If a clean HEAD already has a vX.Y.Z tag, that tag is used again.

Usage: ./release.py [patch|minor|major]
"""

import argparse
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def git(*args: str, check: bool = True) -> str:
    """Run git in the repository and return its output."""
    result = subprocess.run(
        ["git", *args], cwd=ROOT, check=False, capture_output=True, text=True
    )
    if check and result.returncode:
        sys.exit(f"error: git {' '.join(args)}\n{result.stderr.strip()}")
    return result.stdout.strip() if result.returncode == 0 else ""


def head_tag() -> str:
    """Return the vX.Y.Z tag on HEAD, or an empty string."""
    pattern = "v[0-9]*.[0-9]*.[0-9]*"
    tag = git(
        "describe", "--tags", "--exact-match", "--match", pattern, "HEAD", check=False
    )
    return tag if re.fullmatch(r"v\d+\.\d+\.\d+", tag) else ""


def is_clean() -> bool:
    return not git("status", "--porcelain", "--untracked-files=all")


def update_branch() -> str:
    """Fast-forward to upstream and return the branch name."""
    merging = git("rev-parse", "-q", "--verify", "MERGE_HEAD", check=False)
    if merging or git("diff", "--name-only", "--diff-filter=U"):
        sys.exit("error: a merge is in progress or files are unmerged")
    branch = git("symbolic-ref", "-q", "--short", "HEAD", check=False)
    if not branch:
        sys.exit("error: HEAD is detached; check out a branch")
    git("fetch", "-q", "--tags", "origin")
    if git("rev-parse", "-q", "--verify", "@{u}", check=False):
        git("merge", "-q", "--ff-only", "@{u}")
    return branch


def make_tag(bump: str) -> str:
    """Return the tag on a clean HEAD, or let gitnextver commit and tag."""
    if is_clean() and (tag := head_tag()):
        print(f"HEAD is already {tag}")
        return tag
    # push() pushes later, so that a pre-push hook shows its output. gitnextver refuses
    # --commit=False on a tree with changes, untracked files included.
    command = ["uvx", "gitnextver", "--pull=False", "--push=False", f"--bump={bump}"]
    if is_clean():
        command.append("--commit=False")
    subprocess.run(command, cwd=ROOT, check=True)
    return head_tag() or sys.exit("error: no vX.Y.Z tag on HEAD after gitnextver")


def push(branch: str, tag: str) -> None:
    """Push the branch and the tag in one step, unless origin has both."""
    wanted = {
        f"refs/heads/{branch}": git("rev-parse", "HEAD"),
        f"refs/tags/{tag}": git("rev-parse", f"refs/tags/{tag}"),
    }
    lines = git("ls-remote", "origin", *wanted).splitlines()
    remote = {ref: sha for sha, ref in (line.split() for line in lines)}
    if all(remote.get(ref) == sha for ref, sha in wanted.items()):
        print(f"origin already has {branch} and {tag}; nothing to push")
        return
    print(f"Pushing {tag} (a pre-push hook can take a while)", flush=True)
    refs = [f"HEAD:refs/heads/{branch}", f"refs/tags/{tag}"]
    subprocess.run(["git", "push", "--atomic", "origin", *refs], cwd=ROOT, check=True)


def release(bump: str = "patch") -> str:
    """Build, tag and push; return the tag."""
    branch = update_branch()
    subprocess.run([sys.executable, str(ROOT / "build.py")], cwd=ROOT, check=True)
    tag = make_tag(bump)
    if git("status", "--porcelain", "--untracked-files=no"):
        sys.exit(f"error: tracked files changed after {tag} was made")
    push(branch, tag)
    print(f"Released {tag}")
    return tag


def main() -> None:
    parser = argparse.ArgumentParser(description="Build, commit, tag and push.")
    bumps = ("patch", "minor", "major")
    parser.add_argument("bump", nargs="?", default="patch", choices=bumps)
    release(parser.parse_args().bump)


if __name__ == "__main__":
    try:
        main()
    except subprocess.CalledProcessError as error:
        sys.exit(f"error: {error}")
