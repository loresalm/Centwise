#!/usr/bin/env node
/**
 * Centwise data export script.
 *
 * Usage:
 *   node scripts/export.js --uid=USER_UID [--output=backup.json] [--csv]
 *
 * Requires:
 *   npm install firebase-admin   (run once, outside the main project)
 *   A Firebase service account JSON at GOOGLE_APPLICATION_CREDENTIALS env var,
 *   or pass --keyFile=path/to/serviceAccount.json
 *
 * Example:
 *   GOOGLE_APPLICATION_CREDENTIALS=./serviceAccount.json \
 *     node scripts/export.js --uid=abc123 --output=my-backup.json --csv
 */

import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';

const require = createRequire(import.meta.url);

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [key, val] = arg.replace(/^--/, '').split('=');
    return [key, val ?? true];
  })
);

if (!args.uid) {
  console.error('Error: --uid=USER_UID is required');
  process.exit(1);
}

const { uid, output = 'centwise-backup.json', csv, keyFile } = args;

async function main() {
  let admin;
  try {
    admin = require('firebase-admin');
  } catch {
    console.error(
      'firebase-admin is not installed.\nRun: npm install firebase-admin'
    );
    process.exit(1);
  }

  if (!admin.apps.length) {
    const credential = keyFile
      ? admin.credential.cert(JSON.parse(fs.readFileSync(path.resolve(keyFile), 'utf8')))
      : admin.credential.applicationDefault();

    admin.initializeApp({ credential });
  }

  const db = admin.firestore();

  console.log(`Fetching data for user: ${uid}`);

  const [expensesSnap, catsSnap] = await Promise.all([
    db.collection('users').doc(uid).collection('expenses').orderBy('date', 'desc').get(),
    db.collection('users').doc(uid).collection('customCategories').get(),
  ]);

  const expenses = expensesSnap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      ...data,
      date: data.date?.toDate ? data.date.toDate().toISOString().split('T')[0] : data.date,
      createdAt: data.createdAt?.toDate?.().toISOString(),
      updatedAt: data.updatedAt?.toDate?.().toISOString(),
    };
  });

  const customCategories = catsSnap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAt: d.data().createdAt?.toDate?.().toISOString(),
  }));

  const backup = { exportedAt: new Date().toISOString(), uid, expenses, customCategories };

  fs.writeFileSync(path.resolve(output), JSON.stringify(backup, null, 2));
  console.log(`✓ JSON backup written to ${output} (${expenses.length} expenses)`);

  if (csv) {
    const csvFile = output.replace(/\.json$/, '') + '.csv';
    const headers = ['id', 'date', 'title', 'amount', 'currency', 'amountInCHF', 'mainCategory', 'subCategory', 'conversionRate'];
    const rows = expenses.map((e) =>
      headers.map((h) => {
        const val = e[h] ?? '';
        return typeof val === 'string' && val.includes(',') ? `"${val}"` : val;
      }).join(',')
    );
    fs.writeFileSync(path.resolve(csvFile), [headers.join(','), ...rows].join('\n'));
    console.log(`✓ CSV written to ${csvFile}`);
  }
}

main().catch((err) => {
  console.error('Export failed:', err.message);
  process.exit(1);
});
