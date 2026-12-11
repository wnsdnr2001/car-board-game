// 자동차 보드게임 규칙. 판은 사각형 테두리를 시계 방향으로 한 바퀴 돈다.
// 칸마다 실제 자동차가 있고, 말이 그 칸을 밟으면 그 자동차로 바뀐다.
// 사진: cars/<file>.webp (위키미디어 공용 자유 이용 사진, 출처는 credits.html)
// say: 휴대폰이 소리 내어 읽을 말 (영어·숫자는 한글로). move: 빠른 차라서 몇 칸 더 가기.
const CARS = [
  { file: 'hyundai', brand: 'HYUNDAI', short: '현대', name: '현대 아이오닉 5', say: '현대 아이오닉 파이브' },
  { file: 'toyota', brand: 'TOYOTA', short: '토요타', name: '토요타 GR 수프라', say: '토요타 수프라' },
  { file: 'lamborghini', brand: 'LAMBORGHINI', short: '람보르기니', name: '람보르기니 아벤타도르', move: 2 },
  { file: 'kia', brand: 'KIA', short: '기아', name: '기아 EV6', say: '기아 이브이 식스' },
  { file: 'genesis', brand: 'GENESIS', short: '제네시스', name: '제네시스 GV80', say: '제네시스 지브이 팔십' },
  { file: 'bmw', brand: 'BMW', short: 'BMW', name: 'BMW i8', say: '비엠더블유 아이 에잇' },
  { file: 'mercedes', brand: 'MERCEDES-BENZ', short: '벤츠', name: '벤츠 G클래스', say: '벤츠 지 클래스' },
  { file: 'ferrari', brand: 'FERRARI', short: '페라리', name: '페라리 SF90', say: '페라리 에스에프 나인티', move: 2 },
  { file: 'ford', brand: 'FORD', short: '포드', name: '포드 머스탱' },
  { file: 'byd', brand: 'BYD', short: 'BYD', name: 'BYD 씰', say: '비와이디 씰' },
  { file: 'lexus', brand: 'LEXUS', short: '렉서스', name: '렉서스 LFA', say: '렉서스 엘에프에이' },
  { file: 'lincoln', brand: 'LINCOLN', short: '링컨', name: '링컨 내비게이터' },
  { file: 'bugatti', brand: 'BUGATTI', short: '부가티', name: '부가티 시론', move: 2 },
  { file: 'audi', brand: 'AUDI', short: '아우디', name: '아우디 R8', say: '아우디 알 에잇' },
  { file: 'volvo', brand: 'VOLVO', short: '볼보', name: '볼보 XC90', say: '볼보 엑스씨 구십' },
  { file: 'tesla', brand: 'TESLA', short: '테슬라', name: '테슬라 사이버트럭' },
  { file: 'rollsroyce', brand: 'ROLLS-ROYCE', short: '롤스로이스', name: '롤스로이스 컬리넌' },
  { file: 'mclaren', brand: 'McLAREN', short: '맥라렌', name: '맥라렌 720S', say: '맥라렌 칠이공 에스', move: 2 },
  { file: 'jeep', brand: 'JEEP', short: '지프', name: '지프 랭글러' },
  { file: 'porsche', brand: 'PORSCHE', short: '포르쉐', name: '포르쉐 911', say: '포르쉐 구일일' },
  { file: 'volkswagen', brand: 'VOLKSWAGEN', short: '폭스바겐', name: '폭스바겐 ID. 버즈', say: '폭스바겐 아이디 버즈' },
  { file: 'chevrolet', brand: 'CHEVROLET', short: '쉐보레', name: '쉐보레 콜벳' },
  { file: 'bentley', brand: 'BENTLEY', short: '벤틀리', name: '벤틀리 컨티넨탈 GT', say: '벤틀리 컨티넨탈 지티' },
];
const LAST = CARS.length + 1; // 0 = 출발, 한 바퀴 돌아 LAST(=출발 칸)에 오면 도착

const carAt = pos => (pos > 0 && pos < LAST ? CARS[pos - 1] : null);

// 주사위 roll 만큼 가고, 멈춘 칸이 빠른 차면 더 간다 (옮겨 간 칸에서는 다시 안 감). 도착을 넘으면 도착에서 멈춘다.
function playTurn(pos, roll) {
  const steps = [];
  while (steps.length < roll && pos < LAST) steps.push(++pos);
  const car = carAt(pos);
  const end = car && car.move ? Math.min(LAST, pos + car.move) : pos;
  return { steps, car, end, won: end === LAST };
}

if (typeof module !== 'undefined') module.exports = { CARS, LAST, carAt, playTurn };
