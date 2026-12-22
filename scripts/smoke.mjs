import assert from "node:assert/strict";
const origin = process.argv[2] || "http://localhost:3000";
for (const path of [
  "/",
  "/courses",
  ...(process.argv.includes("--guest") ? [] : ["/login", "/register"]),

  "/api/health",
  "/iris.csv",
]) {
  const res = await fetch(new URL(path, origin));
  assert.equal(res.status, 200, path);
  if (path === "/iris.csv")
    assert.equal((await res.text()).trim().split("\n").length, 151);
}
for (const [id, values] of Object.entries({
  cloud: [5, 6, 102],
  aws: [1000, 500, 50],
  devops: [11, 400, 2],
  dsa: [14, 2, 3],
  networks: [100, 4, 3],
  os: [11, 4, 2],
  dbms: [2, 4, 17],
  web: [268, 304, 480],
  systems: [300, 300, 210],
  ml: [120, 90, 80],
  oop: [6, 5, 36],
  testing: [2, 18, 90],
  javascript: [1.4, 42, 3],
  sql: [150, 50, 7.9],
  python: [5, 1, 3.76],
})) {
  for (const [index, value] of values.entries()) {
    const page = await fetch(
      new URL("/courses/" + id + "?step=" + index, origin),
    );
    assert.equal(page.status, 200, id);
    assert.match(await page.text(), /Check answer/);
    for (const answer of [value, -1]) {
      const response = await fetch(new URL("/api/study", origin), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lesson: id + index, answer }),
      });
      assert.equal(response.status, 200);
      const result = await response.json();
      assert.equal(result.correct, answer === value, id + index);
      assert.ok(!result.saved);
    }
  }
}
console.log("Public routes, CSV and 45 exercises passed.");
