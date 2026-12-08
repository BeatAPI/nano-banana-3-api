# Changelog

All notable changes to **BeatAPI/nano-banana-3-api** are documented in this file.

## [1.1.0] - 2026-12-08

### Added
- Custom vector hero banner (`assets/banner.svg`) and model-specific production Prompt & Workflow Cookbook.
- Community standards suite (`CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`).
- Strictly typed zero-dependency `typescript/client.ts` and production `examples/webhook_handler.mjs` callback receiver.

## [1.0.0] - 2026-12-08

### Added
- Initial release integrating **Nano Banana 3 / Nano Banana 3.0** (default live BeatAPI route `nano-banana-2.1`) against `POST https://api.beatapi.io/v1/images/tasks`, `GET /v1/tasks/{task_id}`, and `POST /v1/files`.
- Automated GitHub Actions CI (`.github/workflows/ci.yml`) validating build and test suite on every push.
