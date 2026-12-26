# CloudLearn academic library | Implementation brief

## Decision record

The original GitHub main snapshot af7662f has 16 subjects, topic-level videos, notes and question papers in client/lib/coursesData.ts. It explicitly drops degree categorisation. Many download destinations are #. The server seed mentions BTech and BCA. Neither main nor its earlier commit supplies a complete semester timetable. The later workshop branch e24c1f0 is not the curriculum.

The supplied B.Tech CSE seventh-semester syllabus identifies Graphic Era Hill University, Dehradun and batch 2023–27. Its six subject sections start on pages 1, 5, 11, 15, 19 and 21. The final NoSQL section specifies 2025–26 onwards. The HCI Unit 1 file contains 41 pages. The 2017 Business Intelligence paper is byte-identical to the archive copy, Git blob 23bcffe445c82b2a52cc74f13d21e34051899e8b. Its TCS/TIT-713 is not the current TCS726. Do not equate courses by code alone.

The connected Drive showed BTech, BTech(CS)2021-22, B.Tech. (First Semester), 7th SEM NOTES and a nested HUMAN COMPUTER INTERACTION folder. Search surfaced other class notes too. A partial folder listing is not proof that a folder is empty. Do not publish personal Drive URLs or unrelated files.

## Build contract

1. Start with a programme chooser, not a three-workshop catalog. B.Tech CSE has semesters 1–8 plus the archive's common first-year group. BCA has semesters 1–6. MCA has semesters 1–4. Use the GEHU student archive for coverage, not as a universal current syllabus.
2. Derive subject folders from the archive hierarchy. Preserve the original path, semester, historical labels, exam session and source for each file. Keep subjects from the local syllabus even where no paper exists. Label the campus and batch limitations.
3. Provide subject-specific views for syllabi, notes, previous-year papers and other resources. Include search and exam filters, direct PDF access, source links and a route back to the exact semester. Keep working account features isolated from public browsing.
4. Download and inspect source files, check identity, reject broken or active documents, and record a manifest. Use only identifiable study material. Show missing categories honestly. Keep external material clearly distinct from hosted files.
5. Preserve the working student sign-in and progress data locally. Do not migrate workshop completion into false academic progress. No destructive database changes.
6. Run data integrity, build, route and interaction checks. Publish an allowlisted student artifact without secrets. Report actual coverage, deployment evidence, omissions, risks and recovery steps in the companion report.

## Sources and limits

- Original repository https://github.com/Pawan-git05/CloudLearn/tree/af7662f
- Archive https://github.com/gehuhaldwani/pyqs/tree/bf9e73287fc8ab5b90c13e8f6820aaee19c6b4b6
- Archive interface https://haldwani.gehu.in/pyqs/
- Local syllabus, Unit 1 notes and 2017 exam inspected in Downloads. Public access to other batches and programme syllabi is not established. Never silently relabel papers from other universities.
