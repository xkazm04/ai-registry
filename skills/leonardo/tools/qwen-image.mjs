#!/usr/bin/env node

/**
 * Text-to-image via Alibaba DashScope (Qwen-Image 2.0), the third generator, behind
 * openai-image.mjs and leonardo-gpt-image.mjs. It runs on $QWEN_API_KEY, so it keeps working when
 * the Leonardo API token pool is empty.
 *
 * One synchronous call: POST multimodal-generation/generation, then download the result URL (valid
 * for 24 hours). The older `qwen-image`, `-plus` and `-max` models and their async
 * text2image/image-synthesis task flow were retired on 2026-10-10 (Model Studio decommissioning page,
 * read 2026-12-28). `qwen-image-2.0` is the fast model, `qwen-image-2.0-pro` the detailed one. This
 * path follows the published reference and has not been run live yet.
 *
 * `prompt_extend` is disabled by default: DashScope otherwise rewrites a terse
 * prompt into a florid one (adding shadows, depth, extra props), which is exactly
 * what a FLAT trace-friendly source must not have.
 *
 * `--negative` is worth spending: this family of models happily adds drop shadows,
 * gradients, cartoon faces and a tinted backdrop unless told not to.
 *
 * Usage:
 *   node qwen-image.mjs generate --prompt "..." --output path.png \
 *     [--size 1024*1024] [--model qwen-image-2.0] [--negative "..."] [--seed 42] [--extend]
 *
 * Every provider call has a deadline (default 10 min; LEONARDO_FETCH_TIMEOUT_MS
 * overrides) - see fetch-deadline.mjs. A stalled call fails the run with a timeout
 * message; there is no retry.
 */

import { writeFileSync, mkdirSync } from "fs";
import { dirname, resolve } from "path";
import { withDeadline } from "./fetch-deadline.mjs";

const API_KEY = process.env.QWEN_API_KEY;
const BASE = (process.env.QWEN_IMAGE_BASE_URL || "https://dashscope-intl.aliyuncs.com").replace(/\/+$/, "");
const ENDPOINT = `${BASE}/api/v1/services/aigc/multimodal-generation/generation`;

function parseArgs(argv) {
  const a = {};
  for (let i = 3; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      const k = argv[i].slice(2), n = argv[i + 1];
      if (n && !n.startsWith("--")) { a[k] = n; i++; } else a[k] = true;
    }
  }
  return a;
}
const die = (o) => { console.error(JSON.stringify(o, null, 2)); process.exit(1); };

async function generate(args) {
  if (!args.prompt || !args.output) die({ error: "Usage: generate --prompt \"...\" --output path.png" });

  const model = args.model || "qwen-image-2.0";
  const body = {
    model,
    input: { messages: [{ role: "user", content: [{ text: args.prompt }] }] },
    parameters: {
      size: args.size || "1024*1024",
      n: 1,
      prompt_extend: Boolean(args.extend),
      watermark: false,
      ...(args.negative ? { negative_prompt: args.negative } : {}),
      ...(args.seed ? { seed: Number(args.seed) } : {}),
    },
  };

  process.stderr.write(`[${model}] generate ${body.parameters.size}\n`);
  const { ok, status, json } = await withDeadline("DashScope generation", async (signal) => {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal,
    });
    return { ok: res.ok, status: res.status, json: await res.json().catch(() => ({})) };
  });
  const url = json?.output?.choices?.[0]?.message?.content?.find((c) => c.image)?.image;
  if (!ok || !url) die({ error: `DashScope HTTP ${status}, no image in the reply`, model, body: json });

  const img = await withDeadline("DashScope image download", async (signal) => {
    const r = await fetch(url, { signal });
    return { ok: r.ok, status: r.status, buf: r.ok ? Buffer.from(await r.arrayBuffer()) : null };
  }).catch((e) => ({ ok: false, status: String(e?.message || e) }));
  // the image is paid for: name the URL so it can be fetched again before it expires
  if (!img.ok) die({ error: `download failed: ${img.status}`, url });
  const abs = resolve(args.output);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, img.buf);
  console.log(JSON.stringify({ success: true, model, output: abs, bytes: img.buf.length, url }, null, 2));
}

const cmd = process.argv[2];
if (!API_KEY) die({ error: "QWEN_API_KEY not set" });
if (cmd !== "generate") die({ error: `unknown command '${cmd ?? ""}' — expected: generate` });
generate(parseArgs(process.argv)).catch((e) => die({ error: String(e?.message || e) }));
