import {
  cpSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  existsSync,
} from "node:fs";
import { join, dirname } from "node:path";
const stage = "client/.release";
const put = (p, data) => {
  const path = join(stage, p);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
};
const read = (p) => readFileSync(join("client", p), "utf8");
const page = "app/courses/[[...path]]/page.tsx";
if (process.argv.includes("--package")) {
  const out = ".qa/academic-release/.vercel/output";
  if (existsSync(out)) throw Error("Choose a fresh release directory");
  cpSync(join(stage, "out"), join(out, "static"), { recursive: true });
  cpSync(
    "Docs/CloudLearn-Report.pdf",
    join(out, "static/CloudLearn-Report.pdf"),
  );
  const headers = {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Content-Security-Policy":
      "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  };
  writeFileSync(
    join(out, "config.json"),
    JSON.stringify(
      {
        version: 3,
        routes: [
          { src: "/(.*)", headers, continue: true },
          { handle: "filesystem" },
          { src: "/(courses(?:/[a-z0-9-]+)*)/?$", dest: "/$1.html" },
          { src: "/(.*)", status: 404, dest: "/404.html" },
        ],
      },
      null,
      2,
    ),
  );
} else {
  for (const p of [
    "app/globals.css",
    "app/page.tsx",
    "app/icon.svg",
    "components/Sky.tsx",
    "components/SceneMotion.ts",
    "components/Guide.tsx",
    "components/Library.tsx",
    "components/academic.css",
    "components/sky.css",
    "components/study.css",
    "components/guide.css",
    "components/library.css",
    "lib/programs.ts",
    "lib/academic.json",
    "public/sky.png",
    "public/vapor.png",
    "public/clouds.png",
    "postcss.config.js",
    "tailwind.config.js",
    "tsconfig.json",
  ])
    put(p, readFileSync(join("client", p)));
  cpSync("client/public/materials", join(stage, "public/materials"), {
    recursive: true,
  });
  put(
    "app/layout.tsx",
    read("app/layout.tsx")
      .replace(/^import .*ClientProviders.*$/m, "")
      .replace(/<\/?ClientProviders>/g, ""),
  );
  const study = read("components/Study.tsx")
    .split("export function Account")[0]
    .replace(/^import .*next-auth.*$/m, "")
    .replace("const { data } = useSession();", "")
    .replace(
      /<aside>[\s\S]*?<\/aside>/,
      '<aside><a className="darkBtn" href="/courses">Find a subject</a></aside>',
    );
  if (study.includes("useSession"))
    throw Error("Unexpected account dependency");
  put("components/Study.tsx", study);
  put(
    page,
    read(page) +
      '\nexport function generateStaticParams(){const paths=new Set([""]);for(const item of data){paths.add(item.program);paths.add(item.program+"/"+item.sem);paths.add(item.id)}return [...paths].map(p=>({path:p?p.split("/"):[]}))}',
  );
  put(
    "next.config.ts",
    read("next.config.ts").replace(
      "experimental:",
      'output:"export",experimental:',
    ),
  );
  put("package.json", JSON.stringify({ private: true }));
}
