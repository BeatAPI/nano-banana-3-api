"""PDF-to-infographic and Video-to-poster examples for live BeatAPI nano-banana-3-beta."""
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "python"))
from client import DEFAULT_MODEL, create_task, wait_for_task

if __name__ == "__main__":
    pdf_url = os.environ.get("PDF_URL", "https://cdn.beatapi.io/samples/report.pdf")
    video_url = os.environ.get("VIDEO_URL", "https://cdn.beatapi.io/samples/trailer.mp4")

    # 1. Read 1-3 PDFs before drawing an infographic
    infographic = create_task({
        "model": DEFAULT_MODEL,
        "prompt": "Turn the report into a clean, one-page executive infographic.",
        "documents": [pdf_url],
        "aspect_ratio": "9:16",
        "resolution": "2K",
        "output_format": "png",
    })
    print("PDF infographic task:", infographic["id"])
    print(json.dumps(wait_for_task(infographic["id"]), indent=2))

    # 2. Watch 1 MP4 or public YouTube video before designing a poster
    poster = create_task({
        "model": DEFAULT_MODEL,
        "prompt": "Make a theatrical poster for the film shown in the video.",
        "videos": [video_url],
        "aspect_ratio": "2:3",
        "resolution": "4K",
        "output_format": "png",
    })
    print("Video poster task:", poster["id"])
    print(json.dumps(wait_for_task(poster["id"]), indent=2))
