"""Offline tests for schedule request shapes and date selection behavior."""

from __future__ import annotations

import importlib.util
import sys
import unittest
from pathlib import Path


MODULE_PATH = Path(__file__).with_name("pure_usvisa_schedule.py")
SPEC = importlib.util.spec_from_file_location("pure_usvisa_schedule", MODULE_PATH)
MODULE = importlib.util.module_from_spec(SPEC)
sys.modules[SPEC.name] = MODULE
SPEC.loader.exec_module(MODULE)


class FakeClient(MODULE.UsVisaScheduleClient):
    """Capture action names and payloads without performing network requests."""

    def __init__(self) -> None:
        self.calls = []

    def _action(self, route, appd, parameters):
        self.calls.append((route, appd, parameters))
        if route.endswith("schedule-days"):
            return {"ScheduleDays": [{"ID": "DAY", "Date": "2026-12-20T08:00:00Z"}], "Token": "DAY_TOKEN"}
        if route.endswith("schedule-entries"):
            return {"ScheduleEntries": [{"Num": 7, "Time": "09:00", "EntriesAvailable": 1}], "Token": "ENTRY_TOKEN"}
        return {"AllScheduled": True, "RedirectStub": "appointment-confirmation/"}


class ProtocolShapeTests(unittest.TestCase):
    """Verify request sequencing, confirmation guards, and date selection."""

    def setUp(self):
        self.client = FakeClient()
        self.context = MODULE.ScheduleContext("PRIMARY", "APPD", ["PRIMARY"], {"ID": "POST", "Name": "SHANGHAI (上海)"})

    def test_query_days_payload(self):
        result = self.client.query_days(self.context)
        route, appd, payload = self.client.calls[-1]
        self.assertEqual(route, "get-family-consular-schedule-days")
        self.assertEqual(appd, "APPD")
        self.assertEqual(payload["applications"], ["PRIMARY"])
        self.assertEqual(payload["postId"], "POST")
        self.assertEqual(result["token"], "DAY_TOKEN")

    def test_entries_then_booking_payload(self):
        day = {"ID": "DAY", "Date": "2026-12-20T08:00:00Z"}
        entries = self.client.query_entries(self.context, day, "DAY_TOKEN")
        route, _, payload = self.client.calls[-1]
        self.assertEqual(route, "get-family-consular-schedule-entries")
        self.assertEqual(payload["scheduleDayId"], "DAY")
        self.assertEqual(payload["Token"], "DAY_TOKEN")
        self.assertEqual(payload["Date"], "2026-12-20T08:00:00.000Z")
        self.assertEqual(entries["token"], "ENTRY_TOKEN")

        result = self.client.book(self.context, day, entries["entries"][0], entries["token"], confirm=True)
        route, _, payload = self.client.calls[-1]
        self.assertEqual(route, "schedule-consular-appointments-for-family")
        self.assertEqual(payload["Num"], "7")
        self.assertEqual(payload["Token"], "ENTRY_TOKEN")
        self.assertTrue(result["AllScheduled"])

    def test_booking_requires_confirmation(self):
        with self.assertRaises(ValueError):
            self.client.book(self.context, {"ID": "DAY", "Date": "2026-12-20T08:00:00Z"}, {"Num": 7}, "TOKEN")

    def test_selects_latest_day_in_month(self):
        days = [
            {"ID": None, "Date": "2027-12-03T00:00:00Z"},
            {"ID": None, "Date": "2027-12-29T00:00:00Z"},
            {"ID": None, "Date": "2028-01-05T00:00:00Z"},
        ]
        selected = MODULE.select_day(days, month="2027-12", latest=True)
        self.assertEqual(selected["Date"], "2027-12-29T00:00:00Z")

    def test_latest_month_requires_matching_day(self):
        with self.assertRaises(MODULE.ProtocolError):
            MODULE.select_day(
                [{"Date": "2027-11-30T00:00:00Z"}],
                month="2027-12",
                latest=True,
            )


if __name__ == "__main__":
    unittest.main()
