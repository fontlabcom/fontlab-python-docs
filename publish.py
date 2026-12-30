#!/usr/bin/env -S uv run -s
# /// script
# requires-python = ">=3.11"
# dependencies = []
# ///
# this_file: publish.py
"""Release this documentation repository and wait for its GitHub workflows.

Runs ./release.py, then watches the workflows of the pushed commit: the
documentation build and the GitHub release. There is no PyPI package here.

Usage: ./publish.py [patch|minor|major]
"""

import argparse
import json
import subprocess
import sys
import time

from release import ROOT, git, release

WAIT_SECONDS = 5
TRIES = 24
GRACE_TRIES = 6  # GitHub can list the documentation run later than the release
RELEASE = "Release"


def gh(*args: str) -> str:
    """Run the GitHub CLI and return its output."""
    return subprocess.run(
        ["gh", *args], cwd=ROOT, check=True, stdout=subprocess.PIPE, text=True
    ).stdout.strip()


def find_runs(repo: str, commit: str) -> dict[str, int]:
    """Return the push runs of the commit by name; the release run must be there.

    A commit that main already had gets no new documentation run.
    """
    fields = "databaseId,workflowName,event"
    command = ["run", "list", "-R", repo, "--commit", commit, "--json", fields]
    release_seen = 0
    for attempt in range(TRIES + GRACE_TRIES):
        if attempt:
            time.sleep(WAIT_SECONDS)
        runs = [run for run in json.loads(gh(*command)) if run["event"] == "push"]
        found = {run["workflowName"]: run["databaseId"] for run in reversed(runs)}
        release_seen += RELEASE in found
        if release_seen and len(found) > 1:
            return found
        if release_seen > GRACE_TRIES:
            print("Only the Release run was found; no documentation run was checked")
            return found
        if not release_seen and attempt >= TRIES - 1:
            break
    sys.exit(f"error: workflows missing for {commit}; see gh run list -R {repo}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Release and wait for GitHub.")
    bumps = ("patch", "minor", "major")
    parser.add_argument("bump", nargs="?", default="patch", choices=bumps)
    tag = release(parser.parse_args().bump)
    repo = gh("repo", "view", "--json", "nameWithOwner", "-q", ".nameWithOwner")
    for name, run in find_runs(repo, git("rev-parse", "HEAD")).items():
        print(f"Waiting for {name}", flush=True)
        watch = ["gh", "run", "watch", str(run), "-R", repo, "--exit-status"]
        subprocess.run(watch, cwd=ROOT, check=True)
    print(f"Published {tag}")


if __name__ == "__main__":
    try:
        main()
    except subprocess.CalledProcessError as error:
        sys.exit(f"error: {error}")
