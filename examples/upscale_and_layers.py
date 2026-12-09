"""Upscale (2K-8K) and PNG layer split examples for live BeatAPI nano-banana-3-beta."""
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "python"))
from client import DEFAULT_MODEL, create_task, wait_for_task

if __name__ == "__main__":
    source_image = os.environ.get("SOURCE_IMAGE_URL", "https://cdn.beatapi.io/samples/smart-bottle.png")

    # 1. Content-preserving 4K/8K upscale (NO prompt, NO aspect_ratio)
    up = create_task({
        "model": DEFAULT_MODEL,
        "images": [source_image],
        "upscale": True,
        "resolution": "4K",
    })
    print("Upscale task:", up["id"])
    print(json.dumps(wait_for_task(up["id"]), indent=2))

    # 2. Split into background + transparent PNG foreground layers (1K or 2K, png)
    layered = create_task({
        "model": DEFAULT_MODEL,
        "prompt": "Separate the bottle, the label, and the background.",
        "images": [source_image],
        "layers": True,
        "resolution": "2K",
        "output_format": "png",
    })
    print("Layer split task:", layered["id"])
    print(json.dumps(wait_for_task(layered["id"]), indent=2))
