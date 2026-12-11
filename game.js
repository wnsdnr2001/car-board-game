// 자동차 보드게임 규칙. 도진이 새 아이디어는 보통 EVENTS 의 칸을 고치면 된다.
const LAST = 23; // 0 = 출발, 23 = 도착 (가로 4칸 x 6줄)

// move: 앞(+)/뒤(-)로 몇 칸, again: 한 번 더, rest: 다음 차례 한 번 쉬기.
// 이벤트로 옮겨 간 칸의 이벤트는 다시 터지지 않는다 (끝없이 이어지지 않게).
const EVENTS = {
  1: { icon: '🐶', say: '강아지가 멍멍!' },
  2: { icon: '🚀', say: '부스터! 두 칸 앞으로!', move: 2 },
  3: { icon: '🍦', say: '아이스크림 냠냠!' },
  4: { icon: '💧', say: '물웅덩이! 미끄러져서 한 칸 뒤로!', move: -1 },
  5: { icon: '🎲', say: '한 번 더 굴려요!', again: true },
  6: { icon: '🚒', say: '소방차 삐뽀삐뽀!' },
  7: { icon: '🌈', say: '무지개 다리! 네 칸 앞으로 슝!', move: 4 },
  8: { icon: '🐱', say: '고양이가 야옹!' },
  9: { icon: '🚧', say: '공사 중! 두 칸 뒤로!', move: -2 },
  10: { icon: '🧽', say: '세차장! 반짝반짝!' },
  11: { icon: '🚦', say: '빨간불! 다음에 한 번 쉬어요.', rest: true },
  12: { icon: '🐮', say: '소가 음메!' },
  13: { icon: '🚀', say: '부스터! 두 칸 앞으로!', move: 2 },
  14: { icon: '🚓', say: '경찰차 출동!' },
  15: { icon: '💧', say: '물웅덩이! 한 칸 뒤로!', move: -1 },
  16: { icon: '🎲', say: '한 번 더 굴려요!', again: true },
  17: { icon: '🌳', say: '숲길이 시원해!' },
  18: { icon: '⛽', say: '주유소! 기름 가득!' },
  19: { icon: '🚧', say: '공사 중! 두 칸 뒤로!', move: -2 },
  20: { icon: '🐘', say: '코끼리가 뿌우!' },
  21: { icon: '🚀', say: '부스터! 두 칸 앞으로!', move: 2 },
  22: { icon: '🎵', say: '랄랄라 노래해요!' },
};

// 주사위 roll 만큼 가고, 멈춘 칸의 이벤트를 적용한 결과. 도착을 넘으면 도착에서 멈춘다.
function playTurn(pos, roll) {
  const steps = [];
  while (steps.length < roll && pos < LAST) steps.push(++pos);
  const ev = EVENTS[pos] || null;
  const end = ev && ev.move ? Math.max(0, Math.min(LAST, pos + ev.move)) : pos;
  return { steps, ev, end, won: end === LAST };
}

if (typeof module !== 'undefined') module.exports = { LAST, EVENTS, playTurn };
