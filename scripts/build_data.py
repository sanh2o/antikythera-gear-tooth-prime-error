#!/usr/bin/env python3
"""Generate web/data/study.json for antikythera-gear-tooth-prime-error."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "antikythera-v1",
  "cycles": [
    {
      "id": "metonic",
      "label": "Metonic (235 synodic / 19 yr)",
      "num": 235,
      "den": 19,
      "true_ratio": 12.368266,
      "note": "Phase calendar"
    },
    {
      "id": "sidereal",
      "label": "Sidereal (254 / 19 yr)",
      "num": 254,
      "den": 19,
      "true_ratio": 13.368266,
      "note": "Star-relative moon"
    },
    {
      "id": "saros",
      "label": "Saros eclipse (223 mo / 18.03 yr)",
      "num": 223,
      "den": 18.0298,
      "true_ratio": 12.368266,
      "note": "Eclipse repeat"
    },
    {
      "id": "exeligmos",
      "label": "Exeligmos (3× Saros)",
      "num": 669,
      "den": 54.0894,
      "true_ratio": 12.368266,
      "note": "Longitude shift"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
