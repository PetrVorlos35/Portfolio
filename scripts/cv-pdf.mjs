// Prints /cv into public/cv/*.pdf. Run it after every change of the CV, with the site running:
//   node scripts/cv-pdf.mjs http://localhost:3001
import { execFileSync } from "node:child_process";

const base = process.argv[2] ?? "http://localhost:3000";
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

for (const lang of ["cs", "en"]) {
  for (const focus of ["both", "design", "code"]) {
    const out = `public/cv/petr-vorlicek-${lang}-${focus}.pdf`;
    execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=6000", `--print-to-pdf=${out}`, `${base}/cv?for=${focus}&lang=${lang}`], { stdio: "ignore" });
    console.log(out);
  }
}
