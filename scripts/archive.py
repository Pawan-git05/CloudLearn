"""Import GEHU archive metadata and verify a local paper for each subject."""

from pathlib import Path
import json, re, hashlib, urllib.request, urllib.parse, concurrent.futures
import pymupdf as pdf

root = Path(".qa")
cache = root / "papers"
cache.mkdir(exist_ok=True)
tree = json.loads((root / "tree.json").read_text())
base = "https://raw.githubusercontent.com/gehuhaldwani/pyqs/" + tree["sha"] + "/"
groups = {}
for row in tree["tree"]:
    path = row["path"]
    match = re.fullmatch(
        r"(btech/(?:CSE|Year 1)|bca|mca)/(common|sem (\d+))/(.+)/([^/]+\.pdf)",
        path,
        re.I,
    )
    if not match:
        continue
    program, _, sem, folder, name = match.groups()
    labels = [
        s for s in folder.split("/") if s.lower() not in ["mid", "end", "old", "others"]
    ]
    if not labels or not re.search(r"20\d\d", name):
        continue
    key = (program.split("/")[0], int(sem or 0), labels[0])
    row["year"] = int(re.search(r"20\d\d", name)[0])
    row["kind"] = (
        "Mid" if "mid" in path.lower() else "End" if "end" in path.lower() else "Exam"
    )
    groups.setdefault(key, []).append(row)


def fetch(row):
    path = cache / (row["sha"] + ".pdf")
    if not path.exists():
        req = urllib.request.Request(
            base + urllib.parse.quote(row["path"]),
            headers={"User-Agent": "CloudLearn-StudyLibrary/1.0"},
        )
        with urllib.request.urlopen(req, timeout=22) as r:
            data = r.read(row["size"] + 1)
        if not data.startswith(b"%PDF") or len(data) != row["size"]:
            raise ValueError("invalid PDF")
        if (
            hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()
            != row["sha"]
        ):
            raise ValueError("source mismatch")
        path.write_bytes(data)
    with pdf.open(path) as doc:
        if doc.needs_pass or doc.embfile_count() or not doc.page_count:
            raise ValueError("locked, empty or embedded")
        opening = doc.xref_get_key(doc.pdf_catalog(), "OpenAction")
        if opening[0] != "null" and not (
            opening[0] == "array" and re.fullmatch(r"\[\d+ 0 R/Fit\]", opening[1])
        ):
            raise ValueError("unexpected open action")
        for i in range(1, doc.xref_length()):
            if re.search(
                r"/(JavaScript|JS|Launch|RichMedia|SubmitForm)\b", doc.xref_object(i)
            ):
                raise ValueError("active PDF")
        for page in doc:
            page.get_pixmap(matrix=pdf.Matrix(0.08, 0.08))
        return doc.page_count


def subject(item):
    key, rows = item
    choices = sorted(rows, key=lambda r: (r["size"] > 700000, -r["year"], r["size"]))
    for row in choices[:4]:
        try:
            pages = fetch(row)
            return [key, row["sha"], pages]
        except Exception as e:
            print(row["path"], str(e)[:80], flush=True)
    return [key, None, 0]


if __name__ == "__main__":
    with concurrent.futures.ThreadPoolExecutor(5) as pool:
        result = list(pool.map(subject, groups.items()))
    (root / "checked.json").write_text(json.dumps(result))
    print("Groups", len(groups), "Verified", sum(bool(r[1]) for r in result))
