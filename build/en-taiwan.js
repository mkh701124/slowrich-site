const etf=require('./etf-data').values('en');
const rules = 'https://www.lseg.com/content/dam/ftse-russell/en_us/documents/ground-rules/ftse-twse-taiwan-index-series-ground-rules.pdf';
const yuanta = code => 'https://www.yuantaetfs.com/product/detail/'+code+'/Basic_information';

module.exports = [
 {
  slug:'0050-intro', short:'What is Taiwan’s 0050 ETF?',
  title:'What is Taiwan’s 0050 ETF? Holdings, Weights and Fees',
  desc:'0050 is the Yuanta/P-shares Taiwan Top 50 ETF, Taiwan’s first listed ETF. See what it tracks, its largest holdings, the 2025 1-for-4 split and its fees, with dated sources.',
  diagram:[['search','代號 · Code','0050'],['basket','Index','Taiwan 50'],['pie','權重 · Weight','Varies']],
  body:`<p><strong>0050</strong> is the trading code for the Yuanta/P-shares Taiwan Top 50 ETF (元大台灣50), Taiwan’s first listed ETF. It was launched on June 25, 2003 and listed on the Taiwan Stock Exchange on June 30, 2003. The fund tracks the FTSE TWSE Taiwan 50 Index, which covers the 50 largest companies listed on the Taiwan Stock Exchange by market value. Buying a unit of 0050 gives you exposure to that portfolio through the fund.</p>
  <h2>Three labels on a Taiwanese fund page</h2>
  <dl class="tw-labels"><dt lang="zh-Hant">證券代號</dt><dd><strong>Trading code.</strong> Search for 0050, keeping both leading zeros.</dd>
  <dt lang="zh-Hant">標的指數</dt><dd><strong>Benchmark.</strong> The index the fund aims to track. Look for 臺灣50指數.</dd>
  <dt lang="zh-Hant">持股權重</dt><dd><strong>Portfolio weight.</strong> The share of the portfolio invested in each company. Check the date beside the holdings.</dd></dl>
  <h2>How 0050 picks its 50 companies</h2>
  <p>The FTSE TWSE Taiwan 50 Index is compiled by the Taiwan Stock Exchange and FTSE. The rule is straightforward: from stocks listed on the TWSE, it selects the 50 largest by total market value. The index is reviewed quarterly, in March, June, September and December. The fund follows these rules rather than a manager’s personal picks.</p>
  <h2>Does each company get 2%?</h2>
  <p>A 50-way equal split would give each company 2%. The Taiwan 50 weights companies by market value, adjusted for factors such as the shares available to investors, so a few large companies can drive much of the fund’s performance. On ${etf.long}, Yuanta reported these top five holdings:</p>
  <div style="overflow-x:auto"><table><thead><tr><th scope="col">Holding</th><th scope="col">Weight</th></tr></thead><tbody>
  <tr><th scope="row">TSMC (台積電)</th><td>${etf.a.weights[0]}%</td></tr>
  <tr><th scope="row">MediaTek (聯發科)</th><td>${etf.a.weights[1]}%</td></tr>
  <tr><th scope="row">Hon Hai (鴻海)</th><td>${etf.a.weights[2]}%</td></tr>
  <tr><th scope="row">Delta Electronics (台達電)</th><td>${etf.a.weights[3]}%</td></tr>
  <tr><th scope="row">ASE Technology Holding (日月光投控)</th><td>${etf.a.weights[4]}%</td></tr>
  <tr><th scope="row">Top five combined</th><td>${etf.a.sum}%</td></tr>
  </tbody></table></div>
  <p><small>Source: Yuanta Securities Investment Trust, 0050 holdings, ${etf.long}. Weights change daily.</small></p>
  <p>Imagine you hold NT$10,000 of the fund. If one company accounts for 30%, your exposure to that company is about NT$3,000. A 10% decline in that stock alone would reduce the portfolio by about NT$300, assuming everything else stays flat. These are illustrative weights and prices.</p>
  <h2>Fund size</h2>
  <p>0050’s net assets were NT$${etf.a.assets}, about NT$${etf.a.trillions} trillion, on ${etf.long} (Yuanta). Fund size describes how much money the fund manages; it is not a measure of future results.</p>
  <h2>The 2025 1-for-4 split</h2>
  <p>On June 18, 2025, 0050 completed a 1-for-4 split and resumed trading. Each unit became four units, and the reference price became about one quarter of the previous closing price: the last closing price before the split was NT$188.65, and the reference price was NT$47.16. The total value of a holder’s units did not change because of the split.</p>
  <h2>Fees</h2>
  <p>Management and custody fees are deducted from the fund’s assets. 0050’s management fee is charged by size tier: 0.15% on the portion up to NT$100 billion, 0.10% on the portion from NT$100 billion to NT$500 billion, 0.08% on the portion from NT$500 billion to NT$1 trillion, and 0.05% on the portion above NT$1 trillion. Yuanta disclosed a size-weighted management fee of about ${etf.a.fees[0]}% on ${etf.long}. The custody fee is 0.03% on assets up to NT$1 trillion and 0.025% on assets above that. Brokers may also charge commissions.</p>
  <h2>Try it on the fund page</h2>
  <p>Open the <a href="${yuanta('0050')}">issuer’s 0050 page</a> and find the latest holdings report. Add up the three largest weights. How much of each NT$10,000 would those companies represent? If you already own one of them directly, include that holding when assessing your exposure.</p>
  <p>To compare 0050 with 0056, see <a href="../0056-intro/">0050 vs 0056</a>. If you are not a Taiwanese citizen, see <a href="../how-to-invest-in-taiwan-stocks/">how to buy Taiwan ETFs as a foreigner</a>. New to funds? Start with <a href="../what-is-etf/">how an ETF works</a>. For the official listing, see the <a href="https://wwwc.twse.com.tw/en/ETFortune-institute/etfInfo/0050">Taiwan Stock Exchange profile</a>.</p>`,
  faq:[
   {q:'What is 0050 ETF?',a:'0050 is the trading code of the Yuanta/P-shares Taiwan Top 50 ETF, Taiwan’s first listed ETF. It tracks the FTSE TWSE Taiwan 50 Index, which holds the 50 largest companies listed in Taiwan by market value.'},
   {q:'What is the English name of 0050?',a:'Yuanta/P-shares Taiwan Top 50 ETF. In a Taiwanese brokerage app it appears as 元大台灣50.'},
   {q:'Why is TSMC more than half of 0050?',a:`The index weights companies by market value, and TSMC is by far the largest listed company in Taiwan. TSMC made up ${etf.a.weights[0]}% of 0050 on ${etf.long}, according to Yuanta.`},
   {q:'Did the 2025 split reduce the value of 0050 holdings?',a:'No. After the 1-for-4 split on June 18, 2025, each unit became four units at about one quarter of the previous price, so the total value of a holder’s units did not change because of the split.'},
   {q:'How is 0050 different from 0056?',a:'0050 weights holdings by market value. 0056 tracks the FTSE TWSE Taiwan Dividend+ Index, which selects and weights stocks by forecast cash dividend yield. See the 0050 vs 0056 comparison for details.'}
  ],
  source:['FTSE Russell · Taiwan index rules (PDF)', rules]
 },
 {
  slug:'0056-intro', short:'0050 vs. 0056 explained',
  title:'0050 vs 0056: Taiwan Top 50 vs High Dividend ETF',
  desc:'0050 vs 0056 explained: what each Taiwan ETF tracks, how the indexes pick and weight stocks, TSMC’s weight, distribution schedule and fees, with sources.',
  diagram:[['basket','0050','Market size'],['yield','0056','Yield'],['pie','Compare','Weights']],
  body:`<p>In a Taiwanese brokerage app, <strong>元大台灣50</strong> is 0050 and <strong>元大高股息</strong> is 0056. <strong>0050</strong> is the Yuanta/P-shares Taiwan Top 50 ETF. It tracks the FTSE TWSE Taiwan 50 Index, which holds the 50 largest companies listed in Taiwan by market value, weighted by market value. <strong>0056</strong> is the Yuanta/P-shares Taiwan Dividend Plus ETF. It tracks the FTSE TWSE Taiwan Dividend+ Index, which picks 50 stocks with higher forecast cash dividend yields and weights them by that yield. In short, 0050 follows company size, while 0056 follows forecast dividend yield.</p>
  <h2>0050 vs 0056 at a glance</h2>
  <div style="overflow-x:auto"><table><thead><tr><th scope="col"></th><th scope="col"><a href="../0050-intro/">0050</a></th><th scope="col">0056</th></tr></thead><tbody>
  <tr><th scope="row">English name</th><td>Yuanta/P-shares Taiwan Top 50 ETF</td><td>Yuanta/P-shares Taiwan Dividend Plus ETF</td></tr>
  <tr><th scope="row">Index</th><td>FTSE TWSE Taiwan 50 Index</td><td>FTSE TWSE Taiwan Dividend+ Index</td></tr>
  <tr><th scope="row">How the index picks stocks</th><td>The 50 largest TWSE-listed companies by market value</td><td>From the Taiwan 50 and Taiwan Mid-Cap 100 universe, 50 stocks with higher forecast cash dividend yields</td></tr>
  <tr><th scope="row">Weighting</th><td>Market value</td><td>Forecast cash dividend yield</td></tr>
  <tr><th scope="row">Listed</th><td>June 30, 2003</td><td>December 26, 2007</td></tr>
  <tr><th scope="row">Net assets</th><td>About NT$${etf.a.trillions} trillion (${etf.short})</td><td>About NT$${etf.b.rounded} billion (${etf.short})</td></tr>
  <tr><th scope="row">Largest holding</th><td>TSMC, ${etf.a.weights[0]}% (${etf.short})</td><td>Nan Ya Plastics, ${etf.b.weights[0]}% (${etf.short})</td></tr>
  <tr><th scope="row">Top five holdings combined</th><td>${etf.a.sum}% (${etf.short})</td><td>${etf.b.sum}% (${etf.short})</td></tr>
  <tr><th scope="row">Distributions in 2026</th><td>Twice: ex-dividend Jan 22 and Jul 21</td><td>Four times: ex-dividend Jan 22, Apr 23, Jul 21 and Oct 22</td></tr>
  <tr><th scope="row">Management fee</th><td>About ${etf.a.fees[0]}%, size-weighted (Yuanta disclosure, ${etf.short})</td><td>Tiered: ${etf.b.fees[0]}% up to NT$10 billion, ${etf.b.fees[1]}% from NT$10 billion to NT$30 billion, ${etf.b.fees[2]}% above NT$30 billion</td></tr>
  <tr><th scope="row">Custody fee</th><td>0.03% up to NT$1 trillion, 0.025% above NT$1 trillion</td><td>0.035%</td></tr>
  </tbody></table></div>
  <p><small>Sources: Yuanta Securities Investment Trust fund pages, holdings dated ${etf.long}; 2026 distribution dates from the Taiwan Stock Exchange. Weights change daily.</small></p>
  <h2>What is 0050 ETF?</h2>
  <p>0050 is Taiwan’s first listed ETF. It was launched on June 25, 2003 and listed on the Taiwan Stock Exchange on June 30, 2003. It aims to track the FTSE TWSE Taiwan 50 Index, compiled by the Taiwan Stock Exchange and FTSE, which selects the 50 largest listed companies in Taiwan by total market value. The index is reviewed quarterly, in March, June, September and December. Because it is weighted by market value, TSMC accounted for ${etf.a.weights[0]}% of 0050 on ${etf.long} (Yuanta). For more detail, see <a href="../0050-intro/">what Taiwan’s 0050 ETF is</a>.</p>
  <h2>What is 0056 ETF?</h2>
  <p>0056 listed on December 26, 2007. It tracks the FTSE TWSE Taiwan Dividend+ Index. The index starts from the constituents of the Taiwan 50 and Taiwan Mid-Cap 100 indexes, then selects 50 stocks with higher forecast cash dividend yields for the next 12 months. It weights them by that forecast yield, not by market value. Yuanta classifies it as a Smart Beta index. The index is reviewed twice a year, in June and December. Its largest holding on ${etf.long} was Nan Ya Plastics at ${etf.b.weights[0]}%, and its top five holdings together made up ${etf.b.sum}% (Yuanta). 0056 has paid distributions quarterly since 2023.</p>
  <h2>What does 殖利率 mean?</h2>
  <p>Dividend yield compares the annual cash dividend per share with the share price. Suppose a company is expected to pay NT$4 on a NT$100 share. Its forecast yield is 4%. If the share price falls to NT$80 and the forecast stays the same, the yield rises to 5%. The expected cash payment hasn’t increased.</p>
  <p>The forecast can change. A fund’s actual cash distribution per unit (每單位配息) is a separate figure. Check the fund’s distribution notices for the amount and the ex-dividend date (除息日).</p>
  <h2>Holdings and concentration</h2>
  <p>The main difference is concentration. 0050 puts more than half of the fund in one company, TSMC, because the company dominates Taiwan’s market value. 0056 spreads weights by forecast dividend yield, so no single stock dominates in the same way, and a company can appear in both funds. To check overlap, compare their holdings on the same reporting date. Neither approach removes market risk: both funds hold Taiwanese stocks and can fall when the Taiwan market falls.</p>
  <h2>Distributions</h2>
  <p>In 2026, 0050 went ex-dividend on January 22 and July 21, paying NT$${etf.a.payouts[0][1]} and NT$${etf.a.payouts[1][1]} per unit. 0056 went ex-dividend on January 22, April 23, July 21 and October 22, paying NT$${etf.b.payouts[0][1]}, NT$${etf.b.payouts[1][1]}, NT$${etf.b.payouts[2][1]} and NT$${etf.b.payouts[3][1]} per unit (Taiwan Stock Exchange). A distribution is paid out of the fund’s net asset value, so the unit price drops by about the distribution amount on the ex-dividend date. Distributions are not guaranteed, and a higher distribution does not by itself mean a higher total return.</p>
  <p>If a fund unit starts at NT$100, pays NT$5 in cash and ends at NT$92, you have NT$97 in total before costs and taxes. That’s a 3% loss despite the payment. This example is hypothetical. When comparing funds, use the same dates, currency and treatment of distributions.</p>
  <h2>Fees</h2>
  <p>Both funds deduct management and custody fees from their assets. For 0050, Yuanta disclosed a size-weighted management fee of about ${etf.a.fees[0]}% on ${etf.long}, and the custody fee is 0.03% for assets up to NT$1 trillion and 0.025% for assets above that. For 0056, the management fee is tiered from ${etf.b.fees[0]}% down to ${etf.b.fees[2]}%, and the custody fee is a flat 0.035%. These are fund fees only; brokers may also charge commissions.</p>
  <p>If you want exposure through a Taiwan broker as a non-citizen, see <a href="../how-to-invest-in-taiwan-stocks/">how to buy Taiwan ETFs as a foreigner</a>. If you measure your savings in another currency, exchange rates can also change your result.</p>`,
  faq:[
   {q:'What is the difference between 0050 and 0056?',a:`0050 tracks the FTSE TWSE Taiwan 50 Index and weights holdings by market value, so TSMC made up ${etf.a.weights[0]}% of the fund on ${etf.long}. 0056 tracks the FTSE TWSE Taiwan Dividend+ Index and weights holdings by forecast cash dividend yield, so its largest holding, Nan Ya Plastics, was ${etf.b.weights[0]}% on the same date.`},
   {q:'What is 0050 ETF?',a:'0050 is the Yuanta/P-shares Taiwan Top 50 ETF, Taiwan’s first listed ETF. It tracks the 50 largest companies listed in Taiwan by market value.'},
   {q:'What is 0056 ETF?',a:'0056 is the Yuanta/P-shares Taiwan Dividend Plus ETF. It tracks an index of 50 Taiwan stocks selected and weighted by forecast cash dividend yield, and it has paid distributions quarterly since 2023.'},
   {q:'Does 0056 pay dividends more often than 0050?',a:'In 2026, 0056 went ex-dividend four times and 0050 twice, according to the Taiwan Stock Exchange. Distribution amounts change from period to period and are not guaranteed.'},
   {q:'Is 0050 the same as the Taiwan 50 Index?',a:'No. The FTSE TWSE Taiwan 50 Index is an index, a set of rules and a calculated value. 0050 is the ETF that aims to track it.'}
  ],
  source:['Taiwan Stock Exchange · 0056','https://wwwc.twse.com.tw/en/ETFortune-institute/etfInfo/0056']
 }
];
