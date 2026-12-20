const trading='https://www.twse.com.tw/en/products/system/trading.html';
const contract='https://twse-regulation.twse.com.tw/ENG/EN/law/DOC01.aspx?FLCODE=FL007113&FLNO=12';
const account='https://twse-regulation.twse.com.tw/ENG/EN/law/DAT07.aspx?FLCODE=FL007304&FLNO=77&LDATE=20251020&LSID=FL007304&TY=L';
const odd='https://twse-regulation.twse.com.tw/ENG/EN/law/DAT0201_print.aspx?FLCODE=FL007115';
const ex='https://www.twse.com.tw/en/announcement/ex-right/twt49u.html';
const glossary=[
 ['證券代號','Trading code','Search for 0050 with both zeros. Check the security name beside the code.'],
 ['現股','Cash trading','Check the account type before placing a trade. A margin order involves borrowing.'],
 ['整股','Board lot','For an ordinary TWSE stock, one lot usually means 1,000 shares.'],
 ['零股','Odd lot','For that same stock, an order for 20 shares goes through the odd-lot market.'],
 ['限價','Limit price','On a buy order, the most you agree to pay per share. A fill is not guaranteed.'],
 ['委託','Order','An instruction sent to the broker. Check its status before submitting it again.'],
 ['成交','Execution','The trade matched. Check both the executed quantity and the price.'],
 ['交割','Settlement','The transfer of cash and securities after a trade. Check your broker’s funding deadline.'],
 ['成交量','Trading volume','Check whether the screen counts shares (股) or lots (張).'],
 ['市值','Market capitalization','A company with 1 million shares outstanding at NT$40 has a market value of NT$40 million.'],
 ['持股權重','Portfolio weight','A 15% holding represents NT$1,500 of a hypothetical NT$10,000 portfolio.'],
 ['現金股利','Cash dividend','NT$2 per share on 20 eligible shares means NT$40 gross.'],
 ['除息日','Ex-dividend date','Shares bought on this date do not carry the upcoming cash dividend.'],
 ['殖利率','Dividend yield','Check which dividend period and share price the calculation uses.'],
 ['本益比','Price-to-earnings ratio','NT$60 divided by NT$3 of earnings per share gives 20 times earnings. Check the earnings period.']
];
module.exports=[
{
 slug:'taiwan-stock-market-for-beginners',short:'Read a Taiwan stock quote',label:'Market basics',
 title:'Taiwan stock market for beginners: how to read your first quote',
 desc:'A quote shows NT$50. The order preview says NT$50,000. The difference is often a single Chinese character.',
 diagram:[['search','Quote','NT$50'],['basket','One lot','1,000 shares'],['pie','20 shares','NT$1,000']],
 body:`<p>Open a stock quote and look for the unit beside the quantity. On the Taiwan Stock Exchange (TWSE), an ordinary stock typically trades in lots of 1,000 shares. The price on the screen is per share. The character <strong>股</strong> means shares, while <strong>張</strong> usually means lots.</p>
 <h2>Read three fields before doing the math</h2>
 <ol><li><strong>證券代號 · Trading code.</strong> Match the code to the name. For example, <a href="../0050-intro/">0050</a> is an ETF, while an individual stock represents ownership in one company.</li>
 <li><strong>成交價 · Last trade.</strong> This tells you what a previous buyer paid. The next available price may differ.</li>
 <li><strong>數量 · Quantity.</strong> Check the order type and its unit. An odd-lot order (零股) lets you specify fewer shares than a full lot.</li></ol>
 <h2>Try a practice order on paper</h2><p>At a hypothetical NT$50 per share, one standard lot costs NT$50,000 before fees. Twenty shares cost NT$1,000. The odd-lot and regular markets match separately, so the two prices may differ in practice.</p>
 <p>Now try NT$75 and 30 shares. What amount would you expect to see?</p><details><summary>Check the calculation</summary><p>30 × NT$75 = NT$2,250 before fees. If the preview shows NT$2,250,000, check whether you entered 30 lots.</p></details>
 <p>This guide covers TWSE stocks. If the quote says 上櫃, the listing is on the Taipei Exchange (TPEx). Check the venue and product rules before applying the example.</p>`,
 source:['TWSE · Trading units and market sessions',trading]
},
{
 slug:'how-to-invest-in-taiwan-stocks',short:'Find your account-opening route',label:'Brokerage',
 title:'How to invest in Taiwan stocks as a foreign individual',
 desc:'Start with where you live and how you plan to access the market. The account-opening steps depend on both.',
 diagram:[['search','Status','Residence'],['book','Account','Documents'],['calendar','Funding','Settlement']],
 body:`<p>Suppose you work in Taipei and have an Alien Resident Certificate (ARC). Your friend lives abroad and wants exposure to the same companies. You may both be looking at 0050, but the paperwork and available products can differ.</p>
 <h2>If you live in Taiwan</h2><p>Ask a local securities broker (券商) whether it can register you as an onshore foreign individual. Under the TWSE rules for this route, the broker handles registration. For a typical ARC holder, prepare the ARC and a second identifying document such as a passport. Confirm the exact documents, name spelling, accepted bank accounts and branch requirements before visiting.</p>
 <h2>If you live abroad</h2><p>Ask your existing broker whether it supports direct TWSE trading for your country of residence. The offshore foreign investor route generally involves registration through a designated domestic agent or representative. Ask who handles that service and custody. A Taiwan-focused fund listed overseas may have different holdings, fees and currency exposure from a Taiwan-listed ETF.</p>
 <p>Citizenship, residency and special investor categories can change the process. If you are a Taiwanese citizen living overseas or have a different legal status, confirm which category applies before relying on either example.</p>
 <h2>Three questions to take to the broker</h2>
 <dl class="tw-labels"><dt lang="zh-Hant">開戶</dt><dd>Can I open this account with my current documents, and is an in-person visit required?</dd><dt lang="zh-Hant">交割戶</dt><dd>Which bank account pays for purchases, and when must funds be available?</dd><dt lang="zh-Hant">手續費</dt><dd>What would a NT$2,000 odd-lot order cost, including minimum fees and currency conversion?</dd></dl>
 <h2>Check the first order without sending it</h2><p>Use the preview to check the trading code, share count, limit price and total cost. For regular settlement, T+2 counts business days. A Monday trade normally settles Wednesday if both intervening days are business days. Brokers can require funds earlier. See the <a href="${contract}">TWSE settlement rule</a> and confirm your broker’s cutoff.</p>`,
 source:['TWSE · Registration and identification rules, Article 77-4',account]
},
{
 slug:'taiwan-stock-dividends',short:'Follow a cash dividend',label:'Dividends',
 title:'How Taiwan stock dividends work: three dates and one calculation',
 desc:'Read a cash dividend notice, distinguish the ex-date from payday and estimate the gross amount for an odd-lot holding.',
 diagram:[['calendar','Ex-date','Eligibility'],['yield','Per share','NT$2'],['basket','20 shares','NT$40']],
 body:`<p>A company announces 現金股利 2 元. In this example the figure is NT$2 per eligible share. If you own 20 eligible shares, the gross amount is NT$40. A full 1,000-share lot would receive NT$2,000 before any applicable deductions.</p>
 <h2>Read the dates in order</h2><dl class="tw-labels"><dt lang="zh-Hant">除息交易日</dt><dd><strong>Ex-dividend date.</strong> For an ordinary purchase, buying on this date is too late for this payment. An unfilled order from the day before does not count.</dd>
 <dt lang="zh-Hant">配息基準日</dt><dd><strong>Record date.</strong> The company uses its shareholder records to determine entitlement. Do not use this as your last purchase date.</dd>
 <dt lang="zh-Hant">發放日</dt><dd><strong>Payment date.</strong> Look for this date when checking your statement. Your intermediary may post the credit later.</dd></dl>
 <h2>Why does the reference price change?</h2><p>Assume the stock closes at NT$50 and the only adjustment is a NT$2 cash dividend. The simple ex-dividend reference price is NT$48. The opening trade can be higher or lower.</p>
 <p>At the reference price, 20 shares are worth NT$960. Add the NT$40 payment due and you get the same NT$1,000 as before, ignoring taxes and costs. For your actual return, use the market value and the net payment you received.</p>
 <h2>Check the announcement</h2><p>Look for the latest issuer notice, especially when stock dividends or other corporate actions occur at the same time. For an ETF, check the fund’s distribution notice and the amount per unit. See <a href="../0056-intro/">how 0056 uses forecast yield</a>.</p>`,
 source:['TWSE · Ex-right and ex-dividend price data',ex]
},


{
 slug:'save-nt-1-million-taiwan',short:'Plan your first NT$1 million',label:'Everyday money',
 title:'How to save NT$1 million in Taiwan',
 desc:'Start with a sample monthly budget in Taiwan dollars. Compare three savings amounts, then try your own numbers.',
 diagram:[['shop','Take-home pay','NT$45,000'],['safe','Set aside','NT$5,000'],['clock','At 0%','200 months']],
 body:`<p>Imagine your monthly take-home pay is NT$45,000. Rent is NT$12,000, food and transport are NT$13,000, and other regular bills total NT$8,000. That leaves NT$12,000. These figures are a made-up budget, not estimates of typical costs in Taiwan.</p>
 <h2>Make space for the expenses that skip a month</h2><p>Suppose you reserve NT$4,000 each month for annual insurance, trips and repairs, and another NT$3,000 for emergencies. That leaves NT$5,000 for your million-dollar goal. If you send money abroad, include the actual amount debited in Taiwan dollars and any transfer fees.</p>
 <h2>How many deposits would it take?</h2>
 <table><thead><tr><th>Monthly</th><th>0%</th><th>3%</th><th>5%</th></tr></thead><tbody><tr><th>NT$3,000</th><td>334</td><td>243</td><td>210</td></tr><tr><th>NT$5,000</th><td>200</td><td>163</td><td>146</td></tr><tr><th>NT$10,000</th><td>100</td><td>90</td><td>84</td></tr></tbody></table>
 <p>Each cell counts monthly deposits, starting from zero. At NT$5,000 a month with no return, 200 deposits take 16 years and 8 months. At a hypothetical 3%, the model reaches the target in 13 years and 7 months.</p>
 <p>The model credits a constant annual rate divided by 12 before each month-end deposit. It excludes fees, taxes and inflation. The rates are examples, not deposit quotes or forecasts. Investments can lose value.</p>
 <h2>Try it in reverse</h2><p>In the <a href="../../#calculator">calculator</a>, choose “How much a month?” and enter 10 years at 0%. NT$1,000,000 divided by 120 is NT$8,333.33 recurring. Whole-dollar rounding matters here. NT$8,333 each month leaves you NT$40 short, while NT$8,334 leaves NT$80 extra.</p>`,
 source:['Slow Rich Notes · Interactive savings calculator','../../#calculator']
},
{
 slug:'taiwan-stock-market-trading-hours',short:'Check TWSE trading hours',label:'Market hours',
 title:'Taiwan stock market trading hours in Taipei time',
 desc:'When can you enter an order, and when can it actually trade? Check the regular and odd-lot schedules for TWSE stocks.',
 diagram:[['clock','Order entry','08:30'],['shop','Open','09:00'],['calendar','Close','13:30']],
 body:`<p>The regular TWSE stock session runs from <strong>09:00 to 13:30 Taipei time (UTC+8)</strong> on trading days. Regular orders can be entered from 08:30. An order confirmation before the opening auction does not mean a trade has taken place.</p>
 <h2>Choose the right session</h2>
 <table><thead><tr><th>Session</th><th>Order entry</th><th>Matching</th></tr></thead><tbody>
 <tr><th>Regular</th><td>08:30–13:30</td><td>09:00–13:30</td></tr>
 <tr><th>Intraday odd lot</th><td>09:00–13:30</td><td>From 09:10</td></tr>
 <tr><th>Late odd lot</th><td>13:40–14:30</td><td>At 14:30</td></tr>
 <tr><th>Fixed price</th><td>14:00–14:30</td><td>At 14:30</td></tr></tbody></table>
 <p>These are exchange windows under normal conditions. Brokers may have earlier cutoffs. After-hours fixed-price trading uses the closing price and is separate from the odd-lot auction. See the <a href="${odd}">TWSE odd-lot rules</a>.</p>
 <h2>Why is a 09:04 order still waiting?</h2><p>If your order is for 20 ordinary shares, check for 盤中零股 (intraday odd lot). The market can accept that order at 09:04, but its first scheduled match is at 09:10. Even then, a trade depends on your price and available orders on the other side.</p>
 <h2>Reading from abroad</h2><p>The regular session is 01:00–05:30 UTC. Add Taipei to your device’s world clock and check the local date. Your time difference can shift when your country changes clocks. Check the exchange holiday calendar and any special closure notices before planning around a weekday.</p>`,
 source:['TWSE · Trading mechanism and sessions',trading]
},
{
 slug:'taiwan-stock-market-glossary',short:'Translate a stock screen',label:'Bilingual glossary',
 title:'Taiwan stock market glossary: 15 Chinese terms in English',
 desc:'Look up the labels on a Taiwan stock quote, order ticket or dividend notice. Search in English or Traditional Chinese.',
 diagram:[['search','Quote','代號'],['swap','Execution','成交'],['yield','Dividend','股利']],
 body:`<p>You may see 委託 and 成交 on the same screen. The first means you sent an order. The second tells you whether shares actually changed hands. If you requested 20 shares and 成交 shows 8, check the remaining 12 before entering a second order.</p>
 <h2>Find a label</h2><label for="tw-query">Search the glossary</label>
 <input id="tw-query" type="search" placeholder="Try 零股, yield or 0050">
 <p id="tw-count" role="status"></p><dl class="tw-labels" id="tw-list">${glossary.map(([zh,en,tip])=>`<dt lang="zh-Hant">${zh}</dt><dd><strong>${en}.</strong> ${tip}</dd>`).join('')}</dl>
 <script src="../../../assets/en-glossary.js" defer></script>
 <h2>Practice with a real screen</h2><p>Open the <a href="../0050-intro/">0050 guide</a> to find the trading code and portfolio weights, or use the <a href="../taiwan-stock-dividends/">cash dividend walkthrough</a> to read an announcement. For more entries in Traditional Chinese, visit the <a href="../../../terms/">Chinese glossary</a>.</p>`,
 source:['TWSE · Trading terms and order types',trading]
}
];
