# Nano Banana 3 API Python Client

Nano Banana 3 is Google's image generation and editing model for 1K–8K output, transparent PNGs, raster layers and upscaling.

The Python client and CLI submit image tasks and poll for results using `BEATAPI_API_KEY`.

[Nano Banana 3 API](https://beatapi.io/nano-banana-3-api) · [Nano Banana 3 image examples and prompts](https://beatapi.io/nano-banana-3-prompts) · [API pricing](https://beatapi.io/pricing) · [Nano Banana 3 API reference](https://beatapi.io/docs/api-reference/image-api/nano-banana-3)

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

[Report a client issue](https://github.com/BeatAPI/nano-banana-3-api/issues)

## Companion repositories

| Repository | Use case |
| --- | --- |
| [nano-banana-3-api](https://github.com/BeatAPI/nano-banana-3-api) | Python client and API examples |
| [nano-banana-3-mcp](https://github.com/BeatAPI/nano-banana-3-mcp) | MCP tools for AI assistants |
| [n8n-nodes-nano-banana-3](https://github.com/BeatAPI/n8n-nodes-nano-banana-3) | n8n workflow automation |
| [nano-banana-3-comfyui](https://github.com/BeatAPI/nano-banana-3-comfyui) | ComfyUI nodes and workflows |
| [awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts) | Prompts and credited image examples |
