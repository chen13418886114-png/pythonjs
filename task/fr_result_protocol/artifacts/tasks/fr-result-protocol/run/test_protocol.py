import importlib.util
import json
import sys
from pathlib import Path


RUN_DIR = Path(__file__).resolve().parent
MODULE_PATH = RUN_DIR / "pure_fr_result_protocol.py"


def load_worker():
    spec = importlib.util.spec_from_file_location("pure_fr_result_protocol", MODULE_PATH)
    if spec is None or spec.loader is None:
        raise RuntimeError("protocol worker import spec was not created")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


def main() -> None:
    worker = load_worker()
    fixture = json.loads((RUN_DIR / "fixtures.json").read_text(encoding="utf-8"))
    dates, times = worker.booking_date_time_arrays(fixture["record"])
    assert dates == fixture["expectedDates"]
    assert times == fixture["expectedTimes"]
    assert worker.TASK_API_DATA["country"] == "\u6cd5\u56fd"
    assert worker.TASK_API_DATA["bookStatue"]
    print("PASS: configuration and booking date/time mapping")


if __name__ == "__main__":
    main()

