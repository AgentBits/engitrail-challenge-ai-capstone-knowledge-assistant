// The platform team's model client. It works already: you don't need to change it.
//
// It sends one Messages API request:
//   POST {baseUrl}/v1/messages
//   headers: x-api-key, anthropic-version: 2023-06-01, content-type: application/json
//   body:    { model, max_tokens, system?, messages: [{ role, content }] }
// and returns the reply's text, stop reason and token usage. Failures throw a ModelError.

export const API_VERSION = "2023-06-01";
export const DEFAULT_MODEL = "claude-haiku-5-5";
export const DEFAULT_MAX_TOKENS = 512;
export const DEFAULT_TIMEOUT_MS = 30_000;

/** Where the model lives and how to call it. Tests point this at the fake model server. */
export interface ModelOptions {
  baseUrl: string;
  apiKey: string;
  model?: string;
  maxTokens?: number;
  timeoutMs?: number;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ModelRequest {
  system?: string;
  messages: ChatMessage[];
}

export interface Usage {
  inputTokens: number;
  outputTokens: number;
}

export interface ModelReply {
  text: string;
  stopReason: string;
  usage: Usage;
}

export type ModelErrorKind = "auth" | "bad_request" | "rate_limited" | "server" | "timeout";

export class ModelError extends Error {
  readonly kind: ModelErrorKind;
  readonly status?: number;

  constructor(kind: ModelErrorKind, message: string, status?: number) {
    super(message);
    this.name = "ModelError";
    this.kind = kind;
    this.status = status;
  }
}

function kindFor(status: number): ModelErrorKind {
  if (status === 401 || status === 403) return "auth";
  if (status === 429) return "rate_limited";
  if (status >= 500) return "server";
  return "bad_request";
}

/** Sends one request to the model and returns its text, stop reason and usage. */
export async function callModel(request: ModelRequest, options: ModelOptions): Promise<ModelReply> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  let response: Response;
  try {
    response = await fetch(`${options.baseUrl.replace(/\/+$/, "")}/v1/messages`, {
      method: "POST",
      headers: {
        "x-api-key": options.apiKey,
        "anthropic-version": API_VERSION,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: options.model ?? DEFAULT_MODEL,
        max_tokens: options.maxTokens ?? DEFAULT_MAX_TOKENS,
        ...(request.system ? { system: request.system } : {}),
        messages: request.messages,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    const name = err instanceof Error ? err.name : "";
    if (name === "TimeoutError" || name === "AbortError")
      throw new ModelError("timeout", `No reply within ${timeoutMs} ms.`);
    throw new ModelError("server", "Couldn't reach the model endpoint.");
  }
  const body = (await response.json().catch(() => undefined)) as
    | {
        content?: Array<{ type?: string; text?: string }>;
        stop_reason?: string;
        usage?: { input_tokens?: number; output_tokens?: number };
        error?: { message?: string };
      }
    | undefined;
  if (!response.ok)
    throw new ModelError(
      kindFor(response.status),
      body?.error?.message ?? `The endpoint answered ${response.status}.`,
      response.status,
    );
  if (!Array.isArray(body?.content))
    throw new ModelError("server", "The reply had no content.", response.status);
  return {
    text: body.content
      .filter((b) => b?.type === "text" && typeof b.text === "string")
      .map((b) => b.text)
      .join(""),
    stopReason: body.stop_reason ?? "end_turn",
    usage: {
      inputTokens: body.usage?.input_tokens ?? 0,
      outputTokens: body.usage?.output_tokens ?? 0,
    },
  };
}
