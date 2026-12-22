import { workshops } from "./workshops";
export const courses = [
  ...workshops,
  ...[
    {
      id: "javascript",
      title: "JavaScript",
      summary: "Build a flower finder with array filters and sets.",
      lessons: [
        {
          title: "Read a measurement",
          body: "Each row describes one flower. Open the browser console on this page and load the CSV. The first line contains column names, so slice it off before splitting the remaining lines into fields.",
          code: String.raw`const csv = await (await fetch('/iris.csv')).text()
const rows = csv.trim().split(/\r?\n/).slice(1)
  .map(line => line.split(','))
console.log(rows[0][2])`,
          question: "What is the first flower’s petal length in cm?",
          hint: "Array indexes start at zero. Petal length is the third column.",
        },
        {
          title: "Filter the collection",
          body: "Keep the rows from the previous step. Convert the petal length to a number before comparing it. Filter creates a new array without changing the source.",
          code: "const long = rows.filter(row => Number(row[2]) > 5)\nconsole.log(long.length)",
          question: "How many petals are longer than 5 cm?",
          hint: "Exclude measurements equal to 5.0.",
        },
        {
          title: "Count distinct labels",
          body: "Map each record to its species name. A Set keeps each distinct name once, even when it occurs in many rows.",
          code: "const labels = new Set(rows.map(row => row[4]))\nconsole.log(labels.size)",
          question: "How many distinct species are in the file?",
          hint: "Use the entire collection, not just the filtered rows.",
        },
      ],
    },
    {
      id: "sql",
      title: "SQL",
      summary: "Write a species report with filters, groups and aggregates.",
      lessons: [
        {
          title: "Import the observations",
          body: "Download the CSV below. In the SQLite command line, open a new database in the download folder and import it. The header becomes the column names. COUNT(*) counts every observation.",
          code: ".mode csv\n.import iris.csv iris\nSELECT COUNT(*) FROM iris;",
          question: "How many observations were imported?",
          hint: "The header is not an observation.",
        },
        {
          title: "Group by species",
          body: "GROUP BY collects rows with matching labels. Each output row holds one label and the number of observations for it.",
          code: "SELECT species, COUNT(*) AS samples\nFROM iris GROUP BY species;",
          question: "How many samples belong to Iris-setosa?",
          hint: "Read the count beside Iris-setosa.",
        },
        {
          title: "Find the longest sepal",
          body: "CSV fields can arrive as text. Cast the length to REAL so MAX compares measurements numerically.",
          code: "SELECT MAX(CAST(sepal_length AS REAL))\nFROM iris;",
          question: "What is the maximum sepal length in cm?",
          hint: "Use the first column, not the petal length.",
        },
      ],
    },
    {
      id: "python",
      title: "Python",
      summary:
        "Turn raw measurements into a summary using the standard library.",
      lessons: [
        {
          title: "Load a CSV",
          body: "Download iris.csv and open Python 3 in the same folder. DictReader uses the header as dictionary keys. Materialize the iterator before closing the file.",
          code: 'import csv\nwith open("iris.csv", newline="") as file:\n    flowers = list(csv.DictReader(file))\nprint(len(flowers[0]))',
          question: "How many fields describe one flower?",
          hint: "Include the species label alongside the four measurements.",
        },
        {
          title: "Collect measurements",
          body: "Continue in the same session. A list comprehension converts text into floating-point values. The smallest and largest values define the observed interval.",
          code: 'lengths = [float(f["petal_length"]) for f in flowers]\nprint(min(lengths), max(lengths))',
          question: "What is the shortest petal length in cm?",
          hint: "Read the first printed value.",
        },
        {
          title: "Summarize the sample",
          body: "The mean adds the measurements and divides by their count. Round only after computing the mean to preserve precision.",
          code: "from statistics import mean\nprint(round(mean(lengths), 2))",
          question: "What is the mean petal length rounded to two decimals?",
          hint: "Use all 150 petal lengths.",
        },
      ],
    },
  ].map((c) => ({ ...c, category: "Data" })),
];
export const lessonKeys = courses.flatMap((c) =>
  c.lessons.map((_, i) => c.id + i),
);
