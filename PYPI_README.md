# beatapi-nano-banana-3

Python client for the [Nano Banana 3 API](https://beatapi.io/nano-banana-3-api) on BeatAPI. Generate images through a straightforward Python wrapper backed by your existing `BEATAPI_API_KEY`.

Check request parameters and response payloads in the [Nano Banana 3 API Documentation](https://beatapi.io/docs/api-reference/image-api/nano-banana-3), test ideas from the [Nano Banana 3 Prompt Gallery](https://beatapi.io/nano-banana-3-prompts), and view current pay-as-you-go rates on [BeatAPI Pricing](https://beatapi.io/pricing).

## Installation

```bash
python -m pip install beatapi-nano-banana-3
export BEATAPI_API_KEY="your-api-key"
```

## Python

```python
from beatapi_nano_banana_3 import create_task, wait_for_task

task = create_task({
    "model": "nano-banana-3-beta",
    "prompt": "Brushed titanium headphones on wet basalt stone.",
    "resolution": "1K",
    "aspect_ratio": "1:1",
    "output_format": "png"
})
print(task["id"])
print(wait_for_task(task["id"]))
```

## CLI

Omit `--wait` to return the submitted task immediately.

```bash
beatapi-nano-banana-3 --wait '{"prompt":"Brushed titanium headphones on wet basalt stone.","resolution":"1K","aspect_ratio":"1:1","output_format":"png"}'
```

## Pricing snapshot

1K and 2K images cost $0.025 each, 4K $0.035 and 8K $0.05.

## Resources

- **Model Page**: [Nano Banana 3 API](https://beatapi.io/nano-banana-3-api)
- **Pricing**: [BeatAPI Pricing](https://beatapi.io/pricing)
- **API Reference**: [Nano Banana 3 API Documentation](https://beatapi.io/docs/api-reference/image-api/nano-banana-3)
- **Prompt Examples**: [Nano Banana 3 Prompt Gallery](https://beatapi.io/nano-banana-3-prompts)
- **Repository**: [BeatAPI/nano-banana-3-api on GitHub](https://github.com/BeatAPI/nano-banana-3-api)
- **Issues**: [BeatAPI/nano-banana-3-api issues](https://github.com/BeatAPI/nano-banana-3-api/issues)
