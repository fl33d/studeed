import { mkdir, copyFile, rm } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const out = new URL("../dist/", import.meta.url);
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const name of ["index.html", "main.js", "favicon.svg"]) {
  await copyFile(new URL(name, root), new URL(name, out));
}
console.log("Prepared dist/ with Studeed's static application assets.");
