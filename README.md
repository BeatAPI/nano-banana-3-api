<p align="center">
  <img src="assets/banner.svg" alt="Nano Banana 3 API Starter Kit" width="100%" />
</p>

# Nano Banana 3 API: Python, Node.js, TypeScript and cURL

[![CI](https://github.com/BeatAPI/nano-banana-3-api/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/nano-banana-3-api/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/nano-banana-3-api?style=flat-square&color=1258ff)](https://github.com/BeatAPI/nano-banana-3-api/releases)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-22c55e?style=flat-square)](https://github.com/BeatAPI/nano-banana-3-api)
[![Try on RapidAPI](https://img.shields.io/badge/Try%20on-RapidAPI-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/nano-banana-3-api-ai-image-generator-editor-8k1)
[![Run on Apify](https://img.shields.io/badge/Run%20on-Apify-00B388?style=flat-square)](https://apify.com/beatapi/beatapi-nano-banana-3)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

Nano Banana 3 is Google's image generation and editing model for 1K–8K output, transparent PNGs, raster layers and upscaling.

The examples submit and poll image tasks from Python, Node.js, TypeScript and cURL. The local estimator calculates the cost for each resolution without an API key.

[Nano Banana 3 API](https://beatapi.io/nano-banana-3-api) · [Nano Banana 3 image examples and prompts](https://beatapi.io/nano-banana-3-prompts) · [API pricing](https://beatapi.io/pricing) · [Nano Banana 3 API reference](https://beatapi.io/docs/api-reference/image-api/nano-banana-3)

[Create an API key](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Python / Node.js / TypeScript / cURL App"] --> B["Nano Banana 3 Client"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=nano-banana-3-beta"| D["POST /v1/images/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["PNG / JPEG Image URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Included Files & Examples

- [`python/client.py`](python/client.py) - Reusable zero-dependency Python 3 client (`create_task`, `wait_for_task`).
- [`examples/text_to_image.py`](examples/text_to_image.py) - Generate 1K–8K PNG/JPEG images from text.
- [`examples/image_edit.py`](examples/image_edit.py) - Edit/composite up to 14 reference images.
- [`examples/upscale_and_layers.py`](examples/upscale_and_layers.py) - Content-preserving 2K–8K `upscale: true` and PNG `layers: true` split.
- [`examples/pdf_and_video_to_image.py`](examples/pdf_and_video_to_image.py) - Ground generation on 1–3 PDF `documents` or 1 MP4/YouTube `videos` link.
- [`node/quickstart.mjs`](node/quickstart.mjs) & [`node/poll.mjs`](node/poll.mjs) - Zero-dependency Node.js 20+ ESM scripts.
- [`typescript/client.ts`](typescript/client.ts) - Strictly typed zero-dependency TypeScript client matching `NanoBanana3BetaImageRequest`.
- [`examples/webhook_handler.mjs`](examples/webhook_handler.mjs) - Production webhook receiver for `callback_url` async delivery.
- [`curl/examples.sh`](curl/examples.sh) - Direct REST cURL commands with `Idempotency-Key`.
- [`scripts/estimate-cost.mjs`](scripts/estimate-cost.mjs) - Offline USD cost estimator (zero API key needed).

## Nano Banana 3 pricing

| Tier | BeatAPI Rate | Savings vs Google Official List |
| --- | --- | --- |
| `1K (nano-banana-3-beta)` | **$0.025** / image | 26% off Google list ($0.0336/img) |
| `2K (nano-banana-3-beta)` | **$0.025** / image | 50% off Google list ($0.0504/img) |
| `4K (nano-banana-3-beta)` | **$0.035** / image | 69% off Google list ($0.1130/img) |
| `8K (nano-banana-3-beta)` | **$0.05** / image | 85% off Google list ($0.3402/img · defaults to jpeg) |

## Quick Start

```bash
git clone https://github.com/BeatAPI/nano-banana-3-api.git
cd nano-banana-3-api
cp .env.example .env
export BEATAPI_API_KEY=sk-your-beatapi-key

# 1. Estimate USD cost locally (zero API key needed)
node scripts/estimate-cost.mjs 5

# 2. Run zero-dependency Node.js 20+ example
node node/quickstart.mjs

# 3. Or run zero-dependency Python 3 examples
python3 examples/text_to_image.py
python3 examples/upscale_and_layers.py
python3 examples/pdf_and_video_to_image.py
```

## Inline Examples

### Python 3 (Transparent PNG Cutout - $0.025 at 2K)

```python
from python.client import create_task, wait_for_task

task = create_task({
    "model": "nano-banana-3-beta",
    "prompt": "A glass water bottle sticker with soft highlights.",
    "resolution": "2K",
    "background": "transparent",
    "output_format": "png",
})
result = wait_for_task(task["id"])
print(result["output"]["url"])
```

### cURL (8K Upscale for $0.05 - 85% Off Google)

```bash
curl -sS -X POST "https://api.beatapi.io/v1/images/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "nano-banana-3-beta",
    "images": ["https://cdn.beatapi.io/samples/smart-bottle.png"],
    "upscale": true,
    "resolution": "8K"
  }'
```

## Live OpenAPI Request Parameters (`NanoBanana3BetaImageRequest`)

| Parameter | Type | Live Values / Limits | Contract Notes |
| --- | --- | --- | --- |
| `model` | `string` | `nano-banana-3-beta` | Defaults to `nano-banana-3-beta`; override via `BEATAPI_MODEL`. |
| `prompt` | `string` | 1–5,000 chars | Required except with `upscale: true` (**send none**) and `layers: true` (optional). |
| `images` | `string[]` | 1–14 HTTPS PNG/JPEG/WebP URLs | Validated on task creation; omit for text-to-image. |
| `resolution` | `string` | `1K`, `2K`, `4K`, `8K` | `$0.025` / `$0.025` / `$0.035` / `$0.05`. |
| `aspect_ratio` | `string` | 14 presets (`1:1`–`8:1`) + `auto` | Omit when `upscale: true`. |
| `output_format` | `string` | `png`, `jpeg` | Defaults to `png`; **at 8K defaults to `jpeg`** (send `png` for PNG). |
| `background` | `string` | `auto`, `opaque`, `transparent` | `transparent` requires `png` (rejected with `jpeg`). |
| `upscale` | `boolean` | `true` / `false` | Enlarges 1 image to `2K`/`4K`/`8K` without redrawing (no `prompt`, no `aspect_ratio`). |
| `layers` | `boolean` | `true` / `false` | Splits 1 image into background + transparent PNG layers (`1K`/`2K`, `output_format: "png"`). |
| `documents` | `string[]` | 1–3 HTTPS PDF URLs | Model reads the PDFs before drawing. |
| `videos` | `string[]` | 1 HTTPS MP4 or YouTube URL | Model watches the video before drawing. |

## Nano Banana 3 image controls

| Parameter | What It Does on `POST /v1/images/tasks` | Contract Rules |
| --- | --- | --- |
| **`background: "transparent"`** | Generates native alpha-channel PNG cutouts, icons, and product stickers in one call | Requires `output_format: "png"` (cannot combine with `jpeg`) |
| **`upscale: true`** | Enlarges 1 image in `images` to `2K`, `4K`, or `8K` without redrawing composition | Send **no `prompt`** and omit `aspect_ratio` |
| **`layers: true`** | Splits 1 image in `images` into a background layer + transparent PNG foreground layers | `prompt` optional; `resolution` `1K`/`2K`; `output_format: "png"` |
| **`documents: [pdf_url]`** | Reads 1–3 public HTTPS PDF files before drawing (e.g. report-to-infographic) | Public HTTPS PDF links |
| **`videos: [video_url]`** | Watches 1 public MP4 or YouTube URL before drawing (e.g. trailer-to-poster) | 1 HTTPS MP4 or public YouTube URL |
| **`resolution: "8K"`** | Ultra-high-res 8K output for **$0.05/img** (85% off Google’s `$0.3402` list) | Defaults to `jpeg` at 8K; send `output_format: "png"` for PNG |

## Production Prompt & Workflow Cookbook (`nano-banana-3-beta`)

### Recipe 1: Transparent PNG Product Cutout (**$0.025 at 2K** - 50% off Google)
> *"A glass water bottle sticker with crisp highlights and frosted label, clean edges on transparent background."*
- Params: `model: "nano-banana-3-beta"`, `resolution: "2K"`, `background: "transparent"`, `output_format: "png"`.

### Recipe 2: Content-Preserving 8K Upscale (**$0.05** - 85% off Google’s $0.3402)
- Pass `model: "nano-banana-3-beta"`, `images: ["https://..."]`, `upscale: true`, `resolution: "8K"` (send **no `prompt`** and omit `aspect_ratio`).

### Recipe 3: Layer Split (`layers: true`) & Multimodal PDF/Video Grounding
- **Layer Split:** `images: [product_url]`, `layers: true`, `resolution: "2K"`, `output_format: "png"`, optional `prompt: "Separate the bottle, the label, and the background."`.
- **PDF Infographic / Video Poster:** pass `documents: ["https://.../report.pdf"]` with `aspect_ratio: "9:16"`, or `videos: ["https://.../trailer.mp4"]` with `aspect_ratio: "2:3"`.

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/images/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `nano-banana-3-beta` (selectable live models: `nano-banana-3-beta`, `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`)
- Live BeatAPI gateway model ID: **`nano-banana-3-beta`** (`POST /v1/images/tasks`, strict OpenAPI schema `additionalProperties: false`).
- **Transparent PNG:** set `background: "transparent"` + `output_format: "png"` (combining `transparent` with `jpeg` is rejected).
- **Upscale (`upscale: true`):** enlarges 1 image in `images` without redrawing - send **no `prompt`**, omit `aspect_ratio`, and set `resolution` to `2K`, `4K`, or `8K`.
- **Layer Split (`layers: true`):** splits 1 image in `images` into a background layer + transparent PNG foreground layers (`prompt` optional, `resolution` `1K` or `2K`, `output_format: "png"`).
- **Multimodal Grounding:** pass 1–3 public HTTPS PDF URLs in `documents` (e.g. PDF-to-infographic) or 1 MP4 / YouTube URL in `videos` (e.g. trailer-to-poster).
- **8K Default Format:** at `8K`, `output_format` defaults to `jpeg` - pass `output_format: "png"` explicitly if you need PNG.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [API key dashboard](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Running Tests

```bash
python3 -m unittest discover -s tests -v
node --test tests/test_estimator.mjs
bash -n curl/examples.sh
```

## Also Available On

[![Try on RapidAPI](https://img.shields.io/badge/Try%20on-RapidAPI-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/nano-banana-3-api-ai-image-generator-editor-8k1) [![Run on Apify](https://img.shields.io/badge/Run%20on-Apify-00B388?style=flat-square)](https://apify.com/beatapi/beatapi-nano-banana-3)

- **RapidAPI Hub:** [Nano Banana 3 API on RapidAPI](https://rapidapi.com/kh844257437/api/nano-banana-3-api-ai-image-generator-editor-8k1) - access channel on RapidAPI Hub
- **Apify Store:** [Nano Banana 3 Actor on Apify](https://apify.com/beatapi/beatapi-nano-banana-3) - access channel on Apify Store

## License

MIT - see [LICENSE](LICENSE).

## Companion repositories

| Repository | Use case |
| --- | --- |
| [nano-banana-3-api](https://github.com/BeatAPI/nano-banana-3-api) | Python client and API examples |
| [nano-banana-3-mcp](https://github.com/BeatAPI/nano-banana-3-mcp) | MCP tools for AI assistants |
| [n8n-nodes-nano-banana-3](https://github.com/BeatAPI/n8n-nodes-nano-banana-3) | n8n workflow automation |
| [nano-banana-3-comfyui](https://github.com/BeatAPI/nano-banana-3-comfyui) | ComfyUI nodes and workflows |
| [awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts) | Prompts and credited image examples |
