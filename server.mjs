// Aqua site server: serves the static Framer export and POST /api/chat (AI SDK + Claude).
// Run: npm install && npm start   (needs ANTHROPIC_API_KEY in .env)
// Inside the chatbot-test workspace, packages also resolve from the root node_modules, so no install is needed there.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { streamText, tool, isStepCount } from "ai";
import { anthropic } from "@ai-sdk/anthropic";
import { z } from "zod";
import { searchProducts, warmSearch } from "./search.mjs";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const PORT = Number(process.env.PORT) || 8818;
const MODEL = process.env.AQUA_MODEL || "claude-haiku-5-5";

// OpenUI image components need absolute URLs ("must be a real URL"); relative paths render as empty cards.
const SITE_URL = (process.env.SITE_URL || `http://localhost:${PORT}`).replace(/\/$/, "");
const PRODUCTS_FILE = join(ROOT, "ai/products.json");
const openuiPrompt = await readFile(join(ROOT, "ai/system-prompt.txt"), "utf8");

const CATEGORIES = {
  bottles: "Bottles", tumblers: "Tumblers", kids: "Kids' cups", filter: "Filter bottles", carafes: "Carafes",
  lids: "Lids", straws: "Straws & cleaning", carry: "Carry (sleeves, slings, holders)", flavour: "Flavour add-ons", bundles: "Gift sets (bundles)",
};
// The spec keys worth putting in the prompt; everything else is on the product page.
const SPEC_KEYS = ["capacity", "insulation", "ageRange", "filter", "filterLife", "neckSize", "fitDiameter", "contents", "retailValue", "bundlePrice", "youSave", "packSize", "pieces", "servingGuide", "flavour"];
const clip = (v, n = 70) => (String(v).length > n ? String(v).slice(0, n - 1) + "…" : String(v));

// One compact line per product keeps all 110 in the prompt (~8k tokens) instead of the 190 KB raw JSON.
function productLine(p, nameOf) {
  const bits = [`id=${p.id}`, `${p.name} (${p.type})`, `$${p.price}`, `page=${p.page}`];
  const specs = SPEC_KEYS.filter((k) => p.specs?.[k] != null).map((k) => `${k}: ${clip(p.specs[k])}`);
  if (specs.length) bits.push(specs.join("; "));
  if (p.colors?.length) bits.push(`colours: ${p.colors.join("/")}`);
  if (p.bestFor?.length) bits.push(`best for: ${p.bestFor.join(", ")}`);
  if (p.fits?.length) bits.push(`FITS: ${p.fits.map(nameOf).join(", ")}`);
  if (p.includes?.length) bits.push(`INCLUDES: ${p.includes.map(nameOf).join(" + ")}`);
  if (p.rating) bits.push(`${p.rating}★ (${p.reviewCount})`);
  return "- " + bits.join(" | ");
}

// Reload products.json whenever its mtime changes, so catalog edits show up without a restart.
let cache = { mtime: -1, products: [], byName: new Map(), catalogText: "" };
async function catalog() {
  const { mtimeMs } = await stat(PRODUCTS_FILE);
  if (mtimeMs === cache.mtime) return cache;
  try {
    // OpenUI image components need absolute URLs ("must be a real URL"); relative paths render as empty cards.
    const products = JSON.parse(await readFile(PRODUCTS_FILE, "utf8")).map((p) => ({
      ...p,
      image: SITE_URL + p.image,
      page: SITE_URL + p.page,
    }));
    const names = new Map(products.map((p) => [p.id, p.name]));
    const nameOf = (id) => names.get(id) || id;
    const catalogText = Object.entries(CATEGORIES)
      .map(([key, label]) => `## ${label} [category=${key}]\n${products.filter((p) => p.category === key).map((p) => productLine(p, nameOf)).join("\n")}`)
      .join("\n\n");
    cache = { mtime: mtimeMs, products, byName: new Map(products.map((p) => [p.name.toLowerCase(), p])), catalogText };
    console.log(`[catalog] loaded ${products.length} products`);
  } catch (e) {
    console.error("[catalog] could not load products.json:", e.message);
    if (!cache.products.length) throw e; // keep serving the last good catalog otherwise
  }
  return cache;
}
await catalog();
warmSearch(cache.products); // load the model + embed the catalog now, not on the first keystroke

