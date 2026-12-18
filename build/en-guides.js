const investor='https://www.investor.gov/introduction-investing/investing-basics/';
module.exports=[
{
 slug:'before-you-invest-3-things',title:'Three things to do before you invest',short:'Get ready to invest',
 desc:'Work out how much cash to keep for emergencies, what your debt costs and when you’ll need the money.',
 diagram:[['safe','Cash reserve','3–6 months'],['yield','Debt','Check the rate'],['calendar','Your goal','Set a date']],
 body:`<p>Imagine your scooter breaks down the week the market falls. If all your savings are invested, a repair bill could force you to sell at a loss. A little preparation gives you more choices.</p>
 <h2>1. Set aside emergency cash</h2><p>Add up one month of essentials, including rent, groceries, utilities and transport. A common starting point for an emergency fund is three to six months of these expenses. If your income varies, you may want a larger cushion. Keep it somewhere you can access quickly.</p>
 <aside>With essential expenses of NT$25,000 a month, three months comes to NT$75,000. Six months comes to NT$150,000. If that feels daunting, start with the cost of one unexpected repair.</aside>
 <h2>2. Check the interest on your debt</h2><p>Look for the annual interest rate on each statement. Paying down an expensive revolving credit card balance saves you future interest. Investment returns are uncertain, so comparing them with a guaranteed borrowing cost can be misleading.</p>
 <h2>3. Give your money a deadline</h2><p>Write down a purpose, an amount and a date. If you need a rental deposit next year, a market downturn could leave little time to recover. A goal many years away gives you more time to ride out fluctuations.</p>
 <p>Try finishing this sentence before opening an investment account. “After setting aside cash for emergencies and debt payments, I can put NT$___ a month toward ___ by ___.”</p>`,
 source:['FINRA · Financial tips for new investors','https://syndication.finra.org/content/financial-tips-new-investors']
},
{
 slug:'what-is-a-stock',title:'What is a stock? Imagine a bubble tea shop',short:'Understand stocks',
 desc:'See what owning a share means, how dividends work and why even a busy shop can be a risky investment.',
 diagram:[['shop','One shop','100 shares'],['pie','Your share','1% stake'],['swap','Your return','Gain or loss']],
 body:`<p>Suppose a bubble tea shop in Taiwan divides ownership into 100 identical shares. You buy one. You now own 1% of the company that runs the shop. That small piece of ownership is what a share of stock represents.</p>
 <h2>How could you earn money?</h2><p>The shop might distribute some of its profits to shareholders as a dividend. Or it might keep the money to open a second location. A profitable business can choose to pay no dividend at all.</p>
 <aside>If the shop distributes NT$20,000 equally across its 100 shares, each share receives NT$200 before tax. Owning one share gives you a claim on that distribution, not 1% of every drink sold.</aside>
 <p>Another way to earn money is to sell your share for more than you paid. If you buy at NT$5,000 and sell at NT$5,800, the price gain is NT$800 before costs.</p>
 <h2>What could go wrong?</h2><p>A long queue outside the shop tells you little about rent, wages or the cost of ingredients. Rising costs can squeeze profits. Buyers may also lower the price they’re willing to pay if the second shop disappoints.</p>
 <p>If the company fails, shareholders can lose their entire investment. Before buying a share, ask yourself what the business sells, how it makes money and what could change that.</p>`,
 source:['Investor.gov · Stocks',investor+'investment-products/stocks']
},
{
 slug:'what-is-etf',title:'What is an ETF? A basket of investments',short:'Look inside an ETF',
 desc:'Learn how exchange-traded funds work, why the weight of each holding matters and how fund expenses affect returns.',
 diagram:[['fruit','The fruit','Individual stocks'],['basket','The basket','A stock ETF'],['pie','One share','Part of the fund']],
 body:`<p>At a fruit market, you can pick out individual apples and oranges or buy a basket someone has assembled. A stock exchange-traded fund (ETF) works a little like that basket. You buy shares in the fund, which holds investments on your behalf.</p>
 <h2>What’s inside the basket?</h2><p>Some ETFs track stock indexes. Others hold bonds or follow a different strategy. ETF shares trade on an exchange during market hours. Look up the fund’s holdings and their weights to see where your money goes.</p>
 <aside>Imagine a fund with 50 equally weighted companies. Each accounts for 2% of the fund. If one falls 50% and everything else stays flat, the fund loses about 1% before costs. If that company had a 30% weight, the same drop would cost the fund about 15%.</aside>
 <h2>What does it cost to hold?</h2><p>Funds deduct operating expenses from their assets. At a constant NT$100,000 balance, an annual expense ratio of 0.5% costs roughly NT$500. At 1.5%, the cost is roughly NT$1,500. Trading fees and the gap between buying and selling prices can add to that.</p>
 <h2>Three questions for the fund factsheet</h2><ul><li>Which market or index does the fund follow?</li><li>How much do its largest companies or industries account for?</li><li>What are its annual expenses, size and trading volume?</li></ul>
 <p>Owning many companies can reduce the impact of one business failing. The whole market can still fall together.</p>`,
 source:['Investor.gov · Exchange-traded funds',investor+'investment-products/mutual-funds-and-exchange-traded-2']
},
{
 slug:'dca-vs-lump-sum',title:'Dollar-cost averaging vs. lump-sum investing',short:'Choose a schedule',
 desc:'Compare investing NT$30,000 at once with spreading it over three months, and see how the price path changes the outcome.',
 diagram:[['safe','Available','NT$30,000'],['calendar','Gradually','3 × NT$10,000'],['clock','All at once','1 × NT$30,000']],
 body:`<p>You have NT$30,000 set aside for a long-term goal. Do you invest it today or divide it into three monthly purchases? Both approaches use the same amount of money. The difference is how long each dollar spends in the market.</p>
 <h2>A fixed amount each month</h2><p>Dollar-cost averaging means investing the same sum at regular intervals. With NT$10,000 a month, you buy more units when prices fall and fewer when prices rise.</p>
 <aside>Suppose the unit price is NT$100 in month one, NT$80 in month two and NT$125 in month three. You buy 100, 125 and 80 units respectively. That leaves you with 305 units before fees.</aside>
 <h2>One purchase today</h2><p>Invest the full NT$30,000 at NT$100 and you own 300 units from day one. In the example above, the monthly plan ends up with five more units. But change the prices to NT$100, NT$125 and NT$200. The monthly purchases now add up to just 230 units, while the lump sum still buys 300.</p>
 <h2>Which situation are you in?</h2><p>If the money arrives with each paycheck, a regular contribution can fit your cash flow. If you already have the full amount, think about how you would respond to a sudden drop right after investing and how long you can leave the money alone. Neither schedule guarantees a profit.</p>`,
 source:['Investor.gov · Dollar-cost averaging',investor+'glossary/dollar-cost-averaging']
},
{
 slug:'compound-interest',title:'How compound interest works over time',short:'Explore compounding',
 desc:'Follow NT$100,000 through 40 years of hypothetical growth and see what changes when earnings stay invested.',
 diagram:[['seed','Year 10','NT$179k'],['sapling','Year 20','NT$321k'],['tree','Year 40','NT$1.03m']],
 body:`<p>Imagine you start with NT$100,000 and earn 6% in the first year. You now have NT$106,000. Leave the earnings in place and another 6% earns NT$6,360 in year two. The extra NT$360 comes from earning a return on the first year’s earnings.</p>
 <h2>What happens if you leave it alone?</h2><p>Here’s a hypothetical investment earning a steady 6% a year, compounded annually, with no additional deposits, taxes or fees. Values are rounded to the nearest Taiwan dollar.</p>
 <table><thead><tr><th>Years</th><th>With compounding</th><th>Simple interest</th></tr></thead><tbody>${[10,20,30,40].map(y=>`<tr><td>${y}</td><td>${Math.round(100000*1.06**y).toLocaleString('en-US')}</td><td>${(100000+6000*y).toLocaleString('en-US')}</td></tr>`).join('')}</tbody></table>
 <aside>Simple interest adds NT$6,000 each year. With compounding, the account earns about NT$221,000 in the first 20 years and another NT$708,000 over the next 20 years.</aside>
 <h2>Try a different starting point</h2><p>The formula here is NT$100,000 × 1.06 raised to the number of years. Real returns vary and losses are possible. The homepage calculator explores a different question. What if you start at zero, make monthly contributions and compound monthly?</p>`,
 source:['Investor.gov · Compound interest',investor+'glossary/compound-interest']
}
];
