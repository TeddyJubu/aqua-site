// Instant hybrid product search for the Ask Aqua box (GET /api/search?q=…).
// Orama ranks keywords (prefixes as you type, typos, field boosts); a local bge-small model adds meaning
// ("something for my toddler" -> kids' cups). Runs in-process: no API key, ~3 ms per query, 33 MB model.
import { create, insertMultiple, search } from "@orama/orama";
import { env, pipeline } from "@huggingface/transformers";
import { fileURLToPath } from "node:url";

// Dot-folder: the static server never serves dotfiles. fileURLToPath, not .pathname: the repo path has a space.
env.cacheDir = fileURLToPath(new URL("./.models/", import.meta.url));
const MODEL = "Xenova/bge-small-en-v1.5"; // 384-dim; downloaded once from Hugging Face, then cached
const QUERY_PREFIX = "Represent this sentence for searching relevant passages: "; // bge's query instruction
const FIELDS = ["name", "type", "colors", "tags", "bestFor", "text"];
const BOOST = { name: 3, colors: 2, type: 2, tags: 1.5, bestFor: 1.5 };

const embedder = pipeline("feature-extraction", MODEL, { dtype: "q8" });
async function embed(texts) {
  const out = await (await embedder)(texts, { pooling: "cls", normalize: true });
  return out.tolist();
}

// What the model reads for each product: identity and use first, the long description last (truncated by the model).
const docText = (p) =>
  [p.name, p.type, p.category, p.colors?.join(" "), p.tags?.join(" "), p.bestFor?.join(", "), p.tagline, p.description]
    .filter(Boolean).join(". ");

const vectors = new Map(); // doc text -> embedding, so a catalog edit re-embeds only the products that changed
let index = null; // { products, db: Promise }

async function build(products) {
  const texts = products.map(docText);
  const missing = [...new Set(texts.filter((t) => !vectors.has(t)))];
  for (let i = 0; i < missing.length; i += 32) {
    const batch = missing.slice(i, i + 32);
    (await embed(batch)).forEach((v, j) => vectors.set(batch[j], v));
  }
  const db = create({
    schema: { name: "string", type: "string", colors: "string[]", tags: "string[]", bestFor: "string[]", text: "string", embedding: "vector[384]" },
  });
  await insertMultiple(db, products.map((p, i) => ({
    id: p.id, name: p.name, type: p.type, colors: p.colors ?? [], tags: p.tags ?? [], bestFor: p.bestFor ?? [],
    text: texts[i], embedding: vectors.get(texts[i]),
  })));
  console.log(`[search] indexed ${products.length} products (${missing.length} embedded)`);
  return db;
}

// `products` is the server's catalog array; a new array (products.json changed) rebuilds the index.
function dbFor(products) {
  if (index?.products !== products) index = { products, db: build(products) };
  return index.db;
}
export const warmSearch = (products) => dbFor(products).catch((e) => console.error("[search] index failed:", e.message));

// How much to trust keywords vs meaning for this query, and how similar a product must be to count.
function weightsFor(term) {
  // TODO(human)
  return { text: 0.5, vector: 0.5, similarity: 0.6 };
}

export async function searchProducts(products, q, limit = 8) {
  const term = String(q ?? "").trim().slice(0, 200);
  if (term.length < 2) return [];
  const [db, [vector]] = await Promise.all([dbFor(products), embed([QUERY_PREFIX + term])]);
  const { text, vector: vec, similarity } = weightsFor(term);
  const res = await search(db, {
    mode: "hybrid", term, properties: FIELDS, boost: BOOST,
    tolerance: term.length > 4 ? 1 : 0, // typo tolerance on short prefixes matches half the catalog
    vector: { value: vector, property: "embedding" }, similarity,
    // Orama treats a 0 weight as "unset" and falls back to 50/50, so clamp instead of zeroing.
    hybridWeights: { text: Math.max(text, 0.01), vector: Math.max(vec, 0.01) },
    limit,
  });
  const byId = new Map(products.map((p) => [p.id, p]));
  return res.hits.map(({ id, score }) => {
    const p = byId.get(id);
    return { id, name: p.name, type: p.type, price: p.price, image: p.image, page: p.page, score: +score.toFixed(3) };
  });
}
