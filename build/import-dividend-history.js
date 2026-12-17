// Usage: node build/import-dividend-history.js <directory of official JSON reports>
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const reportDir = process.argv[2];
assert(reportDir, 'Supply the directory of official JSON reports.');
const read = name => JSON.parse(fs.readFileSync(path.join(reportDir, name), 'utf8'));
const dataPath = path.join(__dirname, '../dividends/data/stocks.json');
const dataset = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const years = [2022, 2023, 2024, 2025, 2026];
const through = '2026-12-17';
const codes = new Set(dataset.stocks.map(stock => stock.code));
assert.equal(codes.size, 100);
const listing = new Map([
  ...read('tw-master.json').map(row => [row.公司代號, row.上市日期]),
  ...read('tp-master.json').map(row => [row.SecuritiesCompanyCode, row.DateOfListing])
]);
const events = new Map();
const missing = [];
const rounded = value => Number(value.toFixed(8));

function number(value) {
  const cleaned = String(value ?? '').replaceAll(',', '').trim();
  return /^\d+(?:\.\d+)?$/.test(cleaned) ? Number(cleaned) : null;
}

function add(row, market) {
  const [rocYear, month, day] = row[0].match(/\d+/g);
  const date = [Number(rocYear) + 1911, month, day].join('-');
  const code = row[1].trim();
  if (!codes.has(code) || date > through || !years.includes(Number(date.slice(0, 4)))) return;
  const kind = row[market === 'TWSE' ? 6 : 8].trim();
  if (!kind.includes('息')) return;
  const close = number(row[3]);
  let cash = number(row[market === 'TWSE' ? 5 : 13]);
  let source = market;
  if (market === 'TWSE' && kind !== '息') {
    source = 'TWSE_DETAIL';
    try {
      const detail = read(`cash-${code}-${date.replaceAll('-', '')}.json`);
      assert.match(detail.stat, /^ok$/i);
      assert.equal(detail.data.length, 1);
      assert.equal(detail.data[0][0].trim(), code);
      const value = detail.data[0][2].trim().match(/^([\d,.]+)\s*元[／/]股$/);
      cash = value ? number(value[1]) : null;
    } catch {
      cash = null;
    }
  }
  if (cash === 0) return;
  const key = `${code}:${date}`;
  assert(!events.has(key), `Duplicate event: ${key}`);
  if (cash === null || !close) missing.push(key);
  events.set(key, {date, cash, pre_ex_close: close || null, source});
}

for (const year of years) {
  const twse = read(`twse-${year}.json`);
  const tpex = read(`tpex-${year}.json`);
  assert.match(twse.stat, /^ok$/i);
  assert.match(tpex.stat, /^ok$/i);
  assert.equal(twse.fields[3], '除權息前收盤價');
  assert.equal(twse.fields[5], '權值+息值');
  assert.equal(tpex.tables[0].fields[13], '現金股利');
  const roc = String(year - 1911);
  const listed = twse.data.filter(row => row[0].startsWith(roc + '年'));
  const otc = tpex.tables[0].data.filter(row => row[0].startsWith(roc + '/'));
  assert(listed.length > 500 && otc.length > 500, `Incomplete market reports for ${year}`);
  listed.forEach(row => add(row, 'TWSE'));
  otc.forEach(row => add(row, 'TPEx'));
}

if (missing.length) console.warn('Unresolved event inputs:', missing.join(', '));
const eventEntries = [...events];
for (const stock of dataset.stocks) {
  const start = Number(String(listing.get(stock.code) || '').slice(0, 4));
  const stockEvents = eventEntries.filter(([key]) => key.startsWith(stock.code + ':')).map(([, event]) => event);
  stock.dividend_history = years.map(year => {
    const payouts = stockEvents.filter(event => event.date.startsWith(String(year))).sort((a, b) => a.date.localeCompare(b.date));
    if (!payouts.length && !(start > 1900 && start < year)) {
      return {year, status: stock.code === '2809' && year >= 2025 ? 'delisted' : 'unknown', cash: null, yield_pct: null, events: []};
    }
    const cashKnown = payouts.every(event => event.cash !== null);
    const yieldKnown = cashKnown && payouts.every(event => event.pre_ex_close !== null);
    return {year, status: !yieldKnown ? 'unknown' : payouts.length ? 'recorded' : 'no_cash_event',
      cash: cashKnown ? rounded(payouts.reduce((sum, event) => sum + event.cash, 0)) : null,
      yield_pct: yieldKnown ? rounded(payouts.reduce((sum, event) => sum + event.cash / event.pre_ex_close * 100, 0)) : null,
      events: payouts};
  });
  const average = field => stock.dividend_history.every(entry => entry[field] !== null)
    ? rounded(stock.dividend_history.reduce((sum, entry) => sum + entry[field], 0) / years.length)
    : null;
  stock.avg_yield_5y = average('yield_pct');
  stock.avg_div_5y = average('cash');
  const comparable = stock.avg_yield_5y > 0 && !stock.confidence_note.startsWith('⚠️公式失真警示') && stock.code !== '2809';
  stock.implied_price = comparable ? rounded(stock.div_mid / (stock.avg_yield_5y / 100)) : null;
  stock.yield_gap_pct = comparable ? rounded((stock.yield_mid - stock.avg_yield_5y) / stock.avg_yield_5y * 100) : null;
}
dataset.dividend_history_period = {from: '2022-01-01', through};
fs.writeFileSync(dataPath, JSON.stringify(dataset, null, 2) + '\n');
console.log(JSON.stringify({stocks: codes.size, events: events.size,
  complete: dataset.stocks.filter(stock => stock.avg_yield_5y !== null).length,
  ranked: dataset.stocks.filter(stock => stock.yield_gap_pct !== null).length,
  incomplete: dataset.stocks.filter(stock => stock.avg_yield_5y === null).map(stock => stock.code)}));
