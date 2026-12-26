// Keep page text in reading order, including the cover and endpapers.
// 第 05 本／儲蓄目標與延遲滿足（企劃中）
// 兒童儲蓄目標、延遲滿足 繪本、存錢目標 學習單、壓歲錢存起來怎麼教
// 把紅包或零用錢放進「藍色口袋」後，要等多久才能實現大願望？陪孩子畫出儲蓄進度條，學會等一等。
const books = [
  {
    id:'three-pockets', no:'04', name:'慢慢的三個口袋', topic:'零用錢與金錢分配', schemaAbout:'過年紅包、壓歲錢、零用錢與金錢分配', pdf:'pockets', maxAge:6,
    title:'《慢慢的三個口袋》零用錢與紅包怎麼分？兒童理財繪本與免費學習單 PDF',
    intro:'叮噹！慢慢走一步，口袋就響一聲。三枚金幣擠在一起，一枚想買風車，一枚想存起來買腳踏車，還有一枚惦記著小兔子的生日。噓，聽聽看，誰又搶著說話了？',
    summary:'慢慢有了三枚亮晶晶的金幣，可是她只有一個口袋，金幣每天都在吵架！黃色口袋、藍色口袋、紅色口袋，她決定替三枚金幣各做一個家。原來每一枚金幣，都可以有自己的任務。',
    lesson:'小孩零用錢、壓歲錢怎麼教？用黃藍紅三個口袋，陪孩子學會花費、儲蓄與分享',
    together:'讀這本兒童理財繪本時，和孩子一起幫金幣分出「今天用、留給以後、和別人分享」三個家。不管是平時的零用錢分配，還是過年拿到紅包壓歲錢，都能直接套用書末的「三口袋貼紙標籤」和「紅包／零用錢分配學習單」，只要準備三個信封或罐子就能開始玩。',
    description:'陪 3–6 歲孩子讀《慢慢的三個口袋》，用風車、腳踏車和一朵花聊花費、儲蓄與分享。全書 34 頁可免費線上共讀，另有手機單頁版、親子跨頁版 PDF、口袋貼紙標籤與紅包／零用錢分配學習單。',
    guide:{
      title:'收到過年紅包或第一次給零用錢，陪孩子想想這筆錢可以做什麼',
      opening:'讀《慢慢的三個口袋》時，先讓孩子幫三枚金幣配音。一枚急著出門，一枚想再等等，還有一枚想送朋友禮物。問問孩子，哪一枚的心情跟你最像？',
      picture:26,alt:'慢慢鼓起腮幫子，幫小兔子把風車吹得轉呀轉。',caption:'「我來當風呀！」一支風車，兩個人也能一起玩。',
      parts:[
        [19,'黃、藍、紅，哪個口袋是你的？','請孩子找找太陽、月亮和愛心。太陽口袋裝今天想用的錢，月亮口袋留給以後的願望，愛心口袋留給想分享的人。','把一枚紙金幣放在孩子手心，問他「如果這枚金幣會說話，它想去哪裡？」讓他指給你看。'],
        [24,'只有一支風車，兩個人怎麼玩？','先別急著翻頁。慢慢想再買一支風車，可是明天要送小兔子的花怎麼辦？請孩子替她想個辦法。','翻到下一個跨頁，一個人拿風車，一個人當風。換你們試試看，輪流吹一口氣，看看誰能讓風車轉得久一點。'],
        [32,'收到紅包，先畫一個願望','準備三個信封，貼上書末的口袋標籤。請孩子在學習單上畫出想做的事，再用紙金幣試著分配壓歲錢或零用錢。','如果孩子把三枚都放進黃口袋，可以問「明天還想做什麼呢？」讓他自己決定要不要挪一枚。口袋可以留空，想法也可以改。']
      ],
      related:['family/storybooks/three-pockets/#download','下載口袋標籤和紅包分配學習單'],
      relatedMore:[['../../money-coloring-hongbao/','搭配《紅包怎麼處理》著色練習本']]
    },
    lead:'如果你也有三枚金幣呢？',hint:'挑一題聊聊，也可以請孩子畫給你看。',
    questions:['今天可以用一枚金幣，你會拿它做什麼？','慢慢想存錢買腳踏車。你的藍口袋裡，藏著什麼願望？','如果好朋友明天過生日，你想跟他分享什麼？'],
    marks:[[13,'找找金幣'],[19,'三個口袋'],[25,'一起玩風車']],
    extras:[[30,'共讀指南'],[31,'口袋標籤'],[32,'分配學習單']],
    game:'第四枚金幣，想住哪裡？',play:'請孩子用手指碰一碰金幣，帶它走到喜歡的口袋。換大人選一次，說說看，你們選的是同一個家嗎？',
    faq:[
      ['三個口袋一定要放一樣多的錢嗎？','不用。慢慢把三枚金幣分開放，因為她剛好有三個願望。孩子也可以把兩枚留給同一個願望，或讓一個口袋先空著。'],
      ['過年紅包（壓歲錢）應該全由爸媽收起來，還是讓孩子自己分？','不用二選一。大額壓歲錢可以先跟孩子說明，由爸媽代為存進孩子的專屬帳戶；再抽出一小筆（或換成零錢、紙金幣），讓孩子用三個口袋練習分配。這樣既不會亂花，也能讓孩子真正參與管理紅包。'],
      ['3–6 歲還不會算數，怎麼用三個口袋分壓歲錢？','不用照大人的 333 百分比算，也不必硬分三等份。印出「親子列印包」的口袋標籤貼在三個信封上，讓孩子用畫畫或紙金幣決定哪些給「今天想用的」、哪些留給「以後的願望」、哪些想「分享給別人」就好。'],
      ['分到「以後用（藍色口袋）」的壓歲錢，接下來要放哪裡？','小額可以先放在透明罐子或貼好標籤的信封裡，讓孩子看得到錢慢慢累積；如果過年收到的金額較大，爸媽可以參考「<a href="../../open-child-account/">幫小孩開證券戶</a>」或用「<a href="../../save-to-18/">存到 18 歲試算</a>」規劃長期存錢。','小額可以先放在透明罐子或貼好標籤的信封裡，讓孩子看得到錢慢慢累積；如果過年收到的金額較大，爸媽可以幫孩子開立專屬帳戶，或規劃長期定期存入，把每年的壓歲錢慢慢累積到 18 歲。'],
      ['只想印口袋標籤和學習單，要下載哪一份？','選「親子列印包」就好。第一頁是三個口袋的標籤和紙金幣，第二頁是紅包／零用錢分配學習單。請大人幫忙剪下標籤，貼在信封或罐子上。']
    ],
    end:'小恐龍和金幣在藍口袋裡睡著了，想要怪輕輕替牠們蓋好被子。'
  },
  {
    id:'atm', no:'03', name:'提款機，給我一百萬！', topic:'工作與收入', pdf:'atm', maxAge:6,
    title:'《提款機，給我一百萬！》錢從哪裡來？兒童理財繪本｜線上閱讀與 PDF',
    intro:'慢慢踮起腳尖，大喊「提款機，給我一百萬！」嗶！嗶！嗶！阿提吐出好長的明細表，把慢慢捲成了一顆壽司。可是，錢呢？',
    summary:'慢慢看上了一臺紅色玩具公車。媽媽只帶了買早餐的錢，她卻知道哪裡有錢！便利商店門口的提款機阿提一聽到「一百萬」，嚇得噴出一長串明細表，還伸出兩條小短腿。牠要帶慢慢去哪裡？',
    lesson:'錢從哪裡來？跟著阿提找找誰有好辦法',
    together:'從早餐店的蛋餅到裁縫店裡太長的褲腳，陪孩子看看大人上班時都幫了誰。讀完這本幼兒理財繪本，用三張玩具鈔票玩提款機，再聊聊慢慢的背包公車為什麼不收車錢。',
    description:'提款機裡的錢從哪裡來？《提款機，給我一百萬！》陪 3–6 歲孩子從早餐店、公車和裁縫店認識工作、薪水與存款。可免費線上閱讀 34 頁繪本，下載 PDF，跟著共讀指南玩提款機遊戲。',
    guide:{
      title:'錢從哪裡來？從提款機一路找回媽媽的裁縫店',
      opening:'「錢不夠，再去領就好啦！」如果孩子也這麼說，讀《提款機，給我一百萬！》時，先讓他猜猜阿提肚子裡藏著什麼。翻到那隻母雞，問問孩子，慢慢以為鈔票是怎麼來的？',
      picture:26,alt:'慢慢張開紅色背包，讓小恐龍當司機，載著媽媽的三顆毛線球。',caption:'哪位乘客坐在小恐龍旁邊？請孩子替背包公車報站。',
      parts:[
        [12,'為什麼按了提款機，不能想領多少就領多少？','媽媽領出來的是自己帳戶裡的存款。可以用兩隻手演給孩子看。一手握著三張紙鈔，當作銀行帳戶，另一手張開當錢包。請孩子幫媽媽領一張。','「錢包多了一張，哪裡少了一張？」把兩隻手靠在一起數一數。再請孩子把錢存回去，看看兩邊的數量怎麼變。'],
        [23,'媽媽幫客人改褲子，誰付她薪水？','翻回第 21 頁，看看小男孩的鞋子露出來多少。再看他跳過水窪的樣子。問孩子「如果褲腳還是那麼長，他跳得過去嗎？」','媽媽在裁縫店工作，幫客人把褲子改到合身。客人付修改費給店家，老闆每個月把薪水存進媽媽的帳戶。慢慢一路追問的那筆錢，原來跟一雙差點被褲腳絆住的小腳有關。'],
        [26,'幫別人解決問題，每次都會賺到錢嗎？','慢慢說「幫別人解決問題，就有機會賺到錢！」讀到「有機會」時，停一下。公車司機載阿公去市場，慢慢也開了一班車。這兩班車各載了誰？','媽媽問車錢多少，慢慢先邀她上車。可以接著問「如果有人幫你撿回滾走的毛線球，你會怎麼謝謝他？」讓孩子說說，沒有收錢的幫忙，給別人帶來了什麼。']
      ],
      related:['family/money-coloring-earn/','一起畫一畫，下載《錢從哪裡來》著色練習本']
    },
    lead:'今天有誰幫你想了個好辦法？',
    hint:'每次聽到「誰有好辦法？」就停一下，讓孩子搶在阿提前面回答。',
    marks:[[9,'一百萬！'],[15,'誰有好辦法'],[25,'背包公車']],
    game:'一百元跑去哪裡了？', play:'拿三張紙，各畫一顆星星，約好每張代表一百元。孩子當阿提，你當來領錢的客人。領走一張，再請孩子指給你看，帳戶裡還剩多少錢？換人當阿提，再玩一次。',
    questions:['阿姨的蛋餅一上桌，慢慢的肚子怎麼安靜了？','如果你是修車爺爺，會先看看腳踏車的哪裡？','讓你來開背包公車，你會載誰？要在哪裡停車？'],
    faq:[
      ['孩子還不會算一百元，也能玩提款機嗎？','可以。把每張玩具鈔票當成一顆星星，先讓孩子數三顆。領走一顆，看看哪邊剩兩顆、哪邊有一顆。先把錢的去向弄清楚，金額可以等孩子有興趣再談。'],
      ['怎麼跟孩子解釋上班和賺錢的關係？','挑一個孩子熟悉的人，從「他幫了誰」開始聊。阿公走不到那麼遠的市場，司機開車載他。司機替公車公司工作，公司付他薪水。再換孩子猜猜你上班時會幫誰。'],
      ['阿提每天幫忙領錢，也有薪水嗎？','故事裡的阿提會跑會跳，真的提款機是一臺機器，不領薪水。下次經過提款機，可以一起找找出鈔口和明細表出口，再猜猜看，機器沒鈔票或故障時，誰會來幫忙？']
    ],
    end:'小恐龍開著紙箱做的紅色公車，載著黃、藍、紅三顆毛線球。三隻小豬撲滿正在排隊等上車。'
  },
  {
    id:'i-want-it', no:'02', name:'可是，我好想要！', topic:'想要與需要', pdf:'want',
    title:'《可是，我好想要！》想要與需要繪本｜免費線上閱讀與 PDF',
    intro:'一枚金幣，一整車的想要怪。小恐龍、草莓冰淇淋、愛心氣球……如果只能選一樣，慢慢會把誰帶回家？',
    summary:'在一枚金幣市集裡，慢慢每說一次「我好想要」，就有一隻毛茸茸的想要怪冒出來。小恐龍、草莓冰淇淋、愛心氣球，樣樣都喜歡。正當想要怪搶著喊「選我！」，慢慢突然覺得好渴。她會先拿出金幣，還是摸摸口袋？',
    lesson:'逛街什麼都想買？陪孩子分辨想要和需要',
    together:'讀這本幼兒理財繪本時，和孩子找找慢慢的水壺，再問「如果是你，這枚金幣會怎麼用？」書末附「一枚金幣市集」遊戲和願望畫紙，讓孩子練習做選擇，也把願意等一等的東西畫下來。',
    description:'孩子逛街什麼都想買？《可是，我好想要！》是給 3–5 歲孩子的想要與需要繪本。跟著慢慢逛一枚金幣市集，練習做選擇。附親子對話、願望畫紙與完整 PDF，可線上閱讀。',
    guide:{
      title:'想要和需要怎麼分？從慢慢口袋裡的水壺說起',
      opening:'在一枚金幣市集，每樣東西都只賣一枚金幣。慢慢買得起冰淇淋，也買得起小恐龍，偏偏兩樣不能一起帶走。讀《可是，我好想要！》時，先別急著問「該買哪個」。等慢慢喊「停！」，請孩子跟著她摸摸喉嚨。',
      picture:17,alt:'慢慢坐在草地上，拿出口袋裡的紅色水壺喝水。',caption:'找到水壺了嗎？回到第 5 頁，看看它一路躲在哪裡。',
      parts:[
        [17,'口渴了，需要的是水，還是買一瓶水？','「需要」是眼前得先照顧的事，「想要」是很喜歡、可以想想何時再有的東西。慢慢需要喝水，手邊剛好有水壺。解了渴，她還是可以喜歡草莓冰淇淋。','換個情境問問孩子：「如果水壺空了呢？」一起找找附近有沒有飲水機，或想想要向誰求助。孩子也許會發現，就算不花這枚金幣，也有機會喝到水。'],
        [13,'孩子一直吵著買玩具，大人可以怎麼說？','想要怪搶著喊「選我」的時候，試著讓孩子替每一隻配音。輪到大人當想要怪，再請孩子幫忙想辦法。當孩子說「我兩個都要」，可以接著問「你想怎麼跟它們一起玩？」','「你很喜歡這隻恐龍，想帶牠回家陪你睡覺，對嗎？今天我們只買晚餐的菜。要不要把牠畫下來，星期六再一起看看？」'],
        [30,'用一張願望畫紙，練習等一等','書末有一張「下次再想想」願望畫紙。請孩子畫出想要的東西，大人在旁邊記下孩子的原話和約好再看的日子。對孩子來說，今天沒買，喜歡的心情也有地方放。','約好的那天，記得把畫拿出來。問問「你還想帶牠回家嗎？」再看一次不代表一定會買。孩子可以改變主意，也可以保留原來的願望。']
      ],
      related:['family/money-ledger/','有零用錢了？用兒童記帳表記下這週的選擇']
    },
    lead:'孩子每次出門都說「我好想要」嗎？',
    hint:'讀到「噗！」就停一下，讓孩子猜猜，下一隻想要怪會從哪裡冒出來。',
    marks:[[7,'小恐龍'],[13,'一車想要怪'],[21,'下次再想想']],
    game:'一枚金幣市集', play:'挑三件家裡的玩具，拿一張紙畫一枚大金幣。讓孩子先當老闆，你演一個什麼都想買的客人。再交換角色，看看孩子會怎麼選。',
    questions:['換成你推這台車，你會把哪一樣帶回家？','慢慢口渴時需要什麼？你在哪一頁就看見它了？','有沒有一樣東西，你也想先畫進小本子裡？'],
    faq:[
      ['孩子選了玩具，是不是就沒分清楚想要和需要？','先問他為什麼這樣選。慢慢喝完水，手上還有一枚金幣。她可以挑一樣喜歡的東西，也可以留到下次。孩子能說出自己怎麼選，比猜中大人心裡的答案更有意思。'],
      ['孩子一直吵著買東西，可以怎麼回應？','可以先說「你真的很喜歡它耶！」再說明今天能買什麼。如果今天不買，可以問孩子願不願意畫下來，約好哪一天一起再看。'],
      ['如何陪孩子練習等一等？','把書末的願望頁印下來，畫一樣今天想要的東西。隔天再看看，還是很想要、改變主意，都可以聊聊原因。']
    ],
    end:'小黃和小藍趴在蠟筆上睡著了。'
  },
  {
    id:'snowball', next:'atm', no:'01', name:'小雪球，滾呀滾！', topic:'累積與複利', pdf:'snowball',
    title:'《小雪球，滾呀滾！》給孩子的複利繪本｜免費線上閱讀與 PDF',
    intro:'噗！紅毛帽一戴，小雪球怎麼不見了？跟慢慢一起找一條長長的雪坡，看看小雪球要滾幾圈，才能露出笑臉。',
    summary:'慢慢把紅毛帽送給小雪球，帽沿卻把它整張臉都遮住了。小雪球想長大一點，好看見慢慢的笑臉。可是第一圈才滾完，雪就全飛走了！換到黏黏的雪地上，這次會有什麼不一樣？',
    lesson:'雪球怎麼越滾越大？從存錢聊到複利',
    together:'這本複利繪本把利息比作雪花。和孩子找找有藍點的雪花，看看它又牽住了誰。就像存錢時把利息留下來，下次連利息也能生出利息。書末的「雪花牽朋友」遊戲，只要紙和筆就能玩。',
    description:'怎麼跟孩子解釋複利？《小雪球，滾呀滾！》用紅毛帽和會牽手的雪花，陪 3–5 歲孩子看懂一點一滴的累積。附滾雪球親子遊戲、存錢例子與完整 PDF，可線上閱讀。',
    guide:{
      title:'怎麼跟孩子解釋複利？找找雪球上的藍點點',
      opening:'《小雪球，滾呀滾！》裡，小雪球只有一個心願。它想戴著慢慢送的紅毛帽，也想看見她的臉。第一次試戴，眼前一片黑。再滾幾圈，它看見了什麼？念到「鞋子！」時，不妨和孩子一起蹲下來，從小雪球的高度往上看。',
      picture:16,alt:'一朵有藍點的雪花伸出手，牽住了另一朵雪花。',caption:'第一朵雪花黏上來以後，誰又幫忙牽來了新朋友？',
      parts:[
        [11,'同樣滾一圈，為什麼有時候沒變大？','先請孩子吹一口氣，學學乾雪飛走的聲音。再看下一個跨頁，換成黏黏的雪，請孩子用一隻手握住你的手指。這一回，小雪球出發時，上一圈黏來的雪花還在。','如果孩子問「那要去哪裡滾？」就翻到小雪球望著山坡的那一幕，讓他用手指走一遍長坡和短坡。哪一條路能多滾幾圈？'],
        [16,'存錢和複利有什麼不同？','每星期往撲滿放一枚硬幣，錢變多了，因為你又存了一枚。如果錢存在會付利息的帳戶裡，把上次得到的利息也留下來，下次連這筆利息都能生出新的利息。這就是複利。','和孩子一起找有藍點的雪花。它第一次是被牽來的新朋友，下一圈卻伸手牽住了別人。試著用孩子的話說：「原來，新來的小幫手也會找幫手！」'],
        [29,'第二年怎麼多了 1 元利息？','假設存入 10,000 元，年利率固定為 1%，每年計息一次。第一年得到 100 元利息。若把利息領走，第二年仍用 10,000 元計息，又得到 100 元。','若把利息留在帳戶，第二年就用 10,100 元計息，得到 101 元。多出的 1 元來自第一年的利息，就像藍點點牽來的新朋友。這是簡化的計算示例，實際利率與計息方式依存款條件而定。']
      ],
      related:['learn/compound-interest/','延伸閱讀〈複利與時間的關係〉'],
      source:'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest'
    },
    lead:'怎麼讓孩子看見「一點點」的力量？',
    hint:'讀到「滾一圈，黏一點」，和孩子一起轉轉手腕，再用手指找找有藍點的雪花。',
    marks:[[7,'紅毛帽'],[15,'雪花牽手'],[21,'長長的坡']],
    game:'雪花牽朋友',play:'在紙上畫一朵雪花。第一圈，讓它牽一朵有藍點的新雪花。第二圈，讓每朵雪花各牽一個新朋友。請孩子指出來，哪一朵是藍點點牽來的？',
    questions:['小雪球第一次戴上紅毛帽，怎麼看不見慢慢了？','乾乾的雪和黏黏的雪，哪一種比較容易滾成球？','如果再滾一圈，哪一朵雪花也能牽新朋友？'],
    faq:[
      ['把零用錢放進撲滿，也會有複利嗎？','撲滿裡的硬幣不會自己生出利息。可以問孩子「今天多的那一枚，是誰放進去的？」再一起翻到藍點雪花牽手的那頁，比一比自己存進去的錢和利息有什麼不同。'],
      ['孩子還不會算數，能讀這本嗎？','可以先一起找紅毛帽、比一比雪球大小。等孩子想知道雪球怎麼長大，再玩書末的雪花牽朋友。'],
      ['雪球越滾越大，代表投資一定會賺錢嗎？','故事用雪花示範累積。實際投資報酬可能上升或下降，也可能虧損。']
    ],
    end:'慢慢戴上紅毛帽，從雪堆裡探出頭來。'
  }
];
const shelfBooks = [...books].sort((a,b)=>Number(a.no)-Number(b.no));
const library='family/storybooks/';
const libraryShare=books.find(b=>b.id==='snowball');
const pathFor=b=>library+b.id+'/';
const src=b=>'{R}'+pathFor(b)+'pages/p-01.jpg';
const cover=b=>`<img src="${src(b)}" width="960" height="960" alt="《${b.name}》封面">`;
const panel=(b,body)=>`<div class="edition ${b.id}">${body}</div>`;
const label=b=>`<div class="rubric">第 ${b.no} 本　／　${b.topic}</div>`;
const series='慢慢的理財繪本';
const age=b=>'3–'+(b.maxAge||5)+' 歲';
const common=b=>[
  ['幾歲可以開始親子共讀？',(b?'這本故事適合 '+age(b)+' 親子共讀。':'前兩本適合 3–5 歲，第三本《提款機，給我一百萬！》和第四本《慢慢的三個口袋》適合 3–6 歲。')+'先讓孩子看圖、模仿聲音，再用故事裡的情境聊聊錢，不必先認字或會算數。'],
  ['可以免費下載完整繪本 PDF 嗎？','可以。每本都有手機單頁版和親子跨頁版，直接下載就能離線閱讀，不用註冊或填寫信箱。']
];
const shelfFaq=[...common(),['第一次讀，該從哪本開始？','孩子好奇錢從哪裡來，可以先跟著阿提逛一圈。孩子逛街時常說「我好想要」，就從想要怪開始。對「一點點怎麼變多」好奇，可以先讀小雪球。想開始練習給零用錢，或準備教孩子怎麼分配過年紅包，可以先讀《慢慢的三個口袋》。'],
  ['過年紅包、壓歲錢也可以用這三個口袋來教嗎？','可以！《慢慢的三個口袋》雖然以日常金幣為故事起點，但背後的「花費、儲蓄、分享」三罐子理財法，非常適合用在 3–6 歲孩子的壓歲錢管理。家長可以下載書末的「紅包分配學習單」，陪孩子一起決定紅包要放進哪個口袋，不必一開始就規定平均分配，重點是讓孩子感覺「每一枚金幣都有自己的任務」。']
];
const faqBlock=items=>`<section class="book-faq"><h2>家長常問的問題</h2>${items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`;
const crumbs=b=>`<nav class="story-crumb" aria-label="所在位置"><a href="{R}family/">親子專區</a>　/　${b?`<a href="{R}${library}">原創繪本圖書館</a>　/　第 ${b.no} 本`:'原創繪本圖書館'}</nav>`;
function reader(b){
  const text=require('./story-'+b.id+'.json').slice();
  if(text.length!==34)throw Error('Missing pages for '+b.id);
  text[0]='封面　'+b.name;
  text[32]=b.end;
  const chapters=[[1,'封面'],[5,'故事開始'],...b.marks,[29,'動手玩'],...(b.extras||[[31,'共讀指南']]),[34,'封底']];
  return `<section class="read-zone" id="read" aria-label="線上閱讀">
    <noscript>請開啟 JavaScript 使用翻頁功能，或直接<a href="#download">下載完整 PDF</a>。</noscript>
    <div class="book-player" tabindex="0" data-book="${b.id}" role="group" aria-label="《${b.name}》翻頁閱讀">
      <div class="book-bar">
        <select aria-label="跳到指定段落"><option value="">跳頁</option>${chapters.map(([n,t])=>`<option value="${n}">${t}</option>`).join('')}</select>
        <span class="book-count" role="status"></span>
        <button class="expand" type="button">全螢幕</button>
      </div>
      <div class="paper-pages"></div>
      <div class="book-bar">
        <button class="prev" type="button">← 上一頁</button>
        <input type="range" min="1" max="${text.length}" value="1" aria-label="閱讀進度">
        <button class="next" type="button">下一頁 →</button>
      </div>
      <script type="application/json" class="page-text">${JSON.stringify(text).replace(/</g,'\\u003c')}</script>
    </div>
    <p class="player-tip">左右滑動或按方向鍵翻頁。閱讀進度只記在這個瀏覽器。</p>
    <dialog class="cinema" aria-label="全螢幕閱讀"></dialog>
  </section>`;
}
function downloads(b){
  const pdf=b.id==='snowball'?'{R}family/money-picture-books/snowball/snowball':b.pdf;
  const files=[['pages','手機單頁版'],['story','親子跨頁版']];
  const printable=b.id==='three-pockets';
  if(printable)files.push(['print','親子列印包']);
  return `<section class="book-download" id="download">
    <div><h2>把故事帶回家</h2><p>免費下載完整 PDF，離線也能讀。${printable?'繪本每份約 10 MB。親子列印包另附兩頁 A4，含口袋標籤、紙金幣和紅包／零用錢分配學習單。':'每份約 15 MB。'}</p></div>
    <div class="book-actions">${files.map(([k,t])=>`<a class="book-button" href="${pdf}-${k}.pdf" download="${b.name}-${t}.pdf">${t} ↓</a>`).join('')}</div>
  </section>`
}
const printLink=label=>`<a class="print-edition" href="{R}${library}snowball/buy/">${label} →</a>`;
function indexBody(){
  return `<div class="stories w">${crumbs()}
    <div class="shelf-title"><div class="rubric">${series}　／　3–6 歲親子共讀</div>
    <h1>理財繪本圖書館</h1><p>今晚，想聽哪個故事？四本原創理財故事書都能線上共讀，也能免費下載 PDF。</p>
    <div class="shelf-links">${printLink('《小雪球，滾呀滾！》實體書團購')}
      <a class="new-story" href="{R}${pathFor(shelfBooks.at(-1))}">新書《${shelfBooks.at(-1).name}》線上讀 →</a>
    </div></div>
    <h2 class="shelf-heading">慢慢的原創理財繪本</h2>
    <div class="book-shelf">${shelfBooks.map(b=>panel(b,`<a class="book-choice" href="{R}${pathFor(b)}">
      <div class="book-art">${cover(b)}</div>
      ${label(b)}<h3>${b.name}</h3>
      <p>${b.summary}</p>
      <h4>${b.lesson}</h4><p>${b.together}</p>
      <span>線上讀《${b.name}》 →</span></a>`)).join('')}</div>
    <aside class="family-invite">
      <h2>今天的繪本讀完了嗎？</h2>
      <p>慢慢每天還會帶回三個來自世界各地的新故事。有時候是動物，有時候是太空，有時候是你想也想不到的小發現。</p>
      <a href="https://listen.slowrichnotes.com/">和慢慢一起聽世界 →</a>
      <p><a href="{R}family/listen/">挑一篇兒童新聞來讀 →</a></p>
    </aside>
    <div class="story-more"><a href="{R}family/money-picture-books/">按年齡挑書，看看另外 6 本兒童理財繪本推薦 →</a></div>
    <section id="new-books" data-mailbox="library"></section>
    ${faqBlock(shelfFaq)}
  </div>`;
}
function guideBody({guide:g}){
  return `<article class="family-guide" id="guide" aria-labelledby="guide-title">
    <div class="rubric">給家長的共讀指南</div>
    <h2 id="guide-title">${g.title}</h2>
    <div class="guide-layout">
      <div><p>${g.opening}</p>
        ${g.parts.map(([n,title,first,second])=>`<h3>${title}</h3>
        <p>${first}</p><p>${second}</p>
        <a href="#read" data-leaf="${n}">一起翻到第 ${n} 頁 ↑</a>`).join('')}
        <div class="guide-links"><a href="{R}${g.related[0]}">${g.related[1]} →</a>
        ${(g.relatedMore||[]).map(([href,label])=>`<a href="${href}">${label} →</a>\n        `).join('')}${g.source?`<a href="${g.source}">複利定義參考 · Investor.gov</a>`:''}</div>
      </div>
      <figure><img loading="lazy" width="960" height="960" src="pages/p-${g.picture}.jpg" alt="${g.alt}">
      <figcaption>${g.caption}</figcaption></figure>
    </div>
  </article>`;
}
function detailBody(b){
  const other=b.next?books.find(v=>v.id===b.next):books[(books.indexOf(b)+1)%books.length];
  return `<div class="stories w">${crumbs(b)}
    ${panel(b,`<div class="book-lead">
      <div class="book-art">${cover(b)}</div>
      <div>${label(b)}<h1>${b.name}</h1>
      <div class="book-meta">${age(b)}親子共讀　·　全書 34 頁　·　免費</div>
      <p>${b.intro}</p>
      <div class="book-actions"><a class="book-button" href="#read" data-start>開始讀故事 ↓</a><a href="#download">下載 PDF</a><a href="#guide">共讀指南</a></div>${b.id==='snowball'?printLink('實體書團購與共讀群組'):''}</div>
    </div>`)}
    ${reader(b)}
    ${downloads(b)}
    <section id="new-books" data-mailbox="${b.id}"></section>
    ${guideBody(b)}
    <div class="read-together"><div><div class="rubric">陪孩子聊一聊</div><h2>${b.lead}</h2><p>${b.hint}</p>
    <ol>${b.questions.map(q=>`<li>${q}</li>`).join('')}</ol></div>
    <div class="book-game"><div class="rubric">親子遊戲</div><h2>${b.game}</h2><p>${b.play}</p>
    <a href="#read" data-game>翻到活動頁 ↑</a></div></div>
    ${faqBlock([...b.faq,...common(b)])}
    <a class="next-story" href="{R}${pathFor(other)}">${cover(other)}<span>下一本讀什麼？<strong>${other.name} →</strong>${other.topic}</span></a>
    <div class="story-credit">慢慢變有錢原創系列　·　圖文以 AI 輔助創作　·　<a href="{R}${library}">回繪本圖書館</a></div>
  </div>`;
}
module.exports=function({page,out,SITE_URL}){
  const url=p=>SITE_URL+'/'+p;
  const bookData=b=>({'@type':'Book','@id':url(pathFor(b))+'#book',name:b.name,url:url(pathFor(b)),
    image:url(pathFor(b))+'pages/p-01.jpg',inLanguage:'zh-Hant-TW',isAccessibleForFree:true,numberOfPages:34,
    author:{'@type':'Organization',name:'慢慢變有錢'},description:b.summary,about:b.topic,bookFormat:'https://schema.org/EBook',
    audience:{'@type':'PeopleAudience',suggestedMinAge:3,suggestedMaxAge:b.maxAge||5}});
  for(const b of [null,...books]){
    const p=b?pathFor(b):library;
    const faq=b?[...b.faq,...common(b)]:shelfFaq;
    const trail=[['','首頁'],['family/','親子理財'],[library,'原創繪本圖書館']];
    if(b)trail.push([p,b.name]);
    const bookLd=b?{...bookData(b),...(b.schemaAbout?{about:b.schemaAbout}:{})}:null;
    const jsonLd={'@context':'https://schema.org','@graph':[
      b?bookLd:{'@type':'CollectionPage',name:series,url:url(p),mainEntity:{'@type':'ItemList',itemListElement:shelfBooks.map((v,i)=>({'@type':'ListItem',position:i+1,item:bookData(v)}))}},
      {'@type':'BreadcrumbList',itemListElement:trail.map(([path,name],i)=>({'@type':'ListItem',position:i+1,item:url(path),name}))},
      {'@type':'FAQPage',mainEntity:faq.map(([name,text,plain])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text:plain||text}}))}
    ]};
    out.push(page({p,title:b?b.title:'兒童理財繪本圖書館｜3–6 歲零用錢與金錢教育・免費 PDF',
      desc:b?b.description:'適合 3–6 歲親子共讀的原創兒童理財繪本，從存錢、想要與需要、錢從哪裡來，到零用錢分配與紅包壓歲錢管理。提供線上閱讀、免費 PDF 下載及親子遊戲，陪孩子從故事中認識金錢。',
      image:'/'+pathFor(b||libraryShare)+'pages/p-01.jpg',noCta:true,cssVer:'12',jsonLd,
      extraHead:`<link rel="stylesheet" href="/family/storybooks/mailbox/mail.css"><script defer src="/family/storybooks/mailbox/mail.js"></script><link rel="stylesheet" href="${b?'../':''}books.css?v=${!b||b.id==='three-pockets'?7:5}">${b?'<script defer src="../reader.js?v=3"></script>':''}`,
      body:b?detailBody(b):indexBody()}));
  }
};
