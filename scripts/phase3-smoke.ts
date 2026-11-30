import "dotenv/config";

const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

type Json = {
  ok?: boolean;
  data?: unknown;
  error?: { code?: string; message?: string };
  meta?: Record<string, unknown>;
};

async function getJson(path: string) {
  const response = await fetch(`${base}${path}`);
  const json = (await response.json()) as Json;
  return { status: response.status, json };
}

async function postJson(path: string, body: unknown) {
  const response = await fetch(`${base}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: base,
    },
    body: JSON.stringify(body),
  });
  const json = (await response.json()) as Json;
  return { status: response.status, json };
}

function assert(condition: unknown, message: string) {
  if (!condition) throw new Error(message);
}

async function main() {
  console.log(`Phase 3 smoke against ${base}`);

  const health = await getJson("/api/health");
  assert(health.status === 200 && health.json.ok, "health failed");

  const services = await getJson("/api/services?pageSize=50");
  assert(services.status === 200 && services.json.ok, "services list failed");
  assert(
    Array.isArray(services.json.data) && (services.json.data as unknown[]).length >= 18,
    "expected >= 18 services",
  );

  const portfolio = await getJson("/api/portfolio");
  assert(portfolio.status === 200 && portfolio.json.ok, "portfolio failed");

  const search = await getJson("/api/search?q=brand");
  assert(search.status === 200 && search.json.ok, "search failed");

  const shortSearch = await getJson("/api/search?q=a");
  assert(shortSearch.status === 400, "short search should fail validation");

  const draftProbe = await getJson("/api/services/does-not-exist");
  assert(draftProbe.status === 404, "missing service should 404");

  const contact = await postJson("/api/contact", {
    fullName: "Smoke Tester",
    email: `smoke.contact.${Date.now()}@example.com`,
    phone: "+919999999999",
    company: "Smoke Co",
    services: ["Brand Identity"],
    budget: "Not sure yet",
    timeline: "Flexible",
    description: "Automated smoke test contact submission for Phase 3.",
    website: "",
  });
  assert(contact.status === 201 && contact.json.ok, "contact submit failed");

  const quote = await postJson("/api/quote", {
    fullName: "Smoke Tester",
    email: `smoke.quote.${Date.now()}@example.com`,
    phone: "+919999999998",
    company: "Smoke Co",
    services: ["Website Development", "SEO"],
    budget: "₹1,50,000 – ₹5,00,000",
    timeline: "1–2 months",
    description: "Automated smoke test quote submission for Phase 3.",
    website: "",
  });
  assert(quote.status === 201 && quote.json.ok, "quote submit failed");
  const quoteData = quote.json.data as { reference?: string };
  assert(quoteData.reference?.startsWith("TPD-Q-"), "quote reference missing");

  const invalid = await postJson("/api/contact", {
    fullName: "X",
    email: "bad",
    phone: "1",
    company: "",
    services: [],
    budget: "",
    timeline: "",
    description: "short",
  });
  assert(invalid.status === 400, "invalid contact should 400");

  // Rate-limit probe (best-effort; memory limiter is per process)
  let limited = false;
  for (let i = 0; i < 8; i += 1) {
    const res = await postJson("/api/contact", {
      fullName: "Rate Limit Probe",
      email: `rate.${Date.now()}.${i}@example.com`,
      phone: "+919888888888",
      company: "Rate Co",
      services: ["SEO"],
      budget: "Not sure yet",
      timeline: "Flexible",
      description: "Rate limit probe submission for Phase 3 verification.",
      website: "",
    });
    if (res.status === 429) {
      limited = true;
      break;
    }
  }
  console.log(`RATE_LIMIT_OBSERVED=${limited}`);

  console.log("PHASE3_SMOKE_OK");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
