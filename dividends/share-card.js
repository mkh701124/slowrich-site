(() => {
  const CARD_W = 1080;
  const CARD_H = 1350;
  const SERIF = '"Noto Serif TC","Songti TC","PMingLiU","Noto Serif CJK TC",Georgia,serif';
  const SANS = '"Noto Sans TC",-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';
  const PAPER = '#fcf9ef';
  const CARD = '#fffef9';
  const FOREST = '#174f40';
  const INK = '#1e372f';
  const MUT = '#52645b';
  const LINE = '#d1d9c9';
  const RUST = '#974328';
  const RESULT = '#edf3e9';
  const TALK = '#eaf0e0';
  const FOOT = '#193f34';
  const FOOT_INK = '#fffaf0';
  const FOOT_ACC = '#f6e7c6';
  const DISCLAIMER = '預估股利依公式自動運算，實際以公司公告為準；還原價是假設殖利率回到近 5 年平均的試算，不是預測，也不是買賣建議喔。';
  const DISCLAIMER_BOLD = '僅供教育參考・非投資建議。';

  const dialog = document.getElementById('shareCard');
  const canvas = document.getElementById('shareCardCanvas');
  const image = document.getElementById('shareCardImage');
  const statusEl = document.getElementById('shareCardStatus');
  const downloadBtn = document.getElementById('shareCardDownload');
  const shareBtn = document.getElementById('shareCardShare');
  const closeBtn = dialog?.querySelector('.share-card-close');
  if (!dialog || !canvas || !image || !downloadBtn || !shareBtn) return;

  let currentBlob = null;
  let currentUrl = '';
  let currentFile = null;
  let currentName = '';
  let portraitImage = null;
  let fontsReady = null;

  function snapshotDate(priceAsOf) {
    const match = String(priceAsOf || '').match(/\d{4}-\d{2}-\d{2}/);
    return match ? match[0] : '';
  }

  function trimNum(value) {
    return Number.isFinite(value) ? String(Number(value)) : '';
  }

  function metric(value, unit) {
    return Number.isFinite(value) ? value.toFixed(2) + unit : '未查到';
  }

  function isDistorted(stock) {
    return (stock.confidence_note || '').startsWith('⚠️公式失真警示');
  }

  function comparisonBlocked(stock) {
    return isDistorted(stock) || stock.avg_yield_5y === 0;
  }

  function formatGap(dist) {
    if (!Number.isFinite(dist)) return '—';
    if (dist > 0) return '+' + dist + '%';
    if (dist < 0) return '−' + Math.abs(dist) + '%';
    return '0%';
  }

  function gapNote(stock, threshold, target, dist) {
    if (!target || dist === null) return '無法估算目標價';
    if (dist === 0) return `現價接近 ${threshold}% 目標價`;
    const priceText = trimNum(target) + ' 元';
    return stock.price < target
      ? `現價低於 ${threshold}% 目標價 ${priceText}`
      : `現價高於 ${threshold}% 目標價 ${priceText}`;
  }

  function cardModel(stock, threshold, priceAsOf) {
    const target = stock['target_' + threshold + 'pct'];
    const usableTarget = target ? target : null;
    const dist = usableTarget ? Math.round((stock.price - usableTarget) / usableTarget * 1000) / 10 : null;
    const blocked = comparisonBlocked(stock);
    const date = snapshotDate(priceAsOf);
    const years = '2022–2026 年平均';
    return {
      name: stock.name,
      code: stock.code,
      threshold,
      date,
      snapshot: date ? date + ' 收盤快照' : '收盤快照',
      priceNote: priceAsOf || (date ? date + ' 收盤' : '收盤快照'),
      footerMeta: date ? `價格基準 ${date} 收盤 · 非即時報價` : '價格基準 收盤快照 · 非即時報價',
      distorted: isDistorted(stock),
      price: Number.isFinite(stock.price) ? trimNum(stock.price) : '—',
      yield: Number.isFinite(stock.yield_mid) ? trimNum(stock.yield_mid) : '—',
      gap: Number.isFinite(dist) ? formatGap(dist).replace('%', '') : '—',
      gapUnit: Number.isFinite(dist) ? '%' : '',
      gapNote: gapNote(stock, threshold, usableTarget, dist),
      divRange: Number.isFinite(stock.div_low) && Number.isFinite(stock.div_high)
        ? `${trimNum(stock.div_low)}–${trimNum(stock.div_high)}`
        : '—',
      divMid: Number.isFinite(stock.div_mid) ? `中值 ${trimNum(stock.div_mid)} 元` : '中值 —',
      avgYield: Number.isFinite(stock.avg_yield_5y) ? metric(stock.avg_yield_5y, '') : '未查到',
      avgYears: years,
      implied: blocked ? '不適用' : (Number.isFinite(stock.implied_price) ? metric(stock.implied_price, '') : '未查到'),
      impliedUnit: blocked || !Number.isFinite(stock.implied_price) ? '' : '元',
      target: usableTarget ? trimNum(usableTarget) : '—',
      targetUnit: usableTarget ? '元' : '',
      pe: Number.isFinite(stock.pe) ? metric(stock.pe, '') : '未查到',
      peUnit: Number.isFinite(stock.pe) ? '倍' : '',
      peer: Number.isFinite(stock.peer_pe) ? `同業中位數 ${metric(stock.peer_pe, ' 倍')}` : '同業中位數 未查到',
      confidence: stock.confidence || '—',
      deviation: blocked ? '偏離度 不適用' : `偏離度 ${metric(stock.yield_gap_pct, '%')}`,
      filename: `slowrich-${stock.code}-${threshold}pct.png`
    };
  }

  function ensureFonts() {
    if (fontsReady) return fontsReady;
    fontsReady = (async () => {
      if (!document.getElementById('share-card-serif')) {
        const link = document.createElement('link');
        link.id = 'share-card-serif';
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@600;700&display=swap';
        document.head.appendChild(link);
        await new Promise(resolve => {
          link.onload = resolve;
          link.onerror = resolve;
          setTimeout(resolve, 2500);
        });
      }
      if (!document.fonts) return;
      await Promise.allSettled([
        document.fonts.load(`700 88px ${SERIF}`),
        document.fonts.load(`700 42px ${SERIF}`),
        document.fonts.load(`700 78px ${SERIF}`),
        document.fonts.load(`italic 22px Georgia, serif`),
        document.fonts.load(`700 30px ${SANS}`),
        document.fonts.load(`500 25px ${SANS}`),
        document.fonts.ready
      ]);
    })();
    return fontsReady;
  }

  async function loadPortrait() {
    if (portraitImage) return portraitImage;
    const response = await fetch('../assets/portrait.svg');
    if (!response.ok) throw new Error('portrait');
    const svg = (await response.text()).replace('<svg ', '<svg width="220" height="220" ');
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const img = new Image();
    img.src = url;
    await img.decode();
    portraitImage = img;
    return img;
  }

  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxWidth) {
    const chars = [...text];
    const lines = [];
    let line = '';
    for (const ch of chars) {
      const next = line + ch;
      if (line && ctx.measureText(next).width > maxWidth) {
        lines.push(line);
        line = ch;
      } else line = next;
    }
    if (line) lines.push(line);
    return lines;
  }

  function fitFont(ctx, text, family, weight, start, min, maxWidth) {
    let size = start;
    while (size > min) {
      ctx.font = `${weight} ${size}px ${family}`;
      if (ctx.measureText(text).width <= maxWidth) break;
      size -= 2;
    }
    ctx.font = `${weight} ${size}px ${family}`;
    return size;
  }

  function drawTracked(ctx, text, x, y, tracking, align) {
    const chars = [...text];
    const widths = chars.map(ch => ctx.measureText(ch).width);
    const total = widths.reduce((sum, w) => sum + w, 0) + tracking * Math.max(0, chars.length - 1);
    let cursor = align === 'right' ? x - total : align === 'center' ? x - total / 2 : x;
    chars.forEach((ch, i) => {
      ctx.fillText(ch, cursor, y);
      cursor += widths[i] + tracking;
    });
    return total;
  }

  function drawValue(ctx, value, unit, x, y, valueSize, unitSize, color, maxWidth, align) {
    const missing = value === '—' || value === '不適用' || value === '未查到';
    const family = missing ? SANS : SERIF;
    const weight = missing ? 700 : 700;
    let size = fitFont(ctx, value + (unit || ''), family, weight, valueSize, Math.max(28, valueSize - 28), maxWidth - (unit ? unitSize + 10 : 0));
    ctx.fillStyle = missing ? MUT : color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const valueWidth = ctx.measureText(value).width;
    ctx.font = `700 ${unitSize}px ${SANS}`;
    const unitWidth = unit ? ctx.measureText(unit).width + 8 : 0;
    const total = valueWidth + unitWidth;
    let left = align === 'right' ? x - total : x;
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.fillStyle = missing ? MUT : color;
    ctx.fillText(value, left, y);
    if (unit) {
      ctx.font = `700 ${unitSize}px ${SANS}`;
      ctx.fillStyle = missing ? MUT : INK;
      ctx.fillText(unit, left + valueWidth + 8, y);
    }
    return size;
  }

  async function drawCard(model) {
    await ensureFonts();
    const portrait = await loadPortrait();
    canvas.width = CARD_W;
    canvas.height = CARD_H;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    const left = 72;
    const right = CARD_W - 72;
    const contentW = right - left;

    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = FOREST;
    ctx.font = `700 42px ${SERIF}`;
    ctx.fillText('慢慢變有錢', left, 86);
    const logoW = ctx.measureText('慢慢變有錢').width;
    ctx.fillStyle = RUST;
    ctx.fillText('。', left + logoW, 86);
    ctx.fillStyle = FOREST;
    ctx.font = 'italic 22px Georgia, serif';
    drawTracked(ctx, 'Slow Rich Notes', left, 118, 2.4, 'left');

    ctx.fillStyle = RUST;
    ctx.font = `700 26px ${SANS}`;
    drawTracked(ctx, '跟著股息找價差', right, 78, 3.4, 'right');
    ctx.fillStyle = MUT;
    ctx.font = `400 22px ${SANS}`;
    ctx.textAlign = 'right';
    ctx.fillText(model.snapshot, right, 112);
    ctx.textAlign = 'left';

    ctx.strokeStyle = FOREST;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, 140);
    ctx.lineTo(right, 140);
    ctx.stroke();

    ctx.fillStyle = RUST;
    ctx.font = `600 24px ${SANS}`;
    ctx.fillText('個股預估摘要', left, 196);
    ctx.fillStyle = INK;
    ctx.font = `700 88px ${SERIF}`;
    ctx.fillText(model.name, left, 286);
    const nameW = ctx.measureText(model.name).width;
    ctx.fillStyle = FOREST;
    ctx.font = `700 60px ${SERIF}`;
    ctx.fillText(model.code, left + nameW + 18, 286);
    ctx.fillStyle = MUT;
    ctx.font = `400 27px ${SANS}`;
    ctx.fillText('用近 5 年殖利率與配發紀錄，算一次這檔股票的股息空間。', left, 328);
    if (model.distorted) {
      ctx.fillStyle = RUST;
      ctx.font = `700 22px ${SANS}`;
      ctx.fillText('公式失真警示：預估數字僅供對照，不可直接採信。', left, 360);
    }

    const resultTop = model.distorted ? 384 : 360;
    const resultH = 188;
    roundRect(ctx, left, resultTop, contentW, resultH, 12);
    ctx.fillStyle = RESULT;
    ctx.fill();

    const cols = [1, 1, 1.25];
    const colSum = 3.25;
    const colW = cols.map(n => contentW * n / colSum);
    const labels = ['現價', '預估殖利率', `現價與 ${model.threshold}% 目標價差`];
    const values = [
      { value: model.price, unit: model.price === '—' ? '' : '元', color: INK },
      { value: model.yield, unit: model.yield === '—' ? '' : '%', color: INK },
      { value: model.gap, unit: '', color: FOREST }
    ];
    const notes = [model.priceNote, '預估股利中值 ÷ 現價', model.gapNote];
    let colX = left;
    for (let i = 0; i < 3; i++) {
      if (i) {
        ctx.strokeStyle = '#c9d6c4';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(colX, resultTop + 22);
        ctx.lineTo(colX, resultTop + resultH - 22);
        ctx.stroke();
      }
      const pad = 36;
      const innerW = colW[i] - pad * 2;
      ctx.fillStyle = MUT;
      ctx.font = `700 25px ${SANS}`;
      ctx.fillText(labels[i], colX + pad, resultTop + 50);
      const valueY = resultTop + 128;
      if (i < 2) drawValue(ctx, values[i].value, values[i].unit, colX + pad, valueY, 78, 30, values[i].color, innerW, 'left');
      else drawValue(ctx, model.gap, model.gapUnit, colX + pad, valueY, 78, 30, FOREST, innerW, 'left');
      ctx.fillStyle = MUT;
      ctx.font = `400 21px ${SANS}`;
      const note = notes[i];
      const noteSize = fitFont(ctx, note, SANS, 400, 21, 16, innerW);
      ctx.font = `400 ${noteSize}px ${SANS}`;
      ctx.fillStyle = MUT;
      ctx.fillText(note, colX + pad, resultTop + 164);
      colX += colW[i];
    }

    const footerTop = CARD_H - 88;
    const talkH = 176;
    const talkTop = footerTop - 28 - talkH;
    const tableTop = resultTop + resultH + 28;
    const tableH = talkTop - 24 - tableTop;
    roundRect(ctx, left, tableTop, contentW, tableH, 12);
    ctx.fillStyle = CARD;
    ctx.fill();
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 1;
    ctx.stroke();
    const midX = left + contentW / 2;
    ctx.beginPath();
    ctx.moveTo(midX, tableTop + 10);
    ctx.lineTo(midX, tableTop + tableH - 10);
    ctx.stroke();

    const rows = [
      [
        { k: '預估股利區間', sub: model.divMid, v: model.divRange, unit: model.divRange === '—' ? '' : '元' },
        { k: '近 5 年平均殖利率', sub: model.avgYears, v: model.avgYield, unit: model.avgYield === '未查到' ? '' : '%' }
      ],
      [
        { k: '還原價', sub: '假設殖利率回到近 5 年平均', v: model.implied, unit: model.impliedUnit },
        { k: `${model.threshold}% 目標價`, sub: `預估股利 ÷ ${model.threshold}%`, v: model.target, unit: model.targetUnit }
      ],
      [
        { k: '本益比 vs 同業', sub: '同市場、同產業', v: model.pe, unit: model.peUnit, peer: model.peer },
        { k: '信心度', sub: model.deviation, v: model.confidence, unit: '', serifValue: true }
      ]
    ];
    const rowH = tableH / 3;
    rows.forEach((pair, rowIndex) => {
      const y = tableTop + rowIndex * rowH;
      if (rowIndex) {
        ctx.strokeStyle = LINE;
        ctx.beginPath();
        ctx.moveTo(left + 36, y);
        ctx.lineTo(midX - 36, y);
        ctx.moveTo(midX + 36, y);
        ctx.lineTo(right - 36, y);
        ctx.stroke();
      }
      pair.forEach((cell, col) => {
        const x = col ? midX : left;
        const cellW = contentW / 2;
        ctx.fillStyle = INK;
        ctx.font = `500 25px ${SANS}`;
        ctx.fillText(cell.k, x + 36, y + rowH * 0.42);
        ctx.fillStyle = MUT;
        ctx.font = `400 20px ${SANS}`;
        ctx.fillText(cell.sub, x + 36, y + rowH * 0.68);
        const valueRight = x + cellW - 36;
        if (cell.serifValue) {
          ctx.fillStyle = FOREST;
          ctx.font = `700 38px ${SERIF}`;
          ctx.textAlign = 'right';
          ctx.fillText(cell.v, valueRight, y + rowH * 0.58);
          ctx.textAlign = 'left';
        } else {
          drawValue(ctx, cell.v, cell.unit, valueRight, y + rowH * 0.56, 36, 22, FOREST, cellW - 200, 'right');
        }
        if (cell.peer) {
          ctx.fillStyle = MUT;
          ctx.font = `500 21px ${SANS}`;
          ctx.textAlign = 'right';
          ctx.fillText(cell.peer, valueRight, y + rowH * 0.82);
          ctx.textAlign = 'left';
        }
      });
    });

    roundRect(ctx, left, talkTop, contentW, talkH, 12);
    ctx.fillStyle = TALK;
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.arc(left + 24 + 48, talkTop + talkH / 2, 48, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(portrait, left + 24, talkTop + (talkH - 96) / 2, 96, 96);
    ctx.restore();
    const textX = left + 24 + 96 + 24;
    const textW = right - 30 - textX;
    ctx.fillStyle = RUST;
    ctx.font = `700 24px ${SERIF}`;
    ctx.fillText('慢慢提醒', textX, talkTop + 46);
    ctx.fillStyle = INK;
    ctx.font = `400 23px ${SANS}`;
    const lines = wrapText(ctx, DISCLAIMER, textW);
    lines.forEach((line, i) => ctx.fillText(line, textX, talkTop + 80 + i * 34));
    ctx.font = `700 23px ${SANS}`;
    ctx.fillText(DISCLAIMER_BOLD, textX, talkTop + 80 + lines.length * 34);

    ctx.fillStyle = FOOT;
    ctx.fillRect(0, CARD_H - 88, CARD_W, 88);
    ctx.fillStyle = FOOT_ACC;
    ctx.font = `700 30px ${SERIF}`;
    ctx.textBaseline = 'middle';
    ctx.fillText('slowrichnotes.com/dividends/', left, CARD_H - 44);
    ctx.fillStyle = FOOT_INK;
    ctx.font = `400 21px ${SANS}`;
    ctx.textAlign = 'right';
    ctx.fillText(model.footerMeta, right, CARD_H - 44);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
  }

  function revokePreview() {
    if (currentUrl) URL.revokeObjectURL(currentUrl);
    currentUrl = '';
    currentBlob = null;
    currentFile = null;
  }

  function downloadCard() {
    if (!currentBlob) return;
    const link = document.createElement('a');
    link.href = currentUrl;
    link.download = currentName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function canShareFile(file) {
    try {
      return Boolean(file && navigator.canShare && navigator.canShare({ files: [file] }));
    } catch {
      return false;
    }
  }

  async function shareCard() {
    if (!currentFile) return;
    if (!canShareFile(currentFile) || !navigator.share) {
      downloadCard();
      return;
    }
    try {
      await navigator.share({ files: [currentFile], title: currentName });
    } catch {
      downloadCard();
    }
  }

  async function openShareCard(code) {
    const context = typeof dividendShareContext === 'function' ? dividendShareContext() : null;
    const stock = context?.stocks?.find(item => item.code === code);
    if (!stock) return;
    const model = cardModel(stock, context.threshold, context.priceAsOf);
    currentName = model.filename;
    revokePreview();
    image.hidden = true;
    image.removeAttribute('src');
    downloadBtn.disabled = true;
    shareBtn.hidden = true;
    statusEl.textContent = `正在產生「${stock.name} ${stock.code}」分享卡…`;
    document.getElementById('shareCardTitle').textContent = `${stock.name} ${stock.code} 分享卡`;
    if (!dialog.open) dialog.showModal();
    try {
      await drawCard(model);
      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(result => result ? resolve(result) : reject(new Error('png')), 'image/png');
      });
      currentBlob = blob;
      currentUrl = URL.createObjectURL(blob);
      currentFile = new File([blob], model.filename, { type: 'image/png' });
      image.src = currentUrl;
      image.alt = `${stock.name} ${stock.code} 個股預估摘要分享卡，殖利率門檻 ${context.threshold}%`;
      image.hidden = false;
      downloadBtn.disabled = false;
      shareBtn.hidden = !canShareFile(currentFile);
      statusEl.textContent = `已產生 ${context.threshold}% 門檻分享卡，可下載或分享。`;
    } catch {
      statusEl.textContent = '分享卡暫時無法產生，請稍後再試。';
    }
  }

  document.querySelector('.dividend-app')?.addEventListener('click', event => {
    const button = event.target.closest('[data-share-card]');
    if (!button) return;
    event.preventDefault();
    openShareCard(button.dataset.shareCard);
  });
  closeBtn?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    image.hidden = true;
    revokePreview();
  });
  downloadBtn.addEventListener('click', downloadCard);
  shareBtn.addEventListener('click', shareCard);
  ensureFonts();
})();
