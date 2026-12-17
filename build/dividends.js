const fs=require('fs'),path=require('path');
module.exports=({page,out})=>out.push(page({p:'dividends/',title:'生生不息情報站',desc:'台股預估股利與 5%、6%、7% 殖利率目標價，附信心度與公式失真警示。',noCta:true,extraHead:'<link rel="stylesheet" href="style.css">',body:fs.readFileSync(path.join(__dirname,'dividends-body.html'),'utf8')}));
