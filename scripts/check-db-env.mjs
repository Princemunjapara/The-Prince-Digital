import fs from "node:fs";

const raw = fs.readFileSync(".env", "utf8");
const match = raw.match(/^DATABASE_URL=(.*)$/m);
if (!match) {
  console.log("DB_SET=0");
  process.exit(0);
}

let value = match[1].trim();
if (
  (value.startsWith('"') && value.endsWith('"')) ||
  (value.startsWith("'") && value.endsWith("'"))
) {
  value = value.slice(1, -1);
}

console.log("DB_SET=1");
try {
  const url = new URL(value);
  console.log(`DB_HOST=${url.hostname}`);
  console.log(`DB_PROTO=${url.protocol}`);
  const placeholder =
    value.includes("USER:PASSWORD") ||
    value.includes("XXXX") ||
    url.hostname === "HOST" ||
    url.hostname === "localhost" && url.password === "PASSWORD";
  console.log(`DB_PLACEHOLDER=${placeholder}`);
} catch {
  console.log("DB_PARSE_ERR=1");
}
