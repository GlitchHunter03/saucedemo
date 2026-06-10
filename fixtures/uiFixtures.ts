import { test as base, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs/promises';

type TestData = {
  credentials?: { username: string; password: string };
  products?: Array<{ name: string; description?: string; price?: string }>;
};

async function loadJson(filePath: string): Promise<any> {
  const content = await fs.readFile(filePath, { encoding: 'utf8' });
  return JSON.parse(content);
}

function parseCsv(csv: string) {
  const lines = csv.split(/\r?\n/).filter(Boolean);
  if (!lines.length) return [];
  const headers = lines[0].split(',').map(h => h.trim());
  return lines.slice(1).map(line => {
    const cols = line.split(',').map(c => c.trim());
    const obj: any = {};
    headers.forEach((h, i) => (obj[h] = cols[i] ?? ''));
    return obj;
  });
}

const test = base.extend<{ testData: TestData }>({
  testData: async ({}, use) => {
    const dataDir = path.resolve(__dirname, '../data');
    const jsonPath = path.join(dataDir, 'products.json');
    const csvPath = path.join(dataDir, 'products.csv');
    const out: TestData = {};

    try {
      const j = await loadJson(jsonPath);
      out.credentials = j.credentials;
      out.products = j.products;
      console.log(`[uiFixtures] testData -> loaded JSON: credentials=${out.credentials?.username ?? 'n/a'}, products=${out.products?.length ?? 0}`);
    } catch (e) {
      // try csv
      try {
        const csv = await fs.readFile(csvPath, { encoding: 'utf8' });
        const rows = parseCsv(csv);
        out.products = rows.map(r => ({ name: r.name, description: r.description, price: r.price }));
        console.log(`[uiFixtures] testData -> loaded CSV products=${out.products.length}`);
      } catch (err) {
        console.log('[uiFixtures] testData -> no data file found (products.json/products.csv)');
      }
    }

    await use(out);
  }
});

export { test, expect };
