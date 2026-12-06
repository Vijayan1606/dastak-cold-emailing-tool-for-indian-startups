import fs from "fs";
import dns from "dns/promises";

const source = fs.readFileSync(
  new URL("../src/data/indianStartups.ts", import.meta.url),
  "utf-8"
);

const domains = Array.from(source.matchAll(/domain:\s*"([^"]+)"/g)).map(
  (m) => m[1]
);

async function resolveMx(domain) {
  try {
    const records = await dns.resolveMx(domain);
    if (records.length > 0) {
      return records.sort((a, b) => a.priority - b.priority)[0].exchange;
    }
  } catch {
    // Fallback to Google Public DNS-over-HTTPS
  }
  const res = await fetch(
    `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`,
    { signal: AbortSignal.timeout(5000) }
  );
  if (!res.ok) return null;
  const data = await res.json();
  const mx = (data.Answer || []).find((a) => a.type === 15);
  return mx ? String(mx.data).split(/\s+/)[1]?.replace(/\.$/, "") : null;
}

console.log(`Found ${domains.length} Indian startup records in indianStartups.ts`);

let mxOk = 0;
for (const domain of domains) {
  try {
    const top = await resolveMx(domain);
    if (top) {
      console.log(`[OK]   ${domain.padEnd(20)} -> ${top}`);
      mxOk++;
    } else {
      console.log(`[WARN] ${domain.padEnd(20)} -> No MX returned`);
    }
  } catch (err) {
    console.log(`[WARN] ${domain.padEnd(20)} -> ${err.code || err.message}`);
  }
}

console.log(`\nLive DNS MX Summary: ${mxOk}/${domains.length} domains verified with active MX records.`);
