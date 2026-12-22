# CloudLearn

CloudLearn offers 15 courses and 45 exercises. The interactive stack opens Cloud foundations, Build on AWS and DevOps & CI/CD. The course library also covers core CS, engineering and data. The JavaScript, SQL and Python lessons share a real Iris dataset. The cloud exercises are worked scenarios and require no live cloud infrastructure. Registration is optional. Signed-in students can resume from My learning.

## Run the student site

Use Node 24, npm and a new PostgreSQL database. From the repository root run

```sh
npm run setup
```

Set DATABASE_URL, NEXTAUTH_URL and NEXTAUTH_SECRET in client/.env using client/.env.example as a guide. Check for older overrides in client/.env.local. Use a fresh random secret per environment. Rotate any credentials previously tracked in Git before deployment.

For a new empty database only, initialize the tables with

```sh
cd client
npx prisma db push
cd ..
```

For an existing deployment review schema differences first. The new progress table is in Docs/study.sql. Do not run the legacy demo seed.

Start development with `npm run dev:client`. Open http://localhost:3000. The separate Express service is unnecessary for the three workshops.

## Hosting

Use a Node web service with the repository root as working directory. Keep dev dependencies available during build. Build with `npm run setup && npm run build` and start with `npm start`. Supply the same three variables through the host, using the public HTTPS origin for NEXTAUTH_URL. Provision PostgreSQL and apply the schema before the first request. Keep client/public in the deployed filesystem. The site uses server routes and cannot be exported as static HTML.

Check /api/health, then run `npm run smoke -- https://your-host.example` to check the public exercises. Register a test student, complete a lesson, sign out and back in, and verify the saved count at /dashboard.

## Vercel release

From the repository root, run `node scripts/stage-vercel.mjs --guest` for the public catalog without accounts. Run `node scripts/stage-vercel.mjs` for a student build after configuring PostgreSQL and NextAuth. Use a fresh staging directory if switching from student to guest. The script copies only the student site into .qa/cloudlearn. Keep the root monorepo and legacy API server out of the deployment. Link the staged directory to the cloudlearn Vercel project, then deploy from that directory. Verify with `node scripts/smoke.mjs https://your-domain.example --guest` for a guest release. Omit --guest for an account-enabled release.

## Scope

The existing staff interface is at /staff. It depends on the separate server, NEXT_PUBLIC_API_URL, CLIENT_URL, matching database and session configuration, and email delivery for faculty OTP. The older dashboard tools, Google OAuth, payments, AI and code execution are outside the workshop flow. Review and configure these separately before enabling them. Earlier design documents describe the broader project.

## Dataset

[UCI Iris](https://doi.org/10.24432/C56C76), R. Fisher, UCI Machine Learning Repository, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The file client/public/iris.csv uses bezdekIris.data from the [UCI archive](https://archive.ics.uci.edu/static/public/53/iris.zip), with column headers added. All four measurements are in centimetres. No student data is seeded.

