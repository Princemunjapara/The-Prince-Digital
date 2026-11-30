import fs from "node:fs";

function parseEnv(text) {
  /** @type {Record<string, string>} */
  const out = {};
  for (const line of text.split(/\r?\n/)) {
    if (!line || line.trim().startsWith("#")) continue;
    const i = line.indexOf("=");
    if (i < 0) continue;
    const key = line.slice(0, i).trim();
    let value = line.slice(i + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    out[key] = value;
  }
  return out;
}

const phase = parseEnv(fs.readFileSync(".env.phase3-db", "utf8"));
const dbUrl = phase.DATABASE_URL;
if (!dbUrl) {
  console.error("Missing DATABASE_URL in .env.phase3-db");
  process.exit(1);
}

let envText = fs.existsSync(".env") ? fs.readFileSync(".env", "utf8") : "";
const replacements = {
  DATABASE_URL: dbUrl,
  DIRECT_URL: dbUrl,
};

for (const [key, value] of Object.entries(replacements)) {
  const line = `${key}="${value}"`;
  const re = new RegExp(`^${key}=.*$`, "m");
  if (re.test(envText)) {
    envText = envText.replace(re, line);
  } else {
    envText = `${envText.trimEnd()}\n\n# Phase 3 database\n${line}\n`;
  }
}

fs.writeFileSync(".env", envText);
console.log("MERGED_DB_ENV=1");
console.log(`CLAIM_URL_SET=${Boolean(phase.CLAIM_URL)}`);
