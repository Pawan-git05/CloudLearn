export const courses = [
  {
    id: "btech",
    title: "B.Tech CSE",
    count: 8,
    summary:
      "Computer Science and Engineering, including common first-year subjects.",
  },
  {
    id: "bca",
    title: "BCA",
    count: 6,
    summary: "Bachelor of Computer Applications",
  },
  {
    id: "mca",
    title: "MCA",
    count: 4,
    summary: "Master of Computer Applications",
  },
];
export function term(n: number) {
  return n === 0 ? "Common first year" : "Semester " + n;
}
