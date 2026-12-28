"""Experimental booking path that reuses an authenticated Chrome page.

This file is retained as a request-shape reference for the pure HTTP client.
The final mutation is guarded by the --confirm argument.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[4]))

from api_client import BrowserApiClient


def main() -> int:
    """Select the latest matching day and submit its first available entry."""
    parser = argparse.ArgumentParser()
    parser.add_argument("--post", default="GUANGZHOU")
    parser.add_argument("--month", default="2027-12")
    parser.add_argument("--confirm", action="store_true")
    args = parser.parse_args()
    if not args.confirm:
        raise SystemExit("Pass --confirm to submit the appointment")

    client = BrowserApiClient()
    try:
        primary_id = client.page.evaluate(
            "typeof jsdata !== 'undefined' ? jsdata.primaryId : null"
        )
        if not primary_id:
            raise RuntimeError("Schedule page does not expose primaryId")
        appd = next(
            cookie["value"]
            for cookie in client.page.cookies()
            if cookie.get("name") == "ppuid"
            and "usvisascheduling.com" in cookie.get("domain", "")
        )
        members = client._schedule_action(
            "query-family-members-consular",
            appd,
            {"primaryId": primary_id, "visaClass": "all"},
        ).get("Members", [])
        applications = [item["ApplicationID"] for item in members]
        posts = client._schedule_action(
            "query-consular-posts", appd, {"applicationId": primary_id}
        ).get("Posts", [])
        post = next(item for item in posts if item.get("Name", "").startswith(args.post))
        days_response = client._schedule_action(
            "get-family-consular-schedule-days",
            appd,
            {
                "primaryId": primary_id,
                "applications": applications,
                "scheduleDayId": "",
                "scheduleEntryId": "",
                "postId": post["ID"],
                "isReschedule": "false",
            },
        )
        day = max(
            item
            for item in days_response.get("ScheduleDays", [])
            if str(item.get("Date", "")).startswith(args.month)
        )
        date_value = f'{day["Date"]}T00:00:00.000Z'
        entries_response = client._schedule_action(
            "get-family-consular-schedule-entries",
            appd,
            {
                "primaryId": None,
                "applications": None,
                "scheduleDayId": day.get("ID"),
                "scheduleEntryId": "",
                "postId": None,
                "Token": days_response.get("Token"),
                "Date": date_value,
                "isReschedule": "false",
            },
        )
        entries = entries_response.get("ScheduleEntries", [])
        if not entries:
            raise RuntimeError("Selected day has no available time entries")
        entry = entries[0]
        booking = client._schedule_action(
            "schedule-consular-appointments-for-family",
            appd,
            {
                "primaryId": None,
                "applications": None,
                "scheduleDayId": day.get("ID"),
                "scheduleEntryId": "",
                "postId": None,
                "Token": entries_response.get("Token"),
                "Date": date_value,
                "Num": str(entry["Num"]),
            },
        )
        print(json.dumps({"date": day["Date"], "entry": entry, "booking": booking}, ensure_ascii=False, indent=2))
        return 0
    finally:
        client.close()


if __name__ == "__main__":
    raise SystemExit(main())
