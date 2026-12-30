// Reads the reference rates of the European Central Bank into rates.json. If the bank cannot be reached, the rates of the last time stay.
import fs from 'fs';
const xml = await (await fetch('https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml')).text();
const rates = Object.fromEntries([...xml.matchAll(/currency=['"]([A-Z]{3})['"]\s+rate=['"]([\d.]+)['"]/g)].map(m => [m[1], +m[2]])), date = xml.match(/time=['"]([\d-]+)['"]/)?.[1];
if (Object.keys(rates).length < 20 || !date) throw new Error('No rates found');
fs.writeFileSync('rates.json', JSON.stringify({ source: 'European Central Bank, euro foreign exchange reference rates', date, rates }, null, 1));
console.log(`Rates of ${date}`);
