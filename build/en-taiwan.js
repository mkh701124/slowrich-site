const rules = 'https://www.lseg.com/content/dam/ftse-russell/en_us/documents/ground-rules/ftse-twse-taiwan-index-series-ground-rules.pdf';
const yuanta = code => 'https://www.yuantaetfs.com/product/detail/'+code+'/Basic_information';

module.exports = [
 {
  slug:'0050-intro', short:'What is Taiwan’s 0050 ETF?',
  title:'What is Taiwan’s 0050 ETF? How to read its holdings',
  desc:'Look up 0050 in a Taiwanese brokerage app and you may see 元大台灣50. Here’s how to read the fund name and work out how much one company matters.',
  diagram:[['search','代號 · Code','0050'],['basket','Index','Taiwan 50'],['pie','權重 · Weight','Varies']],
  body:`<p><strong>0050</strong> is the trading code for Yuanta’s Taiwan Top 50 ETF. The fund tracks the FTSE TWSE Taiwan 50 Index, which covers 50 large companies listed on the Taiwan Stock Exchange. Buying a unit of 0050 gives you exposure to that portfolio through the fund.</p>
  <h2>Three labels on a Taiwanese fund page</h2>
  <dl class="tw-labels"><dt lang="zh-Hant">證券代號</dt><dd><strong>Trading code.</strong> Search for 0050, keeping both leading zeros.</dd>
  <dt lang="zh-Hant">標的指數</dt><dd><strong>Benchmark.</strong> The index the fund aims to track. Look for 臺灣50指數.</dd>
  <dt lang="zh-Hant">持股權重</dt><dd><strong>Portfolio weight.</strong> The share of the portfolio invested in each company. Check the date beside the holdings.</dd></dl>
  <h2>Does each company get 2%?</h2>
  <p>A 50-way equal split would give each company 2%. The Taiwan 50 weights companies by market value, adjusted for factors such as the shares available to investors. A few large companies can drive much of the fund’s performance.</p>
  <p>Imagine you hold NT$10,000 of the fund. If one company accounts for 30%, your exposure to that company is about NT$3,000. A 10% decline in that stock alone would reduce the portfolio by about NT$300, assuming everything else stays flat. These are illustrative weights and prices.</p>
  <h2>Try it on the fund page</h2>
  <p>Open the <a href="${yuanta('0050')}">issuer’s 0050 page</a> and find the latest holdings report. Add up the three largest weights. How much of each NT$10,000 would those companies represent? If you already own one of them directly, include that holding when assessing your exposure.</p>
  <p>New to funds? Start with <a href="../what-is-etf/">how an ETF works</a>. For the official listing, see the <a href="https://wwwc.twse.com.tw/en/ETFortune-institute/etfInfo/0050">Taiwan Stock Exchange profile</a>.</p>`,
  source:['FTSE Russell · Taiwan index rules (PDF)', rules]
 },
 {
  slug:'0056-intro', short:'0050 vs. 0056 explained',
  title:'0050 vs. 0056: How Taiwan’s two ETFs pick stocks',
  desc:'Both benchmarks include 50 stocks. One emphasizes company size. The other uses forecast dividend yield. See what that means for your portfolio.',
  diagram:[['basket','0050','Market size'],['yield','0056','Yield'],['pie','Compare','Weights']],
  body:`<p>In a Taiwanese brokerage app, <strong>元大台灣50</strong> is 0050 and <strong>元大高股息</strong> is 0056. The most useful question to ask first is how each fund’s index decides which companies get the largest weights.</p>
  <h2>Read the index rules side by side</h2>
  <table><thead><tr><th scope="col">Rule</th><th scope="col"><a href="../0050-intro/">0050</a></th><th scope="col">0056</th></tr></thead><tbody>
  <tr><th scope="row">Index</th><td>Taiwan 50</td><td>Taiwan Dividend+</td></tr>
  <tr><th scope="row">Selection</th><td>50 large listed companies</td><td>50 stocks selected for high forecast cash dividend yield</td></tr>
  <tr><th scope="row">Weighting</th><td>Adjusted market value</td><td>Dividend yield</td></tr></tbody></table>
  <p>0056 draws from the Taiwan 50 and Taiwan Mid-Cap 100 indexes. A company can appear in both funds. To check overlap, compare their holdings on the same reporting date.</p>
  <h2>What does 殖利率 mean?</h2>
  <p>Dividend yield compares the annual cash dividend per share with the share price. Suppose a company is expected to pay NT$4 on a NT$100 share. Its forecast yield is 4%. If the share price falls to NT$80 and the forecast stays the same, the yield rises to 5%. The expected cash payment hasn’t increased.</p>
  <p>The forecast can change. A fund’s actual cash distribution per unit (每單位配息) is a separate figure. Check the fund’s distribution notices for the amount and the ex-dividend date (除息日).</p>
  <h2>Compare the whole result</h2>
  <p>If a fund unit starts at NT$100, pays NT$5 in cash and ends at NT$92, you have NT$97 in total before costs and taxes. That’s a 3% loss despite the payment. When comparing funds, use the same dates, currency and treatment of distributions.</p>
  <p>Check the issuer’s <a href="${yuanta('0050')}">0050</a> and <a href="${yuanta('0056')}">0056</a> profiles for current rules and fund documents. If you measure your savings in another currency, exchange rates can also change your result.</p>`,
  source:['Taiwan Stock Exchange · 0056','https://wwwc.twse.com.tw/en/ETFortune-institute/etfInfo/0056']
 }
];
