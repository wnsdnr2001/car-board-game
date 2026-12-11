// 규칙 점검: node test.js
const assert = require('assert');
const { LAST, EVENTS, playTurn } = require('./game.js');

for (const k in EVENTS) {
  const i = +k, e = EVENTS[k];
  assert(i > 0 && i < LAST, `${i}번 칸: 출발과 도착 사이여야 함`);
  assert(e.icon && e.say, `${i}번 칸: 그림과 말이 있어야 함`);
  const t = playTurn(i - 1, 1);
  assert.strictEqual(t.ev, e);
  assert.strictEqual(t.end, Math.max(0, Math.min(LAST, i + (e.move || 0))), `${i}번 칸 이동`);
}

const over = playTurn(LAST - 1, 6); // 도착을 넘으면 도착에서 멈춤
assert.deepStrictEqual(over.steps, [LAST]);
assert(over.won);

for (let g = 0; g < 1000; g++) { // 무작위 1000판이 모두 끝나야 함
  let pos = 0, turns = 0;
  while (pos < LAST) {
    pos = playTurn(pos, 1 + Math.floor(Math.random() * 6)).end;
    assert(++turns < 300, '게임이 끝나지 않음');
  }
}
console.log('모든 점검 통과');
