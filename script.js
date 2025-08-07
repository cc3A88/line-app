// 換成你的官方帳號 ID（含前綴 @，並把 @ 轉成 %40）
const officialId = '%40YourOfficialID';

document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ script.js 已載入');

  const btn = document.getElementById('joinBtn');
  if (!btn) {
    console.error('❌ 找不到 #joinBtn，請確認 HTML 中有此 id');
    return;
  }

  btn.addEventListener('click', () => {
    console.log('🔘 按鈕被點擊，嘗試跳轉到 LINE');

    // 嘗試呼叫 LINE App
    window.location.href = `line://ti/p/${officialId}`;

    // 0.5 秒後 fallback 到 HTTPS 網址
    setTimeout(() => {
      window.location.href = `https://line.me/R/ti/p/${officialId}`;
    }, 500);
  });
});