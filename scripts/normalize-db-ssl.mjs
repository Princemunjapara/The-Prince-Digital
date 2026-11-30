import fs from "node:fs";

function normalizeLine(line) {
  const match = line.match(/^(DATABASE_URL|DIRECT_URL)=(.*)$/);
  if (!match) return line;

  const key = match[1];
  let value = match[2].trim();
  const quoted =
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"));
  if (quoted) value = value.slice(1, -1);

  try {
    const url = new URL(value);
    const mode = url.searchParams.get("sslmode");
    if (mode === "require" || mode === "prefer" || mode === "verify-ca" || !mode) {
      url.searchParams.set("sslmode", "verify-full");
    }
    return `${key}="${url.toString()}"`;
  } catch {
    return line;
  }
}

for (const file of [".env", ".env.phase3-db"]) {
  if (!fs.existsSync(file)) continue;
  const next = fs
    .readFileSync(file, "utf8")
    .split(/\r?\n/)
    .map(normalizeLine)
    .join("\n");
  fs.writeFileSync(file, next);
  console.log(`UPDATED_SSL=${file}`);
}
