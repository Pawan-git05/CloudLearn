"""Build the static site inventory from the checked archive snapshot."""

from archive import groups, root, base, cache, pdf, json, Path, re, urllib, hashlib
from shutil import copyfile
from revision import notes
import textwrap

out = Path("client/public/materials")
out.mkdir(exist_ok=True)
copyfile(root / "archive-license.txt", out / "LICENSE.txt")
inputs = Path.home() / "Downloads"
syllabus = pdf.open(inputs / "B.Tech-CSE-7th-Sem-Syllabus-2023-27-Batch-1.pdf")
sections = {
    "human computer interaction": ("756", 1, 4),
    "business intelligence": ("726", 5, 10),
    "internet security": ("791", 11, 14),
    "advanced computer architecture": ("704", 15, 18),
    "multimodal ai": ("766", 19, 20),
    "nosql database": ("762", 21, 24),
}
for subject in sections:
    groups.setdefault(("btech", 7, subject), [])
selected = {
    tuple(k): sha for k, sha, p in json.loads((root / "checked.json").read_text())
}
books = [
    (
        "python",
        "python",
        "Think Python, 2e · Allen Downey · CC BY-NC 3.0",
        "https://greenteapress.com/thinkpython2/thinkpython2.pdf",
    ),
    (
        "data structures|^ds$",
        "ods",
        "Open Data Structures (Java) · Pat Morin · CC BY",
        "https://opendatastructures.org/ods-java.pdf",
    ),
    (
        "operating system|advance os",
        "locks",
        "The Little Book of Semaphores · Allen Downey · CC BY-NC-SA 4.0",
        "https://greenteapress.com/semaphores/LittleBookOfSemaphores.pdf",
    ),
]


def write_note(file, topic, body, example, question, answer):
    doc = pdf.open()
    page = doc.new_page()
    page.draw_rect((0, 0, 595, 145), fill=(0.04, 0.18, 0.55))
    page.insert_text(
        (44, 50), "CLOUDLEARN    /    REVISION NOTES", fontsize=11, color=(1, 1, 1)
    )
    page.insert_text((44, 106), topic, fontsize=23, color=(1, 1, 1))
    for i, (heading, content) in enumerate(
        zip(
            ["KEY IDEA", "WORKED EXAMPLE", "CHECK YOURSELF", "ANSWER"],
            [body, example, question, answer],
        )
    ):
        y = 190 + i * 155
        page.insert_text((44, y), heading, fontsize=11, color=(0.03, 0.27, 0.81))
        assert (
            page.insert_textbox(
                (44, y + 14, 550, y + 140), content, fontsize=14, lineheight=1.32
            )
            >= 0
        )
    page.insert_text(
        (44, 813),
        "Independent study aid   /   CloudLearn   /   Not an exam paper or university handout",
        fontsize=10,
    )
    doc.save(file, deflate=True)


def label(raw):
    words = (
        raw.replace("organizatioonal", "organisational")
        .replace("alogrithm", "algorithm")
        .replace("computationl", "computational")
        .replace("learrning", "learning")
        .replace("probablity", "probability")
        .replace("compilance", "compliance")
        .replace("combinatrics", "combinatorics")
        .title()
        .split()
    )
    return " ".join(
        {
            "Nosql": "NoSQL",
            "Iot": "IoT",
            "Cpp": "C++",
            "Dotnet": ".NET",
            "Of": "of",
            "And": "and",
            "In": "in",
            "For": "for",
        }.get(
            w,
            (
                w.upper()
                if w in "Ai Ml Llm Cs It Ds Daa Os Dbms Coa Cbnst Nlp Oop".split()
                else w
            ),
        )
        for w in words
    )


inventory = []
for key, rows in sorted(groups.items()):
    program, sem, raw = key
    slug = re.sub("[^a-z0-9]+", "-", raw).strip("-")
    folder = f"{program}/{sem}/{slug}"
    dest = out / folder
    dest.mkdir(exist_ok=True, parents=True)
    files = []

    def add(kind, title, path=None, source="", year=0):
        files.append(
            dict(
                kind=kind,
                title=title,
                url=(
                    "/materials/" + path.relative_to(out).as_posix() if path else source
                ),
                source=source,
                year=year,
                pages=len(pdf.open(path)) if path else 0,
            )
        )

    code = ""
    if sem == 7 and raw in sections:
        num, a, b = sections[raw]
        code = "TCS" + num
        part = pdf.open()
        part.insert_pdf(syllabus, from_page=a - 1, to_page=b - 1)
        local = dest / (code + ".pdf")
        part.save(local, garbage=4, deflate=True)
        add(
            "Syllabus",
            f"{code} · GEHU Dehradun · 2023–27 · pp. {a}–{b}"
            + (" · effective 2025–26" if num == "762" else ""),
            local,
        )
        if num == "756":
            local = dest / "unit-1.pdf"
            copyfile(inputs / "unit 1.pdf", local)
            add("Notes", "Unit 1 · Human Computer Interaction · Class notes", local)
    for pattern, topic, *content in notes:
        if re.search(pattern, raw):
            local = dest / (re.sub("[^a-z0-9]+", "-", topic.lower()) + ".pdf")
            write_note(local, topic, *content)
            add("Notes", topic + " · CloudLearn revision sheet", local)
    for pattern, name, title, link in books:
        if re.search(pattern, raw):
            local = out / (name + ".pdf")
            copyfile(root / local.name, local)
            add("Textbooks", title, local, link)
    for row in sorted(rows, key=lambda r: (-r["year"], r["path"])):
        local = None
        name = Path(row["path"]).name
        if row["sha"] == selected[key]:
            local = dest / (str(row["year"]) + "-" + row["kind"].lower() + ".pdf")
            copyfile(cache / (row["sha"] + ".pdf"), local)
            if raw == "business intelligence":
                assert local.read_bytes() == (inputs / name).read_bytes()
        kind = (
            "Unconfirmed session"
            if "mid" in row["path"].lower() and "end" in row["path"].lower()
            else row["kind"] + " semester"
        )
        add(
            "PYQs",
            kind + " · " + name,
            local,
            base + urllib.parse.quote(row["path"]),
            row["year"],
        )
    inventory.append(
        dict(
            id=folder,
            program=program,
            sem=sem,
            title=label(raw),
            code=code,
            files=files,
        )
    )
Path("client/lib/academic.json").write_text(
    json.dumps(inventory, ensure_ascii=False, indent=2) + "\n", encoding="utf8"
)
print(len(inventory), sum(len(s["files"]) for s in inventory))
