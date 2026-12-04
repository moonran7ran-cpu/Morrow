import { cp, copyFile, mkdir } from "node:fs/promises";
await mkdir("dist/static", { recursive: true });
await cp("static", "dist/static", { recursive: true });
await copyFile("mock-api.js", "dist/mock-api.js");

await copyFile("ia-v1.js", "dist/ia-v1.js");
await copyFile("ia-v1.css", "dist/ia-v1.css");
