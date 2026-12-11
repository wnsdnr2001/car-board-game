// 자동차 보드게임 규칙. 판은 사각형 테두리를 시계 방향으로 한 바퀴 돈다.
// 칸마다 실제 자동차가 있고, 말이 그 칸을 밟으면 그 자동차로 바뀐다.
// 사진: cars/<file>.webp (위키미디어 공용 자유 이용 사진, 출처는 credits.html)
// en: 녹음할 영어 대사 (발음이 맞게 풀어 씀). move: 빠른 차라서 몇 칸 더 가기.
const CARS = [
  { file: 'hyundai', brand: 'HYUNDAI', short: '현대', name: '현대 아이오닉 5', en: 'Hyundai Eye-onic Five' },
  { file: 'toyota', brand: 'TOYOTA', short: '토요타', name: '토요타 GR 수프라', en: 'Toyota G R Supra' },
  { file: 'lamborghini', brand: 'LAMBORGHINI', short: '람보르기니', name: '람보르기니 아벤타도르', en: 'Lamborghini Ahven-tah-door', move: 2 },
  { file: 'kia', brand: 'KIA', short: '기아', name: '기아 EV6', en: 'Kia E V Six' },
  { file: 'genesis', brand: 'GENESIS', short: '제네시스', name: '제네시스 GV80', en: 'Genesis G V Eighty' },
  { file: 'bmw', brand: 'BMW', short: 'BMW', name: 'BMW i8', en: 'B M W, eye eight' },
  { file: 'mercedes', brand: 'MERCEDES-BENZ', short: '벤츠', name: '벤츠 G클래스', en: 'Mercedes Benz G Class' },
  { file: 'ferrari', brand: 'FERRARI', short: '페라리', name: '페라리 SF90', en: 'Ferrari S F Ninety', move: 2 },
  { file: 'ford', brand: 'FORD', short: '포드', name: '포드 머스탱', en: 'Ford Mustang' },
  { file: 'byd', brand: 'BYD', short: 'BYD', name: 'BYD 씰', en: 'B Y D Seal' },
  { file: 'lexus', brand: 'LEXUS', short: '렉서스', name: '렉서스 LFA', en: 'Lexus L F A' },
  { file: 'lincoln', brand: 'LINCOLN', short: '링컨', name: '링컨 내비게이터', en: 'Lincoln Navigator' },
  { file: 'bugatti', brand: 'BUGATTI', short: '부가티', name: '부가티 시론', en: 'Bugatti Shee-ron', move: 2 },
  { file: 'audi', brand: 'AUDI', short: '아우디', name: '아우디 R8', en: 'Audi R Eight' },
  { file: 'volvo', brand: 'VOLVO', short: '볼보', name: '볼보 XC90', en: 'Volvo X C Ninety' },
  { file: 'tesla', brand: 'TESLA', short: '테슬라', name: '테슬라 사이버트럭', en: 'Tesla Cybertruck' },
  { file: 'rollsroyce', brand: 'ROLLS-ROYCE', short: '롤스로이스', name: '롤스로이스 컬리넌', en: 'Rolls Royce Cullinan' },
  { file: 'mclaren', brand: 'McLAREN', short: '맥라렌', name: '맥라렌 720S', en: 'McLaren Seven Twenty S', move: 2 },
  { file: 'jeep', brand: 'JEEP', short: '지프', name: '지프 랭글러', en: 'Jeep Wrangler' },
  { file: 'porsche', brand: 'PORSCHE', short: '포르쉐', name: '포르쉐 911', en: 'Porsha Nine Eleven' },
  { file: 'volkswagen', brand: 'VOLKSWAGEN', short: '폭스바겐', name: '폭스바겐 ID. 버즈', en: 'Volkswagen I D Buzz' },
  { file: 'chevrolet', brand: 'CHEVROLET', short: '쉐보레', name: '쉐보레 콜벳', en: 'Chevrolet Corvette' },
  { file: 'bentley', brand: 'BENTLEY', short: '벤틀리', name: '벤틀리 컨티넨탈 GT', en: 'Bentley Continental G T' },
];
const LAST = CARS.length + 1; // 0 = 출발, 한 바퀴 돌아 LAST(=출발 칸)에 오면 도착

// 녹음된 목소리: voice/<이름>.mp3. 대사를 바꾸면 다시 녹음해야 한다.
const NUM = ['One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const LINES = {
  fast: 'Super fast car! Zoom, zoom!',
  crash: 'Oh no! Crash!',
  turn0: "Red car's turn!",
  turn1: "Blue car's turn!",
  win0: 'Red car wins! Number one!',
  win1: 'Blue car wins! Number one!',
};
NUM.forEach((w, i) => { LINES['roll' + (i + 1)] = w + '!'; LINES['count' + (i + 1)] = w + '.'; });
CARS.forEach(c => { LINES['car_' + c.file] = c.en + '!'; });

const carAt = pos => (pos > 0 && pos < LAST ? CARS[pos - 1] : null);

// 주사위 roll 만큼 가고, 멈춘 칸이 빠른 차면 더 간다 (옮겨 간 칸에서는 다시 안 감). 도착을 넘으면 도착에서 멈춘다.
function playTurn(pos, roll) {
  const steps = [];
  while (steps.length < roll && pos < LAST) steps.push(++pos);
  const car = carAt(pos);
  const end = car && car.move ? Math.min(LAST, pos + car.move) : pos;
  return { steps, car, end, won: end === LAST };
}

if (typeof module !== 'undefined') module.exports = { CARS, LAST, LINES, carAt, playTurn };
