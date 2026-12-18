const {art}=require('./home-art');
// Each row is a short visual reading guide for one existing article.
const guides={
 'before-you-invest-3-things':['投資前，先把錢分清楚','safe 預備金 留給突發支出','yield 高利負債 先算利息','calendar 投資目標 寫下期限'],
 '10-terms-for-financial-news':['讀新聞，先認出這三種數字','chart 市值 公司有多大','search 本益比 股價與獲利','yield 殖利率 股利與股價'],
 'dca-vs-lump-sum':['同樣 3 萬元，怎麼投入？','safe 手上資金 3萬元','calendar 定期定額 每月1萬×3次','clock 單筆投入 一次3萬元','compare'],
 'what-is-a-stock':['用一間飲料店看懂股票','shop 飲料店 分成100股','pie 持有1股 占公司1%','swap 經營結果 可能賺也可能賠'],
 'compound-interest':['假設投入 10 萬元，每年複利 6%','seed 第10年 約17.9萬','sapling 第20年 約32.1萬','tree 第40年 約102.9萬','grow'],
 '5-beginner-mistakes':['下單前，先停下來問三件事','search 消息 來源可靠嗎？','safe 資金 是生活費嗎？','pie 持股 太集中了嗎？'],
 'what-is-etf':['把 ETF 想成一籃水果','fruit 不同水果 多家公司的股票','basket 裝成一籃 組成股票型ETF','pie 買一份 持有一部分','basket'],
 'open-brokerage-account':['開戶流程速覽','search 比較券商 看服務和費用','book 準備證件 申請開戶','safe 交割帳戶 確認款項'],
 '5-questions-before-investing':['先幫這筆錢做個檢查','calendar 用錢時間 何時會用到？','chart 波動 跌多少能承受？','book 理解程度 說得出買什麼？'],
 'twd-fx-outflow':['同樣換 100 美元，台幣差多少？','swap 假設匯率 1美元兌30元','safe 換100美元 需要3000元','chart 若改為32元 多付200元'],
 'national-security-fund-what':['看到護盤消息，分清三件事','book 授權 可以動用','safe 資金上限 最多能用多少','chart 實際進場 看執行紀錄'],
 'berkshire-q3-buyback':['讀懂回購消息','safe 公司現金 可用多少錢','swap 買回股票 花了多少錢','calendar 期間 單季或累計'],
 '0050-intro':['看懂 0050 的組成','book 臺灣50指數 選股規則','basket 成分股 有哪些公司','pie 持股權重 各占多少'],
 '0056-intro':['看懂高股息 ETF','search 選股 看指數規則','pie 比重 看持股分布','calendar 配息 看每次公告'],
 'etf-rebalance-1201':['從指數審核到 ETF 換股','calendar 定期審核 檢查資格','book 名單公布 誰加入或退出','swap 調整持股 追蹤新名單'],
 'us-23h-trading':['想在新時段交易，先查三件事','clock 交易所 何時開盤','book 券商 支援哪些時段','chart 市場 成交量與價差'],
 'pe-english':['本益比怎麼算？假設這家公司…','chart 每股股價 100元','book 每股盈餘 5元','search 本益比 20倍','divide'],
 'ai-cds-1127':['追蹤資料中心的資金風險','shop 誰承租 誰付租金','book 誰擔保 誰扛風險','safe 殘值支持 到期誰負責'],
 'bottom-signals-1123':['看反彈，也看另外兩個訊號','chart 價格 低點守住嗎？','swap 成交量 買賣有多熱？','search 籌碼 誰在買賣？'],
 'tw-drop-1120':['同一段跌勢，選對比較基準','calendar 區間 一天或一週','chart 跌點 少了幾點','yield 跌幅 占起點幾％'],
 'nvda-earnings':['一張財報，分三格看','shop 營收 賣了多少','safe 獲利 賺了多少','search 財測 預期未來表現'],
 'jensen-petition':['把連署和公司決策分開看','book 連署 訴求是什麼','search 權限 誰能決定','calendar 進度 有正式決議嗎'],
 'culper-nvda':['拆解一份放空報告','book 主張 作者怎麼說','search 證據 來源可核對嗎','swap 立場 有什麼利害關係'],
 'nvda-jensen':['總部消息，誰說了什麼？','shop 地方政府 公開說法','search 產業觀察 外部推測','book 公司公告 確認進度'],
 'ai-offbalance-compute':['讀財報時，別漏看附註','book 資產負債表 已列帳的負債','calendar 合約承諾 未來要付的錢','search 來源 公告或媒體估算'],
 'tsmc-dividend-9':['從公告到領息','book 公司公告 每股配多少','calendar 除息 參考價調整','safe 發放日 股利入帳'],
 'us-stocks-1109':['為何指數和個股不同步？','basket 整體指數 一籃股票','pie 權重 各股影響不同','chart 個股 有漲也有跌'],
 'tw-stocks-1109-rally':['行情和外資動向分開看','chart 大盤 指數漲跌','swap 外資現貨 買賣超金額','book 期貨 淨部位口數'],
 'ai-ban-superintelligence':['法案新聞，先辨認進度','book 提案 寫了什麼','search 審議 目前到哪裡','calendar 生效 是否已通過'],
 'margin-balance-english':['融資餘額怎麼變？','safe 原本借款 例：10萬元','swap 償還 例：3萬元','book 剩餘借款 7萬元','minus'],
 'default-settlement-what':['成交後，確認交割三件事','book 成交通知 應付多少','calendar 交割期限 何時扣款','safe 帳戶餘額 款項是否足夠'],
 'tw-stocks-7th-biggest-drop':['同樣跌 100 點，跌幅一樣嗎？','chart 假設跌點 100點','yield 從1萬點跌 跌1%','yield 從2萬點跌 跌0.5%','compare'],
 'three-institutions-who':['三大法人是誰？','swap 外資 境外資金','basket 投信 管理基金','shop 自營商 券商自有資金'],
 'constituents-english':['成分股的檔數和權重','basket 整個組合 假設100萬元','safe 其中一檔 持有30萬元','pie 這檔權重 占30%'],
 'dividend-yield-english':['現金殖利率試算','safe 每股股利 2元','chart 每股股價 50元','yield 殖利率 4%','divide'],
 'intel-guidance-earnings':['財報公布後，市場在比什麼？','book 財報 上季成績','calendar 財測 公司預估','search 市場預期 大家原先怎麼想'],
 'investor-conference-english':['法說會筆記，分三欄記','book 過去 財報數字','shop 現在 營運狀況','calendar 未來 展望與假設'],
 'pullback-correction-bear':['先算從高點回落多少','chart 假設高點 100元','search 目前價格 90元','yield 回落幅度 10%'],
 'margin-call-what':['融資遇到下跌時','chart 股價下跌 擔保品縮水','yield 維持率 可能跟著下降','book 追繳通知 確認補繳期限'],
 'binance-hack-freeze':['分清三種不同的金額','search 鏈上追蹤 外部估算','book 官方說明 已確認金額','safe 資金狀態 已凍結多少'],
 'mortgage-secret-markup':['房貸利率怎麼組成？假設…','chart 基準利率 1.5%','book 銀行加碼 0.8%','yield 合計年利率 2.3%','plus'],
 'ant-half-nvidia':['比較估值，先對齊時間點','safe 私募 融資時的估值','book 路演 上市前的預期','chart 交易後 收盤市值'],
 'cash-10k-to-50k':['一萬元變五萬元的試算條件','seed 起點 1萬元','calendar 中間條件 報酬率與時間','tree 目標 5萬元'],
 'line-phone-deadline':['整理帳號前先核對','search 登入方式 目前綁定什麼','book 官方公告 適用條件','calendar 期限 核對日期與時區'],
 'etf-split':['假設 1 拆 8，總值怎麼變？','pie 分割前 1份×80元','swap 分割後 8份×10元','safe 兩者總額 都是80元'],
 'salary-split':['把薪水分成三個用途','shop 現在 日常生活','safe 備用 突發支出','seed 未來 長期目標'],
 'download-bots':['把工作交給工具的三步驟','book 寫下流程 拆成小任務','swap 交給工具 重複執行','search 自己檢查 核對結果'],
 'oil-100':['油價怎麼影響生活？','swap 能源成本 運輸與生產','shop 商品價格 成本可能轉嫁','safe 家庭預算 同樣錢能買多少'],
 'open-child-account':['幫孩子開戶前','book 身分資料 備妥證件','shop 申請方式 詢問券商','safe 交割帳戶 核對戶名'],
 'etf-types':['幫孩子存股，先看這三點','seed 理財目標 成長或現金流','swap 股息用途 要再投入嗎？','pie 持有內容 成分與費用']
};
const fruit='<circle cx="24" cy="37" r="15" fill="#ff9783"/><circle cx="53" cy="33" r="16" fill="#ffca55"/><circle cx="40" cy="46" r="15" fill="#96d98e"/><path d="M24 23q-1-12-12-12 0 12 12 12m29-6q1-12 13-10-3 11-13 10" fill="#4dc6a5"/>';
const tree='<path d="M40 65V37m0 9 10-9M40 51 28 38" stroke-width="5" stroke="#965127"/>';
const pics={
 fruit, basket:fruit+'<path fill="#ffc65b" d="M6 40h68L63 68H17Z"/><path d="M12 50h56M25 41l5 27m25-27-5 27M40 41v27"/>',
 shop:'<path fill="#fff" d="M12 27h56v42H12Z"/><path fill="#a6dcff" d="M19 42h16v27H19Zm24 0h18v16H43Z"/><path fill="#ffcd61" d="M6 26 14 9h52l8 17q-7 15-17 4-7 10-17 0-9 10-17 0-9 11-17-4Z"/><path d="M6 26h68M27 9l-4 17m17-17v17M53 9l4 17"/>',
 seed:'<path d="M40 64V39m0 11Q19 51 16 32q20-2 24 18Zm0-9q2-21 24-22-1 21-24 22Z" fill="#75dcae"/>',
 sapling:'<path d="M40 65V23M40 49Q17 51 12 29q26 0 28 20Zm0-13q2-24 26-23-2 23-26 23Zm0 20q8-19 27-12-6 19-27 12Z" fill="#69d7ad"/>',
 tree:'<path fill="#51ca9a" d="M21 51Q-1 43 14 24 18 8 32 11 51-3 61 19 84 31 66 49 54 60 21 51Z"/>'+tree+'<g fill="#ffcb55"><circle cx="27" cy="27" r="5"/><circle cx="48" cy="19" r="5"/><circle cx="58" cy="36" r="5"/></g>'
};
function draw(k){
 if(!pics[k])return art(k);
 return `<svg viewBox="0 0 80 80" aria-hidden="true" stroke="#183461" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6" fill="none">${pics[k]}${['tree','seed','sapling'].includes(k)?'<path d="M13 68q27-12 54 0Z" fill="#ffcc67"/>':''}</svg>`;
}
module.exports=function readingFigure(path){
 const guide=guides[path.split('/')[1]];
 if(!guide)return '';
 const [title,...rows]=guide;
 const type=rows[3];
 const operators={minus:['−','＝'],divide:['÷','＝'],plus:['＋','＝'],compare:['→','或'],grow:['→','→'],basket:['→','→']};
 const parts=rows.slice(0,3).map((row,i)=>{
   const [key,label,value]=row.split(' ');
   const join=operators[type]?.[i];
   return `<div>${draw(key)}<span>${label}</span><strong>${value}</strong>${join?`<b class="fig-op">${join}</b>`:''}</div>`;
 }).join('');
 const caption=type==='grow'?'假設報酬每年再投入，未扣除稅費。實際報酬會波動。':type==='basket'?'水果代表不同股票。各檔比重不同，仍有虧損風險。':'';
 return `<figure class="reading-figure"><figcaption>${title}</figcaption><div class="fig-steps">${parts}</div>${caption?`<small>${caption}</small>`:''}</figure>`;
};

module.exports.draw=draw;
