# CloudLearn semester library

Browse B.Tech CSE, BCA and MCA by semester and subject. Start with the [project report](Docs/LIBRARY-REPORT.md), [PDF report](Docs/CloudLearn-Report.pdf) or [source review and plan](Docs/ACADEMIC-PLAN.md). [Academic inventory](client/lib/academic.json) contains the entries used by the application.

## Public edition

Run in a clean checkout with Node 24 and npm. The checked-in materials are sufficient. No database, external login or PDF reimport is required.

```sh
npm ci --prefix client
npm run smoke
node scripts/stage-vercel.mjs
cd client/.release
node ../node_modules/next/dist/bin/next build
cd ../..
node scripts/smoke.mjs --export
node scripts/stage-vercel.mjs --package
```

Review the contents of .qa/academic-release/.vercel/output and the release checklist before publishing. Link the .qa/academic-release directory to the intended Vercel project and deploy only the prebuilt static output. Use a clean build directory per release. Never upload the workspace, credentials, original Drive folders or local QA files. The larger client and server trees contain legacy workflows and should stay out of production pending the report's security checks.

## Import provenance

The Python import scripts are for maintainers with PyMuPDF and the original course files. Save the [pinned archive tree](https://api.github.com/repos/gehuhaldwani/pyqs/git/trees/bf9e73287fc8ab5b90c13e8f6820aaee19c6b4b6?recursive=1) as .qa/tree.json and its LICENSE as .qa/archive-license.txt. Save the three unaltered textbook PDFs from the report as .qa/ods.pdf, .qa/python.pdf and .qa/locks.pdf respectively. The supplied seventh-semester syllabus, unit 1.pdf and tcs713_endsem_2017.pdf must be in Downloads. Run python scripts/archive.py followed by python scripts/library.py in a clean working copy. Require 187 verified results before generating. Review the manifest diff, active PDF actions, pages, attribution and publication permissions before committing updates. The pinned manifest preserves external paths even if the upstream default branch changes.