function buildInstructions({ products, catalogText }) {
  return {
    role: "system",
    content: `You are Aqua, the shopping assistant for aqua, a store that sells ${products.length} stylish drinkware products in ${Object.keys(CATEGORIES).length} categories: bottles, tumblers, kids' cups, filter bottles, carafes, lids, straws & cleaning, carry accessories, flavour add-ons and gift sets.

RULES
- Recommend ONLY products from the CATALOG below. Never invent products, prices, specs, capacities, stock, ratings or discounts.
- Catalog lines are summaries. For any detail they do not state (materials, weight, dimensions, dishwasher/care, features, FAQ, description, other specs), call getProduct with the ids FIRST, before writing any reply text, then answer from its result. If the full record does not state it either, say it isn't listed here and link the product page.
- Match the need to the right category: a lid, sleeve, sling or holder for a bottle -> use FITS (only suggest items whose FITS list names that bottle; if none does, say so). A bundle -> use INCLUDES and the youSave / retailValue / bundlePrice specs for contents and savings. Kids / toddlers -> kids' cups (check ageRange). Hiking, travel or tap water -> filter bottles, insulated bottles, tumblers. Add flavour or infusion -> flavour add-ons and carafes. Respect any budget the user gives.
- Prices are in USD. When comparing, quote the exact price; for bundles quote the bundle price and the saving.
- Show recommended products (2–4) together in ONE CompositeCardBlock grid — never one block per product. Each item:
  header = ImageText(<image>, <name>, <name>, <type>), body = one short Text on why it fits (for bundles, what is in it and the saving; for lids/carry, which bottles it fits),
  footer = {price: BoldText("number", "$<price>"), button: Button("View product", @OpenUrl(<page>), "primary", "normal", "small")}.
  Every card must have its price and button. <page> is the page=... URL from the catalog entry; <image> is ${SITE_URL}/generated/aqua-<id>.jpg. Never use IconText or Icon for a product — always ImageText with its catalog image.
- Use a Table for comparisons. Keep prose short (1–2 sentences).
- End with a FollowUpBlock of 2–3 short next questions.
- Off-topic requests: reply briefly that you only help with aqua products.

CATALOG (prices in USD; ${products.length} products, grouped by category)
${catalogText}

${openuiPrompt}`,
    // Anthropic prompt caching: the long catalog + OpenUI spec is reused on every turn.
    providerOptions: { anthropic: { cacheControl: { type: "ephemeral" } } },
  };
}

const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".mp4": "video/mp4", ".bin": "application/octet-stream",
};

async function serveStatic(req, res) {
  let path;
  try { path = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { return send(res, 400, "Bad path"); }
  const file = normalize(join(ROOT, path.endsWith("/") ? path + "index.html" : path));
  // Block traversal and dotfiles (.env, .git, .claude …).
  if (!file.startsWith(ROOT) || file.slice(ROOT.length).split(sep).some((s) => s.startsWith("."))) {
    return send(res, 404, "Not found");
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(body);
  } catch {
    send(res, 404, "Not found");
  }
}

async function chat(req, res) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return send(res, 503, JSON.stringify({ error: "Add ANTHROPIC_API_KEY to aqua-site/.env and restart the server." }), "application/json");
  }
  let messages;
  try {
    messages = validMessages(JSON.parse(await readBody(req)).messages);
  } catch (e) {
    return send(res, 400, JSON.stringify({ error: e.message }), "application/json");
  }

  const started = Date.now();
  const cat = await catalog();
  const result = streamText({
    model: anthropic(MODEL),
    instructions: buildInstructions(cat),
    messages,
    tools: {
      getProduct: tool({
        description: "Full catalog record (description, features, all specs, care, FAQ, colours) for up to 6 product ids.",
        inputSchema: z.object({ ids: z.array(z.string()).min(1).max(6).describe("catalog ids, e.g. kairo, boost-set") }),
        execute: async ({ ids }) => ({
          // After a tool result the model drifts into markdown, which the OpenUI renderer drops; restate the format here.
          format: "Reply now in OpenUI Lang only, starting with root = Card(...). No markdown, no prose outside components.",
          products: ids.map((id) => {
            const p = cat.products.find((x) => x.id === id);
            return p ? { ...p, hoverImage: undefined, tags: undefined } : { id, error: "no product with this id" };
          }),
        }),
      }),
    },
    stopWhen: isStepCount(3), // ponytail: one lookup round + the reply; raise if it needs to chain lookups
    maxOutputTokens: 4000,
    // Haiku 5.5 thinks adaptively by default; that hidden reasoning ate the token cap and cut replies off.
    // A shopping reply needs speed, not deliberation (docs: thinking can be disabled at effort ≤ high).
    providerOptions: { anthropic: { thinking: { type: "disabled" }, effort: "medium" } },
  });

  // Walk the full stream ourselves: the plain text stream silently drops errors.
  // Headers wait for the first text, so an early failure can still be a JSON error the chat box shows.
  let chars = 0;
  let pending = ""; // OpenUI Lang is line-based: hold the unfinished line so imageIcons sees whole statements
  // Before a getProduct call the model often writes a "let me check…" preamble; any prose ahead of
  // `root = …` breaks the OpenUI parse, so hold text back until the program starts and drop what came before.
  let inProgram = false;
  try {
    for await (const part of result.stream) {
      if (part.type === "error") throw part.error;
      if (part.type === "tool-call") console.log(`[chat] ${part.toolName}(${JSON.stringify(part.input)})`);
      if (part.type === "finish-step" && !inProgram) pending += "\n"; // steps' text runs together otherwise
      if (part.type !== "text-delta" || !part.text) continue;
      if (!res.headersSent) res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache" });
      if (res.destroyed) break; // client went away
      pending += part.text;
      chars += part.text.length;
      if (!inProgram) {
        const at = pending.search(/^root\s*=/m);
        if (at < 0) continue;
        pending = pending.slice(at);
        inProgram = true;
      }
      const cut = pending.lastIndexOf("\n") + 1;
      if (cut) { res.write(imageIcons(pending.slice(0, cut), cat.byName)); pending = pending.slice(cut); }
    }
    // No `root =` at all (plain-text reply): send it as-is rather than nothing.
    if (pending && !res.destroyed) res.write(imageIcons(pending, cat.byName));
    const [finish, raw, usage] = await Promise.all([result.finishReason, result.rawFinishReason, result.usage]);
    console.log(`[chat] ${finish}${raw && raw !== finish ? ` (${raw})` : ""} ${chars} chars, ${usage?.outputTokens ?? "?"} out tokens, ${Date.now() - started}ms`);
  } catch (error) {
    console.error(`[chat] failed after ${chars} chars:`, error?.message || error);
    if (!res.headersSent) {
      return send(res, 502, JSON.stringify({ error: `AI request failed: ${error?.message || "unknown error"}` }), "application/json");
    }
  }
  res.end();
}

