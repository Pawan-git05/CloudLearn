"use client";
import { useState } from "react";
import { FolderOpen, FileText, ArrowUpRight, Search } from "lucide-react";
import { courses, term } from "@/lib/programs";
type Entry = {
  id: string;
  title: string;
  sem: number;
  program: string;
  code: string;
  codes: string;
  papers: number;
  kinds: string[];
};
type Resource = {
  kind: string;
  title: string;
  year: number;
  pages: number;
  url: string;
  source: string;
};
const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
export function Directory({ entries }: { entries: Entry[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const results = entries.filter(
    (e) =>
      clean([e.title, e.code, e.program, e.codes].join(" ")).includes(
        clean(query),
      ) &&
      (category === "All" ||
        (category === "PYQs" ? e.papers > 0 : e.kinds.includes(category))),
  );
  return (
    <>
      <label className="lookup">
        <Search />
        <input
          type="search"
          aria-label="Search subjects"
          placeholder="Subject name or code"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="choices">
        {["All", "Syllabus", "Notes", "PYQs", "Textbooks"].map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <p role="status">
        {results.length} subject folders{" "}
        {results.length === 0 && (
          <button
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            {" "}
            · Clear filters
          </button>
        )}
      </p>
      <div className="folders">
        {results.map((e) => (
          <a key={e.id} href={"/courses/" + e.id}>
            <small>
              <FolderOpen />
              {courses.find((p) => p.id === e.program)?.title} · {term(e.sem)}
            </small>
            <h3>{e.title}</h3>
            <span>
              {[
                e.code,
                ...e.kinds,
                e.papers ? e.papers + " PYQ" + (e.papers === 1 ? "" : "s") : "",
              ]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
export function Resources({ files }: { files: Resource[] }) {
  const [year, setYear] = useState(0);
  const [kind, setKind] = useState("All");
  const years = [...new Set(files.map((f) => f.year).filter(Boolean))];
  const groups = ["Syllabus", "Notes", "Textbooks", "PYQs"];
  return (
    <>
      <div className="choices">
        {["All", ...groups].map((k) => (
          <button
            key={k}
            aria-pressed={kind === k}
            onClick={() => {
              setKind(k);
              setYear(0);
            }}
          >
            {k}
            {k === "All"
              ? ""
              : " · " + files.filter((f) => f.kind === k).length}
          </button>
        ))}
      </div>
      {groups
        .filter((g) => kind === "All" || g === kind)
        .map((g) => {
          const items = files.filter((f) => f.kind === g);
          if (!items.length && kind === "All" && g !== "PYQs") return null;
          return (
            <section key={g}>
              <div className="group">
                <h2>{g === "PYQs" ? "Previous years’ papers" : g}</h2>
                {g === "PYQs" && years.length > 1 && (
                  <select
                    aria-label="Exam year"
                    value={year}
                    onChange={(e) => setYear(+e.target.value)}
                  >
                    <option value={0}>All years</option>
                    {years.map((y) => (
                      <option key={y}>{y}</option>
                    ))}
                  </select>
                )}
              </div>
              {!items.length && <p>No verified files in this category yet.</p>}
              {items
                .filter((f) => !f.year || !year || f.year === year)
                .map((f) => (
                  <div className="resource" key={f.url}>
                    <FileText />
                    <div>
                      <small>
                        {f.year || f.kind} ·{" "}
                        {f.pages
                          ? "Hosted PDF · " + f.pages + " pages"
                          : "External archive"}
                      </small>
                      <strong>{f.title}</strong>
                    </div>
                    <aside>
                      {f.pages > 0 && (
                        <a download href={f.url}>
                          Download
                        </a>
                      )}
                      {f.pages > 0 && f.source && (
                        <a href={f.source} target="_blank" rel="noreferrer">
                          Source
                        </a>
                      )}
                      <a href={f.url} target="_blank" rel="noreferrer">
                        {f.pages ? "Open PDF" : "Open source"}
                        <ArrowUpRight size={16} />
                      </a>
                    </aside>
                  </div>
                ))}
            </section>
          );
        })}
    </>
  );
}
