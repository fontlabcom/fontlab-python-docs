#!/usr/bin/env -S uv run -s
# /// script
# requires-python = ">=3.11"
# dependencies = []
# ///
# this_file: build.py
"""Build the documentation site: runs build.sh with the same arguments."""

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent

if __name__ == "__main__":
    command = ["bash", "build.sh", *sys.argv[1:]]
    sys.exit(subprocess.run(command, cwd=ROOT).returncode)
