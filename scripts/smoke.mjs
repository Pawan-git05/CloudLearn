import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
const rows = JSON.parse(readFileSync("client/lib/academic.json", "utf8"));
const seen = new Set(),
  files = new Set(),
  routes = new Set(["index", "courses"]);
for (const { program, sem, id, files: items } of rows) {
  assert(
    !seen.has(id) &&
      id.startsWith(program + "/" + sem + "/") &&
      /^[a-z0-9/-]+$/.test(id),
  );
  seen.add(id);
  assert(items.some((f) => f.pages > 0));
  for (const r of [program, program + "/" + sem, id])
    routes.add("courses/" + r);
  for (const item of items) {
    if (item.pages) {
      assert(/^\/materials\/[A-Za-z0-9/-]+\.pdf$/.test(item.url));
      assert.equal(
        readFileSync("client/public" + item.url)
          .subarray(0, 5)
          .toString(),
        "%PDF-",
      );
      files.add(item.url);
    } else
      assert(
        item.url.startsWith(
          "https://raw.githubusercontent.com/gehuhaldwani/pyqs/",
        ) && item.year,
      );
  }
}
assert.deepEqual(
  ["btech", "bca", "mca"].map(
    (p) => rows.filter((r) => r.program === p).length,
  ),
  [94, 58, 38],
);
assert.equal(files.size, 270);
const out = "client/.release/out/";
if (process.argv.includes("--export")) {
  for (const route of routes) assert(existsSync(out + route + ".html"), route);
  for (const path of files)
    assert(
      readFileSync(out + path).equals(readFileSync("client/public" + path)),
    );
  for (const path of readdirSync(out, { recursive: true }))
    assert(
      !/(^|[\\/])(api|dashboard|login|register|\.env|node_modules|\.git)([\\/.]|$)|\.map$/.test(
        path,
      ),
      path,
    );
}
console.log(
  rows.length,
  "folders",
  files.size,
  "PDFs",
  routes.size,
  "expected pages",
);
