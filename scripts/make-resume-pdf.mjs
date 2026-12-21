// Generates public/resume.pdf — a plain text resume for Parth Patil.
// Run with: node scripts/make-resume-pdf.mjs
import fs from "node:fs";

const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN = 54;
const MAX_W = PAGE_W - MARGIN * 2;

const pages = [];
let current = [];
let y = 0;

function esc(s) {
  let out = "";
  for (const ch of String(s)) {
    if (ch === "—" || ch === "–") out += "-";
    else if (ch === "‘" || ch === "’") out += "'";
    else if (ch === "“" || ch === "”") out += '"';
    else if (ch === "\\") out += "\\\\";
    else if (ch === "(") out += "\\(";
    else if (ch === ")") out += "\\)";
    else {
      const code = ch.codePointAt(0);
      if (code >= 0x20 && code <= 0x7e) out += ch;
    }
  }
  return out;
}

function newPage() {
  current = [];
  pages.push(current);
  y = PAGE_H - MARGIN;
}

function wrap(text, size, bold = false) {
  const charW = size * (bold ? 0.56 : 0.5);
  const maxChars = Math.floor(MAX_W / charW);
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > maxChars) {
      if (line) lines.push(line);
      line = w;
    } else {
      line = (line + " " + w).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

function ensure(space) {
  if (y - space < MARGIN) newPage();
}

function text(t, { size = 10, bold = false, gapBefore = 0, gapAfter = 2, color = "0 0 0 rg", wrapText = false, lineGap = 2.5 } = {}) {
  const font = bold ? "F2" : "F1";
  const parts = wrapText ? wrap(t, size, bold) : [t];
  ensure(parts.length * (size + lineGap) + gapBefore + gapAfter);
  y -= gapBefore;
  for (const part of parts) {
    ensure(size + lineGap);
    current.push(`BT ${color} /${font} ${size} Tf ${MARGIN} ${y.toFixed(2)} Td (${esc(part)}) Tj ET`);
    y -= size + lineGap;
  }
  y -= gapAfter;
}

function section(title) {
  text(title.toUpperCase(), { size: 8.5, bold: true, gapBefore: 10, gapAfter: 5, color: "0.4 0.4 0.4 rg" });
  current.push(`0.78 0.78 0.78 RG 0.6 w ${MARGIN} ${(y + 2).toFixed(2)} m ${PAGE_W - MARGIN} ${(y + 2).toFixed(2)} l S`);
  y -= 4;
}

function bullet(t, gapAfter = 2) {
  const lines = wrap(t, 9.5, false);
  ensure(lines.length * 12 + gapAfter);
  current.push(`BT 0 0 0 rg /F1 9.5 Tf ${MARGIN + 10} ${y.toFixed(2)} Td (-) Tj ET`);
  for (const part of lines) {
    current.push(`BT 0 0 0 rg /F1 9.5 Tf ${MARGIN + 20} ${y.toFixed(2)} Td (${esc(part)}) Tj ET`);
    y -= 12;
  }
  y -= gapAfter;
}

// ---------------- Page content ----------------
newPage();

text("PARTH PATIL", { size: 22, bold: true, gapAfter: 4 });
text("Software Developer | Web & Mobile Applications", { size: 11, bold: true, gapAfter: 4, color: "0.25 0.25 0.25 rg" });
text("8482931081  |  parthp1928@gmail.com  |  Nagpur, India", {
  size: 8.5,
  color: "0.4 0.4 0.4 rg",
  gapAfter: 2,
});
text("github.com/Parth-191006  |  linkedin.com/in/parth-patil-988147321", {
  size: 8.5,
  color: "0.4 0.4 0.4 rg",
  gapAfter: 4,
});

section("Summary");
text(
  "Third-year undergraduate at Ramdeobaba University building full-stack web and mobile applications with React, Node.js, Firebase, Flutter and Python. Shipped a cross-platform productivity app with automated Android builds and a five-agent AI web app deployed on Railway. Top 5 among 1,500 teams at the VNIT AXIS AI Ideathon; 5+ hackathons; President of the IETE college committee.",
  { size: 9.5, wrapText: true, gapAfter: 2 }
);

section("Projects");
text("TaskFlow - Mobile Productivity App  |  React Native (Expo), GitHub Actions", { size: 10, bold: true, gapAfter: 3 });
bullet("Built a mobile-first to-do app with Today, Focus, Habits, Inbox and Insights tabs to manage tasks, routines and focus time in one place.");
bullet("Automated Android APK builds with GitHub Actions so each release is built without manual steps.", 5);

text("Event Planning Assistant - Multi-Agent AI Web App  |  Python, Streamlit, Gemini, Railway", { size: 10, bold: true, gapAfter: 3 });
bullet("Designed a five-agent sequential pipeline (Research, Design, Copy, Packaging, Judge) that turns an event brief into a finished plan, using the Tavily Search API and Google Gemini.");
bullet("Added an LLM-as-Judge agent to review output quality; deployed on Railway with a custom dark-themed UI and documented architecture diagrams.", 5);

text("Fix-It-Campus - Campus Issue Reporting  |  Python, Streamlit, Gemini", { size: 10, bold: true, gapAfter: 3 });
bullet("Built a tool where students photograph a campus maintenance problem and submit it as a ticket for the maintenance team.", 5);

text("Toxic Gas Sensor Helmet - Academic Project  |  ESP32, KiCad", { size: 10, bold: true, gapAfter: 3 });
bullet("Built a construction-worker safety helmet that detects toxic gases with MQ-2 and MQ-7 sensors and triggers buzzer, vibration and LED alerts, with a manual acknowledge button to clear alarms.");
bullet("Simulated the logic in Wokwi, then designed and fabricated a single-layer PCB in KiCad.", 5);

text("Recipe Pilot - Recipe Application  |  Flutter, Dart", { size: 10, bold: true, gapAfter: 3 });
bullet("Built an offline-first recipe app that turns any recipe into an organized shopping list.");

section("Technical Skills");
text("Languages: TypeScript, JavaScript, Python, Dart, HTML, CSS", { size: 9.5, wrapText: true, gapAfter: 3 });
text("Frontend & Mobile: React, React Native (Expo), Flutter, Streamlit", { size: 9.5, wrapText: true, gapAfter: 3 });
text("Backend & Database: Node.js, Express, PostgreSQL, Firebase", { size: 9.5, wrapText: true, gapAfter: 3 });
text("Auth & Security: JWT, Role-Based Access, Input Validation", { size: 9.5, wrapText: true, gapAfter: 3 });
text("Tools & Deployment: Git, GitHub, GitHub Actions, Railway, Vercel, Google Gemini API", { size: 9.5, wrapText: true, gapAfter: 3 });

newPage();

section("Leadership & Activities");
bullet("President, IETE College Committee: Lead the committee and its members in organising technical activities.");
bullet("Hackathons: Participated in 5+ hackathons, including the GeeksforGeeks x Google Cloud Digital Campus Hack Sprint (12-hour).");

section("Achievements");
bullet("Top 5 among 1,500 teams - VNIT AXIS AI Ideathon 2026.");

section("Education");
text("Ramdeobaba University - Third Year", { size: 9.5, bold: true, gapAfter: 3 });
text("Bachelor's degree (undergraduate)", { size: 9.5, gapAfter: 3 });

section("Languages");
text("English, Hindi, Marathi; learning German and Japanese.", { size: 9.5, wrapText: true, gapAfter: 3 });

section("Links");
text("GitHub: github.com/Parth-191006", { size: 9.5, gapAfter: 3 });
text("LinkedIn: linkedin.com/in/parth-patil-988147321", { size: 9.5, gapAfter: 3 });
text("Email: parthp1928@gmail.com  |  Phone: 8482931081", { size: 9.5, gapAfter: 3 });

// ---------------- Write PDF ----------------
const objects = [];
function addObj(body) {
  objects.push(body);
  return objects.length;
}

const f1 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
const f2 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

const pageIds = [];
const contentIds = [];
for (const page of pages) {
  const stream = page.join("\n");
  const content = addObj(`<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`);
  contentIds.push(content);
}
for (let i = 0; i < pages.length; i++) {
  const id = addObj(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> >> /Contents ${contentIds[i]} 0 R >>`
  );
  pageIds.push(id);
}
const pagesObj = addObj(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`);
const catalog = addObj(`<< /Type /Catalog /Pages ${pagesObj} 0 R >>`);

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (let i = 0; i < objects.length; i++) {
  offsets[i + 1] = Buffer.byteLength(pdf, "latin1");
  pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
}
const xrefOffset = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += "0000000000 65535 f \n";
for (let i = 1; i <= objects.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("public/resume.pdf", Buffer.from(pdf, "latin1"));
console.log(`Wrote public/resume.pdf (${pages.length} pages, ${Buffer.byteLength(pdf, "latin1")} bytes)`);