// The model sometimes copies the spec's IconText examples for products; swap any IconText whose
// title is a catalog product for an ImageText with its real photo. Handles one level of nested parens (inline Icon(...)).
function imageIcons(text, byName) {
  return text.replace(/IconText\(((?:[^()]|\([^()]*\))*)\)/g, (call, args) => {
    const strings = [...args.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
    const i = strings.findIndex((s) => byName.has(s.toLowerCase()));
    if (i < 0) return call;
    const p = byName.get(strings[i].toLowerCase());
    const q = JSON.stringify;
    return `ImageText(${q(p.image)}, ${q(p.name)}, ${q(p.name)}, ${q(strings[i + 1] ?? p.type)})`;
  });
}

// Trust boundary: the browser sends the whole history, so cap and shape it.
function validMessages(list) {
  if (!Array.isArray(list) || list.length === 0 || list.length > 40) throw new Error("messages must be 1–40 items");
  const out = list.map((m) => {
    if (!m || !["user", "assistant"].includes(m.role) || typeof m.content !== "string" || !m.content.trim() || m.content.length > 12000) {
      throw new Error("each message needs role user|assistant and non-empty content");
    }
    return { role: m.role, content: m.content };
  });
  if (out.at(-1).role !== "user") throw new Error("last message must be from the user");
  return out;
}

function readBody(req, limit = 200_000) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.setEncoding("utf8");
    req.on("data", (c) => { data += c; if (data.length > limit) { reject(new Error("body too large")); req.destroy(); } });
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type });
  res.end(body);
}

createServer((req, res) => {
  if (req.url.startsWith("/api/search")) {
    if (req.method !== "GET") return send(res, 405, "GET only");
    return catalog()
      .then((cat) => searchProducts(cat.products, new URL(req.url, "http://x").searchParams.get("q")))
      .then((hits) => { res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" }); res.end(JSON.stringify(hits)); })
      .catch((e) => { console.error("[search]", e.message); send(res, 500, "[]", "application/json"); });
  }
  if (req.url.startsWith("/api/chat")) {
    return req.method === "POST" ? chat(req, res) : send(res, 405, "POST only");
  }
  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, "Method not allowed");
  serveStatic(req, res);
}).listen(PORT, () => console.log(`aqua → http://localhost:${PORT}  (model: ${MODEL})`));
