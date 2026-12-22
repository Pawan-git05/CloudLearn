import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
const out = ".qa/cloudlearn";
const guest = process.argv.includes("--guest");
const put = (p, data) => {
  const target = join(out, p);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, data);
};
const cp = (p) => put(p, readFileSync(join("client", p)));
const edit = (p, f) =>
  put(
    p,
    f(
      readFileSync(join("client", p), "utf8")
        .replaceAll("\r", "\n")
        .replaceAll("\n\n", "\n"),
    ),
  );
if (guest && existsSync(join(out, "app/api/auth")))
  throw Error("Use a clean guest staging directory");
for (const file of [
  "app/layout.tsx",
  "app/page.tsx",
  "app/icon.svg",
  "app/globals.css",
  "app/courses/page.tsx",
  "components/Sky.tsx",
  "components/SceneMotion.ts",
  "components/Study.tsx",
  "components/Guide.tsx",
  "components/sky.css",
  "components/guide.css",
  "components/library.css",
  "components/study.css",
  "components/theme-provider.tsx",
  "lib/coursesData.ts",
  "lib/workshops.ts",
  "lib/checks.ts",
  "types/next-auth.d.ts",
  "postcss.config.js",
  "tailwind.config.js",
  "tsconfig.json",
  "next.config.ts",
  "package.json",
  "package-lock.json",
  "prisma/schema.prisma",
  "public/sky.png",
  "public/vapor.png",
  "public/clouds.png",
  "public/iris.csv",
])
  cp(file);
put(
  "components/providers/client-provider.tsx",
  `'use client';
import {SessionProvider} from 'next-auth/react';
export function ClientProviders({children}:{children:React.ReactNode}){
return <SessionProvider ${guest ? "session={null} refetchOnWindowFocus={false}" : ""}>{children}</SessionProvider>
}`,
);
const page = "app/courses/[courseId]/page.tsx",
  api = "app/api/study/route.ts";
if (guest) {
  const clean = (s) =>
    s.replace(/^import .*from "(next-auth|@\/lib\/(db|auth))";/gm, "");
  edit(page, (s) =>
    clean(s).replace(
      /const userId =[\s\S]*?return \(/,
      "const passed=false; return (",
    ),
  );
  edit(api, (s) =>
    clean(s).replace(
      /const userId =[\s\S]*?return Response.json\(\{ correct: true, saved: !!userId \}\);/,
      "return Response.json({correct:true,saved:false});",
    ),
  );
  put(
    "app/api/health/route.ts",
    "export function GET(){return Response.json({status:'ok',mode:'guest'})}",
  );
} else {
  for (const file of [
    api,
    page,
    "app/api/health/route.ts",
    "app/api/auth/register/route.ts",
    "app/api/auth/[...nextauth]/route.ts",
    "app/(auth)/login/page.tsx",
    "app/(auth)/register/page.tsx",
    "app/dashboard/page.tsx",
    "lib/db.ts",
    "middleware.ts",
  ])
    cp(file);
  edit("lib/auth.ts", (s) =>
    s
      .replace(/\/\/ Faculty OTP login[\s\S]*?\n  \],/, "],")
      .replace(
        /    \.\.\.\(process.env.GOOGLE[\s\S]*?\/\/ Standard/,
        "// Standard",
      ),
  );
}
put(
  "vercel.json",
  JSON.stringify(
    {
      framework: "nextjs",
      installCommand: "npm ci",
      buildCommand: "npm run build",
      ...(guest
        ? {
            env: { NEXT_PUBLIC_GUEST_PREVIEW: "1" },
            build: { env: { NEXT_PUBLIC_GUEST_PREVIEW: "1" } },
          }
        : {}),
      headers: [
        {
          source: "/(.*)",
          headers: [
            { key: "X-Content-Type-Options", value: "nosniff" },
            {
              key: "Referrer-Policy",
              value: "strict-origin-when-cross-origin",
            },
            {
              key: "Content-Security-Policy",
              value:
                "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
            },
            {
              key: "Permissions-Policy",
              value: "camera=(), microphone=(), geolocation=()",
            },
          ],
        },
      ],
    },
    null,
    2,
  ),
);
put(
  ".vercelignore",
  ".env*\nnode_modules\n.next\n*.log\n.git\n*.tsbuildinfo\n",
);
