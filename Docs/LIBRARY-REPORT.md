# CloudLearn | Semester library release report

## What changed

The old subject list mixed degrees, and several download links pointed to #. The subsequent workshop version put AWS exercises ahead of the actual class folders. The rebuilt student path is **programme → semester → subject → resource**. The three animated layers open B.Tech CSE, BCA and MCA. Search covers subject names and paper codes. Each subject has category counts, a year filter when multiple years exist, local downloads and clearly marked external papers.

Start with [the reconstruction plan](ACADEMIC-PLAN.md). For example, choose B.Tech CSE, Semester 7, Human Computer Interaction. Compare the TCS756 syllabus with the 41-page Unit 1 notes, then filter ten historical papers by year. The class notes and independently written revision sheet are separate files.

## Coverage

| Programme  | Term              | Subject folders | Paper entries | Folders with notes |
| ---------- | ----------------- | --------------: | ------------: | -----------------: |
| B.Tech CSE | Common first year |               7 |           184 |                  0 |
| B.Tech CSE | 1                 |               6 |            77 |                  0 |
| B.Tech CSE | 2                 |               6 |            75 |                  2 |
| B.Tech CSE | 3                 |              14 |           138 |                  6 |
| B.Tech CSE | 4                 |              12 |           112 |                  4 |
| B.Tech CSE | 5                 |              18 |           112 |                  9 |
| B.Tech CSE | 6                 |              12 |           110 |                  3 |
| B.Tech CSE | 7                 |              12 |            63 |                  8 |
| B.Tech CSE | 8                 |               7 |            43 |                  0 |
| BCA        | 1                 |               9 |            61 |                  1 |
| BCA        | 2                 |               9 |            55 |                  5 |
| BCA        | 3                 |              10 |            49 |                  4 |
| BCA        | 4                 |               9 |            57 |                  2 |
| BCA        | 5                 |              14 |            80 |                  6 |
| BCA        | 6                 |               7 |            34 |                  1 |
| MCA        | 1                 |              11 |            75 |                  6 |
| MCA        | 2                 |              10 |            51 |                  8 |
| MCA        | 3                 |              10 |            47 |                  3 |
| MCA        | 4                 |               7 |            27 |                  4 |
| **Total**  |                   |         **190** |     **1,450** |             **72** |

These are folders from different years, including electives and old subjects. They are not a prescribed course load. Common first-year files stay separate because the archive does not assign them to a specific term.

## What is actually hosted

- **187 past papers** drawn from the [GEHU student archive](https://github.com/gehuhaldwani/pyqs), one per archive folder. The supplied 2017 Business Intelligence paper matches its archive copy byte for byte. The other 1,263 entries open pinned source URLs. Across 1,450 paths the archive records 1,448 different Git blobs. Years present are 2014, 2016–2019 and 2021–2026. Four ambiguous sessions keep their filenames and show an unconfirmed label. A file without reliable subject/year metadata was excluded.
- **Six syllabus extracts** from the supplied GEHU Dehradun B.Tech CSE semester 7 PDF, batch 2023–27. TCS756 covers pages 1–4, TCS726 pages 5–10, TCS791 pages 11–14, TCS704 pages 15–18, TCS766 pages 19–20 and TCS762 pages 21–24. NoSQL specifies 2025–26 onwards. Internet Security, Multimodal AI and NoSQL Database have no matched paper. Older Business Intelligence papers use a different code.
- **One 41-page HCI handout** and **73 copies of 15 original revision sheets** across relevant subjects. These sheets contain worked examples and solved checks. They are supplemental, not faculty notes or past-paper answers.
- **Three full textbooks** shared across 12 folders. Pat Morin’s [Open Data Structures in Java](https://opendatastructures.org/ods-java.pdf) uses CC BY. Allen Downey’s [Think Python, 2e](https://greenteapress.com/thinkpython2/thinkpython2.pdf) uses CC BY-NC 3.0 and [The Little Book of Semaphores](https://greenteapress.com/semaphores/LittleBookOfSemaphores.pdf) uses CC BY-NC-SA 4.0. Retain credits and restrict the latter two to noncommercial use.
- **270 hosted PDF files** in total. The [inventory](../client/lib/academic.json) records original source URLs, local paths, page counts, years and categories. The [archive license](../client/public/materials/LICENSE.txt) is included. Public availability does not establish ownership of every underlying paper. Confirm university and handout redistribution rights with the rights holders and remove disputed material promptly.

## Evidence and open risks

- The original Git history, supplied local documents and available Drive folder listings were inspected. Drive visibility was partial. Private Drive links, unknown files, personal folders and the security reference were excluded. This is an independent study library. Confirm the current semester and elective choices with the department. There is no verified current syllabus for 184 folders. 118 folders have no notes.
- Archive matches used path, Git blob identity and size. The 270 PDFs opened and rendered at low resolution, totalling 1,513 pages. Embedded files and common active actions were checked. This is not antivirus certification, manual review of every scan or independent verification of the 1,263 external downloads. GitHub rate limits or archive removal can interrupt those links.
- Next production build and static export passed. The export check matched 214 student pages and compared all hosted PDFs to the source files. Chrome exercised stack navigation, search, year selection and narrow layouts. Account registration, password reset, staff functions, screen readers, load testing and every browser/device combination remain unverified.
- Production dependency audit of the full client reported 5 critical, 9 high and 3 moderate findings. **Do not deploy the server application** until dependencies are updated and retested, prior credentials reviewed and rotated where necessary, and database access, backups, rate limits and account authorization independently checked. Review the GitHub integration to prevent a later push from replacing the static release with the server application.
- The static release deliberately omits server functions, database connectivity, sign-in, account storage and staff dashboards. Existing progress tables were left alone. No workshop completion was reclassified as academic progress. Static export reduces exposure but does not resolve underlying build dependency advisories. Owner checks include hosting access, MFA, deployment protection, rights clearance, security monitoring and a tested recovery process.
- Static deployment sets framing restrictions, MIME sniffing protection, referrer policy and device permissions. No secrets or personal environment files belong in the export. No payment, AI, webhook or upload features are included. No invasive testing was performed.

## Maintenance and recovery

Run the [build checks](../README.md) after changes. Reconcile new syllabi by campus, academic year, code and subject before attaching any exam. Prefer verified replacements for external links. Re-run the PDF and route checks for every import. To withdraw a file, remove its manifest entry and public copy, rebuild from a clean directory and redeploy. Review previously published copies and Git history separately. Roll back in Vercel to a known-good deployment if the public routes fail, noting the predecessor had the obsolete workshop content.
