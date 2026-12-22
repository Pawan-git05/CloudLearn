import { readFileSync } from "node:fs";
import { join } from "node:path";
export function answers() {
  const rows = readFileSync(join(process.cwd(), "public", "iris.csv"), "utf8")
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.split(","));
  const petals = rows.map((r) => Number(r[2]));
  return new Map(
    Object.entries({
      cloud0: 5,
      cloud1: 6,
      cloud2: 102,
      aws0: 1000,
      aws1: 500,
      aws2: 50,
      devops0: 11,
      devops1: 400,
      devops2: 2,
      dsa0: 14,
      dsa1: 2,
      dsa2: 3,
      networks0: 100,
      networks1: 4,
      networks2: 3,
      os0: 11,
      os1: 4,
      os2: 2,
      dbms0: 2,
      dbms1: 4,
      dbms2: 17,
      web0: 268,
      web1: 304,
      web2: 480,
      systems0: 300,
      systems1: 300,
      systems2: 210,
      ml0: 120,
      ml1: 90,
      ml2: 80,
      oop0: 6,
      oop1: 5,
      oop2: 36,
      testing0: 2,
      testing1: 18,
      testing2: 90,
      javascript0: petals[0],
      javascript1: petals.filter((p) => p > 5).length,
      javascript2: new Set(rows.map((r) => r[4])).size,
      sql0: rows.length,
      sql1: rows.filter((r) => r[4] === "Iris-setosa").length,
      sql2: Math.max(...rows.map((r) => Number(r[0]))),
      python0: rows[0].length,
      python1: Math.min(...petals),
      python2: Number(
        (petals.reduce((a, b) => a + b, 0) / rows.length).toFixed(2),
      ),
    }),
  );
}
