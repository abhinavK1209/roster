#!/usr/bin/env python3
"""Fetch one roster page through Scrapling and write the HTML body to stdout."""

from __future__ import annotations

import argparse
import sys

from scrapling.fetchers import DynamicFetcher, Fetcher


def fetch_static(url: str) -> bytes:
    response = Fetcher.get(
        url,
        headers={
            "accept": "text/html",
            "user-agent": "NBA-Roster-Hub/1.0 (manual educational roster refresh; respectful rate limiting)",
        },
        impersonate="chrome",
        timeout=20,
    )
    return response.body


def fetch_browser(url: str) -> bytes:
    response = DynamicFetcher.fetch(
        url,
        headless=True,
        network_idle=True,
        timeout=30_000,
    )
    return response.body


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch an NBA roster page through Scrapling.")
    parser.add_argument("url")
    parser.add_argument(
        "--mode",
        choices=("auto", "static", "browser"),
        default="auto",
        help="Scrapling fetcher mode. Auto tries static first, then browser if the body looks incomplete.",
    )
    args = parser.parse_args()

    try:
        if args.mode == "static":
            body = fetch_static(args.url)
        elif args.mode == "browser":
            body = fetch_browser(args.url)
        else:
            body = fetch_static(args.url)
            if len(body) < 10_000 or b"/nba/player/" not in body:
                body = fetch_browser(args.url)
    except Exception as exc:
        print(f"Scrapling fetch failed: {exc}", file=sys.stderr)
        return 1

    sys.stdout.buffer.write(body)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
