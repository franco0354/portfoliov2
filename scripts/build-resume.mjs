import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = path.resolve(import.meta.dirname, "..");
const inputHtml = path.join(rootDir, "resume", "FrancoGregorioResume.html");
const outputPdf = path.join(rootDir, "public", "FrancoGregorioResume.pdf");

const browserCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];

const browserPath = browserCandidates.find((candidate) =>
  fs.existsSync(candidate)
);

if (!browserPath) {
  console.error(
    "Could not locate Chrome or Edge executable to render the resume PDF."
  );
  process.exit(1);
}

if (!fs.existsSync(inputHtml)) {
  console.error(`Resume HTML source not found at: ${inputHtml}`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(outputPdf), { recursive: true });

const fileUrl = pathToFileURL(inputHtml).href;
execFileSync(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${outputPdf}`,
    fileUrl,
  ],
  { stdio: "inherit" }
);

const stats = fs.statSync(outputPdf);
console.log(
  `Generated ${outputPdf} (${stats.size.toLocaleString()} bytes) using ${path.basename(browserPath)}`
);
