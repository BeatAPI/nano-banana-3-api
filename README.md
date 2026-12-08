<p align="center">
  <img src="assets/banner.svg" alt="Nano Banana 3.0 / Nano Banana 3 API Starter Kit by BeatAPI" width="100%" />
</p>

# Nano Banana 3.0 / Nano Banana 3 API — Python, Node.js, TypeScript & cURL Client (by BeatAPI)

[![CI](https://github.com/BeatAPI/nano-banana-3-api/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/nano-banana-3-api/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/nano-banana-3-api?style=flat-square&color=1258ff)](https://github.com/BeatAPI/nano-banana-3-api/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/nano-banana-3-api)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-22c55e?style=flat-square)](https://github.com/BeatAPI/nano-banana-3-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

[Prompt examples on GitHub](https://github.com/BeatAPI/awesome-nano-banana-3-prompts) · [Upcoming BeatAPI prompt gallery](https://beatapi.io/nano-banana-3-prompts?utm_source=github&utm_medium=readme&utm_campaign=nano-banana-3-api)

> **Watchlist Notice:** **[Nano Banana 3.0](https://beatapi.io/nano-banana-3-api)** (tracked pre-release as `Gempix 3 Pro` / `GEMPIX 3` / `Neon Banana`) is **coming soon to BeatAPI**. Official `@google/genai` 3.8.0 & `google-genai` 3.8.0 SDKs (Dec 7, 2026 PT) already expose its five new image parameter groups — **512–8K & custom `<width>x<height>`**, **native `TRANSPARENT` PNG**, **layered editable `SVG_LAYERING`**, **content-preserving `UPSCALE`**, and **`BASE_IMAGE` + `MASK` masked edits** (read the full breakdown in **[What Is Nano Banana 3.0?](https://beatapi.io/blog/what-is-nano-banana-3)**). Until Google publishes the final retail model ID and launch pricing, this repository runs production-ready BeatAPI calls today on live **Nano Banana 2.1** (`nano-banana-2.1`) and **Nano Banana Pro** (`nano-banana-pro`) on `POST /v1/images/tasks`, with a single `BEATAPI_MODEL` override ready for Day-0 switching.

Zero-dependency **Python 3**, **Node.js 20+**, and **cURL** starter kit plus a local USD cost estimator for calling **Nano Banana 3.0 / Nano Banana 3** (`nano-banana-2.1`) through BeatAPI's unified REST gateway (`POST https://api.beatapi.io/v1/images/tasks`).

- **Live Model Page & Playground:** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **Release Timeline & SDK 3.8.0 Guide:** [What Is Nano Banana 3.0? Release Timeline, SDK 3.8.0 & Real Use Cases](https://beatapi.io/blog/what-is-nano-banana-3)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Python / Node.js / TypeScript / cURL App"] --> B["BeatAPI Nano Banana 3 Starter Client"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=nano-banana-2.1"| D["POST /v1/images/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["PNG / JPEG Image URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Included Files & Examples

- [`python/client.py`](python/client.py) — Reusable zero-dependency Python 3 client (`create_task`, `wait_for_task`).
- [`examples/text_to_image.py`](examples/text_to_image.py) — Generate 1K–4K PNG/JPEG images from text.
- [`examples/image_edit.py`](examples/image_edit.py) — Edit/composite reference images at up to 4K.
- [`node/quickstart.mjs`](node/quickstart.mjs) & [`node/poll.mjs`](node/poll.mjs) — Zero-dependency Node.js 20+ ESM scripts.
- [`typescript/client.ts`](typescript/client.ts) — Strictly typed zero-dependency TypeScript client for Next.js, Express, and Workers.
- [`examples/webhook_handler.mjs`](examples/webhook_handler.mjs) — Production webhook receiver for `callback_url` async delivery.
- [`curl/examples.sh`](curl/examples.sh) — Direct REST cURL commands with `Idempotency-Key`.
- [`scripts/estimate-cost.mjs`](scripts/estimate-cost.mjs) — Offline USD cost estimator (no API key needed).

## Why Use BeatAPI for Nano Banana 3?

| Capability | BeatAPI (`nano-banana-2.1`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 1K (nano-banana-2.1, live): **$0.016**/img · 2K (nano-banana-2.1, live): **$0.018**/img · 4K (nano-banana-2.1, live): **$0.035**/img | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Nano Banana 3.0 coming soon; live Nano Banana 2.1 starts at $0.016/img (1K) to $0.035/img (4K) with zero seat fees | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks image, video, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `1K (nano-banana-2.1, live)` | **$0.016** / image | $0.016 per image (up to 14 free refs) |
| `2K (nano-banana-2.1, live)` | **$0.018** / image | $0.018 per image (up to 14 free refs) |
| `4K (nano-banana-2.1, live)` | **$0.035** / image | $0.035 per image (up to 14 free refs) |
| `4K (nano-banana-pro, live)` | **$0.044** / image | $0.044 per image (Pro tier) |

## Quick Start

```bash
git clone https://github.com/BeatAPI/nano-banana-3-api.git
cd nano-banana-3-api
cp .env.example .env
export BEATAPI_API_KEY=sk-your-beatapi-key

# 1. Estimate exact USD cost locally (zero API key needed)
node scripts/estimate-cost.mjs 5

# 2. Run zero-dependency Node.js 20+ example
node node/quickstart.mjs

# 3. Or run zero-dependency Python 3 examples
python3 examples/text_to_image.py
```

## Inline Examples

### Python 3 (Zero External Packages)

```python
from python.client import create_task, wait_for_task

task = create_task({
    "model": "nano-banana-2.1",
    "prompt": "Editorial studio photo of cobalt glassware on travertine stone, morning sunlight.",
    "output_format": "png",
    "resolution": "1K",
    "aspect_ratio": "1:1",
})
result = wait_for_task(task["id"])
print(result["output"]["url"])
```

### cURL (Create & Poll)

```bash
# Submit task
curl -sS -X POST "https://api.beatapi.io/v1/images/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "nano-banana-2.1",
    "prompt": "Minimalist ceramic studio macro shot in soft morning daylight.",
    "output_format": "png",
    "resolution": "1K",
    "aspect_ratio": "1:1"
  }'

# Poll result
curl -sS "https://api.beatapi.io/v1/tasks/TASK_ID" \
  -H "Authorization: Bearer $BEATAPI_API_KEY"
```

## Request Parameters & Switching Models

| Parameter | Type | Live Values / Limits | Notes |
| --- | --- | --- | --- |
| `model` | `string` | `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`, `nano-banana-2-lite` | Defaults to `nano-banana-2.1`; override via `BEATAPI_MODEL`. |
| `prompt` | `string` | 1–5,000 chars | Text-to-image or multi-image editing instruction. |
| `resolution` | `string` | `1K`, `2K`, `4K` | Native output size tier. |
| `aspect_ratio` | `string` | `1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9`, `21:9`, `auto` | Includes `auto` and `21:9`. |
| `output_format` | `string` | `png`, `jpeg` | Output file encoding. |
| `images` | `string[]` | 1–14 HTTPS URLs | Optional reference images for editing and composition remixing. |

To switch models—including moving to a new release on Day 0 without touching code—override `BEATAPI_MODEL`:

```bash
BEATAPI_MODEL=nano-banana-pro python3 examples/text_to_image.py
```

## What's Coming in Nano Banana 3.0 (Verified in `google-genai` 3.8.0)

Both official Google SDKs (`@google/genai` 3.8.0 on npm and `google-genai` 3.8.0 on PyPI, published Dec 7, 2026 PT) expose five new image-API parameter groups ahead of Nano Banana 3.0's public launch — see BeatAPI's full technical breakdown in **[What Is Nano Banana 3.0?](https://beatapi.io/blog/what-is-nano-banana-3)** and track availability on **[beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)**:

| SDK 3.8.0 Capability | What It Solves | BeatAPI Status |
| --- | --- | --- |
| **512–8K & Custom `<width>x<height>`** | Direct 8K print assets and exact web slots (e.g. `1200x630`) without post-cropping | Coming soon on [`/nano-banana-3-api`](https://beatapi.io/nano-banana-3-api) (8K live today on [Kling Image 4.0](https://beatapi.io/kling-4-0-image-api)) |
| **Native `TRANSPARENT` PNG** | Alpha-channel cutouts in one call with no second background-removal API | Coming soon (transparent PNG live today on [GPT Image 2.6](https://beatapi.io/gpt-image-2-6-api)) |
| **Layered Editable `SVG_LAYERING`** | Export separate vector layers directly into Figma or Illustrator | Coming soon on [`/nano-banana-3-api`](https://beatapi.io/nano-banana-3-api) |
| **Content-Preserving `UPSCALE`** | Screen 20 low-cost 512/1K concepts, then faithfully upscale winners to 4K/8K | Coming soon on [`/nano-banana-3-api`](https://beatapi.io/nano-banana-3-api) |
| **Pixel-Locked `BASE_IMAGE` + `MASK`** | Redraw only white-masked pixels without drifting faces, labels, or lighting | Coming soon on [`/nano-banana-3-api`](https://beatapi.io/nano-banana-3-api) |

## Production Prompt & Workflow Cookbook (Live Nano Banana 2.1 & Pro Today)

While Nano Banana 3.0 launches, live `nano-banana-2.1` delivers **$0.016/image at 1K** and supports up to **14 simultaneous reference images**, making it ideal for e-commerce pipelines and multi-asset brand systems:

### Recipe 1: 14-Reference E-Commerce Catalog Consistency
- Pass product angles + texture swatches + moodboard shots in `images: [url1, url2, ...]`:
  > *"Place the brushed aluminum espresso grinder from the first three reference images onto the warm oak kitchen counter from image 4, keeping the engraved logo crisp and adding soft 45-degree morning window shadows."*
- Recommended tier: `model: "nano-banana-2.1"`, `resolution: "2K"`, `output_format: "png"` (**$0.018/image**).

### Recipe 2: Typography-Heavy 4K Key Visuals (`nano-banana-pro`)
- When rendering posters, packaging labels, or UI mockups with exact headlines, switch to `model: "nano-banana-pro"`, `resolution: "4K"` (**$0.044/image**):
  > *"Swiss modernist exhibition poster on textured off-white cotton paper. Bold Helvetica headline reading 'AUTUMN ACOUSTICS 2026', cobalt geometric wave motif below, crisp micro-printed dates in lower left."*

### Recipe 3: High-Throughput 1K Exploration → 4K Production
- Generate 10 layout candidates at `1K` (**$0.16 total**), pick the strongest composition, and re-render or edit at `4K` (**$0.035**).

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/images/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `nano-banana-2.1` (selectable live models: `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`, `nano-banana-2-lite`)
- Upcoming **Nano Banana 3.0** capabilities verified in `@google/genai` 3.8.0 & `google-genai` 3.8.0: `512`–`8K` & custom `<width>x<height>`, `TRANSPARENT` PNG background, `SVG_LAYERING`, batch `UPSCALE`, and `BASE_IMAGE` + `MASK` masked edits ([read full breakdown](https://beatapi.io/blog/what-is-nano-banana-3)).
- Live today on `nano-banana-2.1` & `nano-banana-pro`: 1K/2K/4K PNG/JPEG across 11 aspect ratios with up to **14 reference images** (`images` array).
- Need native transparent PNGs or 8K today before Nano Banana 3.0 launches? Call live [GPT Image 2.6](https://beatapi.io/gpt-image-2-6-api) (transparent PNG/GIF) or [Kling Image 4.0](https://beatapi.io/kling-4-0-image-api) (8K) with the exact same BeatAPI key.
- Upload local reference files through `POST /v1/files` (raw binary + `Content-Length`) before calling `POST /v1/images/tasks`.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Nano Banana 3.0 / Nano Banana 3 officially released yet?
No. Google (Nano Banana / Gemini Image family) has not launched a confirmed public `nano-banana-3` API endpoint yet. Rather than shipping fake placeholders, this API starter kit runs today against BeatAPI’s live **`nano-banana-2.1`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run Nano Banana 3 via BeatAPI?
Nano Banana 3.0 pricing publishes at launch on beatapi.io/nano-banana-3-api. Live today on BeatAPI — Nano Banana 2.1: 1K $0.016 · 2K $0.018 · 4K $0.035/img; Pro: 1K/2K $0.039 · 4K $0.044/img. There is no monthly seat subscription—you only pay for succeeded output images.

### 3. How do I switch models when a new Nano Banana 3 model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your API starter kit). Because BeatAPI normalizes `POST /v1/images/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support multi-image editing and 4K output?
Yes. Live `nano-banana-2.1` supports text-to-image and multi-image editing with up to **14 reference images** at **1K, 2K, and 4K** in PNG or JPEG format.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Do I need to install third-party SDKs to run the Python, Node.js, or TypeScript examples?
No. The Python 3 scripts (`urllib.request`), Node.js 20+ scripts (native `fetch`), and strict TypeScript client all use zero external runtime packages, so you can clone the repo and integrate immediately.

## Running Tests

```bash
python3 -m unittest discover -s tests -v
node --test tests/test_estimator.mjs
bash -n curl/examples.sh
```

## Related BeatAPI Projects

- **Live BeatAPI Model Page & Playground:** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **What Is Nano Banana 3.0? (SDK 3.8.0 & Timeline Guide):** [beatapi.io/blog/what-is-nano-banana-3](https://beatapi.io/blog/what-is-nano-banana-3)
- **Live Nano Banana 2.1 API ($0.016/img):** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **Live Nano Banana Pro API ($0.039/img):** [beatapi.io/nano-banana-pro-api](https://beatapi.io/nano-banana-pro-api)
- **BeatAPI/awesome-nano-banana-3-prompts:** [github.com/BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **MCP Server (Claude / Cursor / Glama):** [BeatAPI/nano-banana-3-mcp](https://github.com/BeatAPI/nano-banana-3-mcp)
- **ComfyUI Custom Nodes:** [BeatAPI/nano-banana-3-comfyui](https://github.com/BeatAPI/nano-banana-3-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-nano-banana-3](https://github.com/BeatAPI/n8n-nodes-nano-banana-3)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
