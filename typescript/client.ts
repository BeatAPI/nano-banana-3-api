/**
 * Zero-dependency strictly typed TypeScript client for Nano Banana 3 / Nano Banana 3.0 via BeatAPI (nano-banana-2.1).
 * Works in Node.js 20+, Deno, Bun, Next.js Route Handlers, and Cloudflare Workers.
 */

export interface CreateNanoBanana3Request {
  model?: string;
  prompt: string;
  resolution?: "1K" | "2K" | "4K";
  aspect_ratio?: "1:1" | "2:3" | "3:2" | "3:4" | "4:3" | "4:5" | "5:4" | "9:16" | "16:9" | "21:9" | "auto";
  output_format?: 'png' | 'jpeg';
  images?: string[];
  
  
  
  callback_url?: string;
}

export interface BeatApiTask {
  id: string;
  status: 'queued' | 'running' | 'succeeded' | 'failed' | 'canceled';
  model?: string;
  poll_after_seconds?: number;
  output?: { url?: string; media?: Array<{ url?: string }> } | null;
  usage?: Record<string, unknown>;
  error?: { code?: string; message?: string } | null;
}

export class BeatApiError extends Error {
  constructor(message: string, public readonly status: number, public readonly code?: string) {
    super(message);
    this.name = 'BeatApiError';
  }
}

export class BeatApiNanoBanana3Client {
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly defaultModel: string;

  constructor(options: { apiKey?: string; baseUrl?: string; defaultModel?: string } = {}) {
    this.apiKey = (options.apiKey ?? process.env.BEATAPI_API_KEY ?? '').trim();
    this.baseUrl = (options.baseUrl ?? process.env.BEATAPI_BASE_URL ?? 'https://api.beatapi.io').replace(/\/+$/, '');
    this.defaultModel = (options.defaultModel ?? process.env.BEATAPI_MODEL ?? "nano-banana-2.1").trim();
    if (!this.apiKey) {
      throw new BeatApiError('Set BEATAPI_API_KEY from https://beatapi.io/dashboard/api-keys', 401, 'missing_api_key');
    }
  }

  async createTask(req: CreateNanoBanana3Request, idempotencyKey = crypto.randomUUID()): Promise<BeatApiTask> {
    const res = await fetch(`${this.baseUrl}/v1/images/tasks`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify({ model: this.defaultModel, ...req }),
    });
    const body = (await res.json().catch(() => ({}))) as { data?: BeatApiTask; error?: { code?: string; message?: string } };
    if (!res.ok || !body.data) {
      throw new BeatApiError(body.error?.message ?? `BeatAPI HTTP ${res.status}`, res.status, body.error?.code);
    }
    return body.data;
  }

  async getTask(taskId: string): Promise<BeatApiTask> {
    const res = await fetch(`${this.baseUrl}/v1/tasks/${encodeURIComponent(taskId)}`, {
      headers: { Authorization: `Bearer ${this.apiKey}` },
    });
    const body = (await res.json().catch(() => ({}))) as { data?: BeatApiTask; error?: { code?: string; message?: string } };
    if (!res.ok || !body.data) {
      throw new BeatApiError(body.error?.message ?? `BeatAPI HTTP ${res.status}`, res.status, body.error?.code);
    }
    return body.data;
  }

  async waitForTask(taskId: string, timeoutMs = 600_000): Promise<BeatApiTask> {
    const deadline = Date.now() + timeoutMs;
    while (true) {
      const task = await this.getTask(taskId);
      if (task.status === 'succeeded' || task.status === 'failed' || task.status === 'canceled') {
        return task;
      }
      if (Date.now() >= deadline) {
        throw new BeatApiError(`Task ${taskId} timed out in state ${task.status}`, 408, 'poll_timeout');
      }
      await new Promise((r) => setTimeout(r, Math.max(4, Number(task.poll_after_seconds) || 6) * 1000));
    }
  }
}
