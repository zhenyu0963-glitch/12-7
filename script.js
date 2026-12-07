/* script.js - 小海魷魚羹 互動功能腳本 */
document.addEventListener('DOMContentLoaded', () => {
  function showToast(msg) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);background:#1c1917;color:#fff;padding:10px 20px;border-radius:20px;font-size:0.9rem;font-weight:bold;z-index:1000;transition:opacity 0.3s;box-shadow:0 4px 12px rgba(0,0,0,0.15);';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    setTimeout(() => toast.style.opacity = '0', 2500);
  }

  const moodList = [
    { mood: '🌟 爆棚熱血', desc: '老闆回想起面試大立光的遺憾，決定今天羹湯料加爆！開門營業中！' },
    { mood: '☀️ 心情大好', desc: '今天魷魚特別 Q 彈新鮮，老闆決定大氣招待多加一點香菜！' },
    { mood: '🍲 專注熬湯', desc: '火候剛剛好！羊肉羹香氣四溢，便宜大碗熱騰騰開賣！' },
    { mood: '😴 稍微打瞌睡', desc: '老闆打 Game 稍微熬夜，看心情準備開門，記得先撥打電話 0903371612 確認喔！' }
  ];

  const moodBtn = document.getElementById('draw-mood-btn');
  if (moodBtn) {
    moodBtn.addEventListener('click', () => {
      const randomMood = moodList[Math.floor(Math.random() * moodList.length)];
      document.getElementById('mood-title').textContent = `老闆今日心情：${randomMood.mood}`;
      document.getElementById('mood-desc').textContent = randomMood.desc;
      showToast('🎲 已更新老闆今日心情狀態！');
    });
  }

  const prices = { squid: 85, mutton: 85, noodle: 50, side: 40 };
  const names = { squid: '魷魚羹', mutton: '羊肉羹', noodle: '乾麵', side: '滷味' };
  const qty = { squid: 0, mutton: 0, noodle: 0, side: 0 };

  document.querySelectorAll('.btn-step').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      const item = btn.dataset.item;
      if (action === 'plus') qty[item]++;
      else if (action === 'minus') qty[item] = Math.max(0, qty[item] - 1);

      document.getElementById(`count-${item}`).textContent = qty[item];

      let totalCount = 0, totalPrice = 0;
      for (let k in qty) {
        totalCount += qty[k];
        totalPrice += qty[k] * prices[k];
      }
      document.getElementById('total-items').textContent = totalCount;
      document.getElementById('total-price').textContent = totalPrice;
    });
  });

  document.getElementById('copy-order-btn').addEventListener('click', () => {
    const selected = [];
    let total = 0;
    for (let k in qty) {
      if (qty[k] > 0) {
        selected.push(`${names[k]} x ${qty[k]}`);
        total += qty[k] * prices[k];
      }
    }
    if (selected.length === 0) return showToast('請先選擇餐點數量喔！');
    const text = `【小海魷魚羹 預約點餐】\n點餐項目：${selected.join('、')}\n預估總金額：$${total} 元`;
    navigator.clipboard.writeText(text).then(() => showToast('🛒 已複製點餐清單！'));
  });

  document.getElementById('copy-address').addEventListener('click', () => {
    navigator.clipboard.writeText('台中市大里區益民路二段314號').then(() => showToast('已複製地址！'));
  });
  document.getElementById('copy-phone').addEventListener('click', () => {
    navigator.clipboard.writeText('0903371612').then(() => showToast('已複製電話！'));
  });
});

function openLightbox(src, title) {
  const modal = document.getElementById('lightbox-modal');
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-title').textContent = title;
  modal.style.display = 'flex';
}

function closeLightbox() {
  document.getElementById('lightbox-modal').style.display = 'none';
}
