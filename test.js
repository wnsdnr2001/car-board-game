// 규칙 점검: node test.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { CARS, LAST, LINES, carAt, playTurn } = require('./game.js');

for (const k in LINES) assert(fs.existsSync(path.join(__dirname, 'voice', k + '.mp3')), `voice/${k}.mp3 녹음 없음`);

assert(LAST % 2 === 0, '칸 수(자동차 수 + 1)가 짝수여야 사각형 테두리가 맞음');
const files = new Set();
CARS.forEach((c, i) => {
  assert(c.file && c.brand && c.short && c.name && c.en, `${i + 1}번 칸: 빠진 정보`);
  assert(!files.has(c.file), `${c.file}: 같은 자동차가 두 번`);
  files.add(c.file);
  assert(fs.existsSync(path.join(__dirname, 'cars', c.file + '.webp')), `${c.file}.webp 사진 없음`);
  const t = playTurn(i, 1);
  assert.strictEqual(t.car, c);
  assert.strictEqual(t.end, Math.min(LAST, i + 1 + (c.move || 0)), `${c.name} 이동`);
});
assert.strictEqual(carAt(0), null);
assert.strictEqual(carAt(LAST), null);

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
