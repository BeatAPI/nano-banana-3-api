<p align="center">
  <img src="assets/banner.svg" alt="Nano Banana 3 / Nano Banana 3.0 API Starter Kit by BeatAPI" width="100%" />
</p>

# Nano Banana 3 / Nano Banana 3.0 API — Python, Node.js, TypeScript & cURL Client (by BeatAPI)

[![CI](https://github.com/BeatAPI/nano-banana-3-api/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/nano-banana-3-api/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/nano-banana-3-api?style=flat-square&color=1258ff)](https://github.com/BeatAPI/nano-banana-3-api/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/nano-banana-2-1-api)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-22c55e?style=flat-square)](https://github.com/BeatAPI/nano-banana-3-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** Nano Banana 3 is an unconfirmed upcoming release with no live gateway model ID yet. This repository ships production-ready BeatAPI integrations targeting live **Nano Banana 2.1** (`nano-banana-2.1`) and **Nano Banana Pro** (`nano-banana-pro`) on `POST /v1/images/tasks`, with a single `BEATAPI_MODEL` override ready for Day-0 migration.

Zero-dependency **Python 3**, **Node.js 20+**, and **cURL** starter kit plus a local USD cost estimator for calling **Nano Banana 3 / Nano Banana 3.0** (`nano-banana-2.1`) through BeatAPI's unified REST gateway (`POST https://api.beatapi.io/v1/images/tasks`).

- **Live Model Page & Playground:** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys)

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
| **Verified Pay-As-You-Go Rates** | 1K (nano-banana-2.1): **$0.016**/img · 2K (nano-banana-2.1): **$0.018**/img · 4K (nano-banana-2.1): **$0.035**/img | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Flat per-image billing from $0.016/img (1K) to $0.035/img (4K) with no seat minimums | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks image, video, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `1K (nano-banana-2.1)` | **$0.016** / image | $0.016 per image |
| `2K (nano-banana-2.1)` | **$0.018** / image | $0.018 per image |
| `4K (nano-banana-2.1)` | **$0.035** / image | $0.035 per image |
| `4K (nano-banana-pro)` | **$0.044** / image | $0.044 per image (Pro tier) |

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

## Production Prompt & Workflow Cookbook (Nano Banana 2.1 & Pro)

Live `nano-banana-2.1` delivers **$0.016/image at 1K** and supports up to **14 simultaneous reference images**, making it ideal for e-commerce pipelines and multi-asset brand systems:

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
- Generates 1K, 2K, and native 4K PNG/JPEG outputs across 11 aspect ratios including `auto` and `21:9`.
- Supports multi-image editing and subject consistency with up to **14 reference images** (`images` array).
- Upload local reference files through `POST /v1/files` (raw binary + `Content-Length`) before calling `POST /v1/images/tasks`.
- Switch `BEATAPI_MODEL=nano-banana-pro` for maximum typography and complex layout fidelity.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Nano Banana 3 / Nano Banana 3.0 officially released yet?
No. Google (Nano Banana / Gemini Image family) has not launched a confirmed public `nano-banana-3` API endpoint yet. Rather than shipping fake placeholders, this API starter kit runs today against BeatAPI’s live **`nano-banana-2.1`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run Nano Banana 3 via BeatAPI?
Live Nano Banana 2.1 on BeatAPI: 1K $0.016/img · 2K $0.018/img · 4K $0.035/img; Pro: 1K/2K $0.039 · 4K $0.044. There is no monthly seat subscription—you only pay for succeeded output images.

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

- **Live BeatAPI Model Page & Playground:** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **Nano Banana Pro API:** [beatapi.io/nano-banana-pro-api](https://beatapi.io/nano-banana-pro-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **BeatAPI/awesome-nano-banana-3-prompts:** [github.com/BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **MCP Server (Claude / Cursor / Glama):** [BeatAPI/nano-banana-3-mcp](https://github.com/BeatAPI/nano-banana-3-mcp)
- **ComfyUI Custom Nodes:** [BeatAPI/nano-banana-3-comfyui](https://github.com/BeatAPI/nano-banana-3-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-nano-banana-3](https://github.com/BeatAPI/n8n-nodes-nano-banana-3)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
