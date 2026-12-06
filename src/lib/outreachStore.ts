import fs from "fs/promises";
import path from "path";
import os from "os";
import { OutreachRecord } from "@/lib/types";

const LOCAL_DB_PATH = path.join(process.cwd(), "data", "outreach-db.json");
const TMP_DB_PATH = path.join(os.tmpdir(), "dastak-outreach-db.json");

let memoryFallback: OutreachRecord[] = [];

async function resolveReadablePath(): Promise<string | null> {
  for (const candidate of [LOCAL_DB_PATH, TMP_DB_PATH]) {
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      // continue
    }
  }
  return null;
}

export async function readOutreachRecords(): Promise<OutreachRecord[]> {
  const existingPath = await resolveReadablePath();
  if (!existingPath) {
    return memoryFallback;
  }
  try {
    const raw = await fs.readFile(existingPath, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      memoryFallback = parsed;
      return parsed;
    }
    return memoryFallback;
  } catch {
    return memoryFallback;
  }
}

export async function writeOutreachRecords(
  records: OutreachRecord[]
): Promise<void> {
  memoryFallback = records;
  const serialized = JSON.stringify(records, null, 2);

  for (const target of [LOCAL_DB_PATH, TMP_DB_PATH]) {
    try {
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.writeFile(target, serialized, "utf-8");
      return;
    } catch {
      // Try next writable path (e.g. /tmp on serverless platforms)
    }
  }
}

export async function upsertOutreachRecord(
  record: OutreachRecord
): Promise<OutreachRecord[]> {
  const existing = await readOutreachRecords();
  const idx = existing.findIndex((item) => item.founderId === record.founderId);
  const next = [...existing];
  if (idx >= 0) {
    next[idx] = { ...existing[idx], ...record, updatedAt: new Date().toISOString() };
  } else {
    next.unshift({ ...record, updatedAt: new Date().toISOString() });
  }
  await writeOutreachRecords(next);
  return next;
}
