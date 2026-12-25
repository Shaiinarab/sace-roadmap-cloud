import { readFileSync } from "node:fs";

const errors = [];
const assert = (condition, message) => {
  if (!condition) errors.push(message);
};
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

const indexHtml = read("../index.html");
const stagesHtml = read("../stages.html");
const engine = read("../assets/sace-diag.js");
const match = indexHtml.match(/window\.SACE_DIAG\s*=\s*(\{[\s\S]*?\});/);
let config = null;
if (!match) {
  errors.push("index.html: window.SACE_DIAG config not found");
} else {
  try {
    config = JSON.parse(match[1]);
  } catch {
    errors.push("index.html: diagnostic config is not valid JSON");
  }
}

assert(indexHtml.includes('id="sace-diag" aria-live="polite"'),
  "index.html: diagnostic root must announce updates");
assert(stagesHtml.includes('href="index.html#sace-diag"'),
  "stages.html: diagnostic link must point to the real landing-page anchor");
assert(!stagesHtml.includes('id="sace-diag"'),
  "stages.html: must not contain a second diagnostic root");
assert(!stagesHtml.includes("window.SACE_DIAG"),
  "stages.html: must not duplicate the diagnostic configuration");
assert(!stagesHtml.includes("assets/sace-diag.js"),
  "stages.html: must not load the diagnostic engine without a container");

if (config) {
  assert(config.title.includes("خودارزیابی"), "diagnostic title must describe a self-check");
  assert(config.intro.includes("نقطه شروع پیشنهادی"), "diagnostic intro must describe a suggested start");
  assert(Array.isArray(config.stages) && config.stages.length === 10,
    "expected ten stages (00-08 plus CAP)");
  const expected = ["00","01","02","03","04","05","06","07","08","CAP"];
  let total = 0;
  for (const [i, stage] of (config.stages || []).entries()) {
    assert(stage.num === expected[i], "stage order/number differs at index " + i);
    assert(typeof stage.title === "string" && stage.title.trim(), "stage " + i + " requires a title");
    assert(Array.isArray(stage.qs) && stage.qs.length > 0, "stage " + i + " requires questions");
    for (const [qi, q] of (stage.qs || []).entries()) {
      total += 1;
      const label = "stage " + stage.num + ", question " + (qi + 1);
      assert(typeof q.q === "string" && q.q.trim(), label + ": prompt required");
      assert(Array.isArray(q.opts) && q.opts.length >= 2, label + ": at least two options required");
      assert(new Set(q.opts).size === q.opts.length, label + ": options must be unique");
      assert(Number.isInteger(q.a) && q.a >= 0 && q.a < q.opts.length,
        label + ": answer index out of range");
      assert(typeof q.concept === "string" && q.concept.trim(), label + ": concept required");
    }
  }
  assert(total === 12, "expected 12 orientation questions");
  assert(Array.isArray(config.nextLinks) && config.nextLinks.length > 0,
    "diagnostic nextLinks are required");
  for (const link of config.nextLinks || []) {
    assert(typeof link.t === "string" && link.t.trim(), "next-link title required");
    assert(typeof link.d === "string" && link.d.trim(), "next-link description required");
    try {
      const url = new URL(link.href);
      assert(url.protocol === "https:", "next links must use HTTPS");
    } catch {
      errors.push("invalid next-link URL: " + link.href);
    }
  }
}

assert(!engine.includes("innerHTML"), "diagnostic engine must not use innerHTML");
assert(engine.includes("textContent") && engine.includes("safeHref"),
  "diagnostic engine must use safe text and link rendering");
assert(!engine.includes("مسلط") && !engine.includes("mastered"),
  "diagnostic engine must not claim mastery");
assert(engine.includes("نقطه شروع پیشنهادی"),
  "diagnostic result must present an orientation suggestion");
assert(indexHtml.includes("VPS لازم نیست"),
  "landing page must state that a VPS is not a prerequisite");
assert(indexHtml.includes("mirror شخص ثالث فقط پس از بررسی"),
  "public mirrors must not be presented as trusted by default");
assert(!indexHtml.includes("hub.hamdocker.ir"),
  "unverified public mirror must not be recommended as a default");
assert(!indexHtml.includes("جایت را دقیق می‌گوید") && !indexHtml.includes("دقیقا می‌گوید"),
  "landing page must not promise exact skill placement");

if (errors.length) {
  console.error("Cloud roadmap validation failed with " + errors.length + " issue(s):");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Cloud roadmap valid: 10 stages, 12 orientation questions, safe renderer, one diagnostic config.");
}
