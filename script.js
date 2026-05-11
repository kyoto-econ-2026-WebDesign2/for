const btn = document.getElementById('magic-btn');
const outputArea = document.getElementById('output-area');

// ボタンがクリックされたらスタート
btn.addEventListener('click', () => {
  // 1. 入力された「数」を読み取る
  const count = document.getElementById('star-count').value;

  // 2. 前の星が残らないように、まずは場所を「空っぽ」にする
  outputArea.textContent = "";

  // 3. 繰り返し処理（for文）のスタート！
  // iは「今、何回目？」を数える指折りカウンターです。
  for (let i = 1; i <= count; i++) {
    // iが入力された数(count)になるまで、ここに書いた内容を繰り返す
    outputArea.textContent += "⭐";
  }
});