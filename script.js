let suggestions = [
  "闭上眼深呼吸 5 次",
  "站起来走一圈",
  "喝一杯水",
  "写下今天最感谢的 1 件事",
  "伸展手指，握拳再张开 10 次"
];

document.getElementById('gachaBtn').onclick = () => {
  let pick = suggestions[Math.floor(Math.random() * suggestions.length)];
  document.getElementById('result').textContent = pick;
};