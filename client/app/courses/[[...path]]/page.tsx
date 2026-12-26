import { notFound } from "next/navigation";
import { Frame, Catalog } from "@/components/Study";
import data from "@/lib/academic.json";
import { courses, term } from "@/lib/programs";
import { Directory, Resources } from "@/components/Library";
import "@/components/academic.css";

export default async function Library({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  const { path = [] } = await params;
  const [id, semester, slug] = path;
  const program = courses.find((p) => p.id === id);
  const rows = data.filter(
    (s) =>
      (!id || s.program === id) && (!semester || String(s.sem) === semester),
  );
  const subject = slug ? rows.find((s) => s.id === path.join("/")) : undefined;
  if (!rows.length || path.length > 3 || (slug && !subject)) notFound();
  const terms = [
    ...new Set(data.filter((s) => s.program === id).map((s) => s.sem)),
  ];
  return (
    <Frame>
      <main className="academic">
        <div className="trail">
          <a href="/courses">Library</a>
          {program && (
            <>
              {" "}
              / <a href={"/courses/" + id}>{program.title}</a>
            </>
          )}
          {semester && (
            <>
              {" "}
              /{" "}
              <a href={"/courses/" + id + "/" + semester}>{term(+semester)}</a>
            </>
          )}
        </div>
        <h1>{subject?.title || program?.title || "Semester library"}</h1>
        {subject ? (
          <>
            <p>
              {subject.code && (
                <strong>{subject.code} · 2023–27 syllabus. </strong>
              )}
              Historical papers may use different subject codes or cover a
              different syllabus.
            </p>
            <Resources files={subject.files} />
          </>
        ) : (
          <>
            {!program && <Catalog />}
            {program && (
              <div className="choices">
                <a aria-current={!semester} href={"/courses/" + id}>
                  All semesters
                </a>
                {terms.map((n) => (
                  <a
                    key={n}
                    aria-current={semester === String(n)}
                    href={"/courses/" + id + "/" + n}
                  >
                    {term(n)}
                  </a>
                ))}
              </div>
            )}
            <Directory
              entries={rows.map(({ files, ...rest }) => ({
                ...rest,
                papers: files.filter((f) => f.year).length,
                kinds: [
                  ...new Set(files.filter((f) => !f.year).map((f) => f.kind)),
                ],
                codes: [
                  ...new Set(
                    files
                      .filter((f) => f.year)
                      .map((f) => f.title.split(" · ")[1].split("_")[0]),
                  ),
                ].join(" "),
              }))}
            />
          </>
        )}
        <footer>
          Independent student library · Historical folders from the{" "}
          <a href="https://haldwani.gehu.in/pyqs/">
            GEHU Haldwani student archive
          </a>{" "}
          · <a href="/materials/LICENSE.txt">Archive license</a>. Check your
          campus and batch before using a paper. Revision sheets are independent
          study aids.
        </footer>
      </main>
    </Frame>
  );
}
