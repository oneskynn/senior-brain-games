// 그림 이름과, 단계를 마친 뒤 이야기를 나눌 수 있는 추억 질문
export const PICTURES = {
  apple: { name: '사과', memory: '사과를 한 번에 길게 깎아 보신 적 있으세요?' },
  pear: { name: '배', memory: '명절 상에 올리던 커다란 배, 누구와 나눠 드셨나요?' },
  persimmon: { name: '감', memory: '마당이나 동네에 감나무가 있었나요?' },
  tangerine: { name: '귤', memory: '겨울밤 아랫목에서 귤을 까먹던 기억이 나세요?' },
  watermelon: { name: '수박', memory: '여름에 수박을 시원하게 하려고 어디에 담가 두셨나요?' },
  bungeoppang: { name: '붕어빵', memory: '붕어빵은 머리부터 드셨나요, 꼬리부터 드셨나요?' },
  ricecake: { name: '떡', memory: '떡을 해서 이웃과 나누던 날은 어떤 날이었나요?' },
  sweetpotato: { name: '고구마', memory: '고구마를 구워 먹던 겨울, 곁에 누가 있었나요?' },
  songpyeon: { name: '송편', memory: '추석에 온 가족이 모여 송편을 빚던 기억이 나세요?' },
  rose: { name: '장미', memory: '꽃을 선물 받거나 선물하신 날을 기억하세요?' },
  sunflower: { name: '해바라기', memory: '여름날 해바라기를 어디에서 보셨나요?' },
  cosmos: { name: '코스모스', memory: '코스모스가 핀 가을 길을 누구와 걸으셨나요?' },
  shoes: { name: '고무신', memory: '새 고무신을 처음 신던 날을 기억하세요?' },
  kettle: { name: '주전자', memory: '노란 주전자를 들고 심부름을 다녀오신 적 있으세요?' },
  fan: { name: '부채', memory: '더운 여름밤, 누가 부채질을 해 주었나요?' },
  basket: { name: '바구니', memory: '바구니를 들고 나물을 캐러 가신 적 있으세요?' },
  rabbit: { name: '토끼', memory: '토끼에게 풀을 뜯어 먹여 보신 적 있으세요?' },
  chick: { name: '병아리', memory: '마당에서 병아리를 키워 보신 적 있으세요?' },
  cat: { name: '고양이', memory: '집이나 동네에 자주 보던 고양이가 있었나요?' },
  pig: { name: '돼지', memory: '돼지꿈을 꾸고 좋은 일이 생긴 적 있으세요?' },
}

const FRUIT = ['apple', 'pear', 'persimmon', 'tangerine', 'watermelon']
const FOOD = ['bungeoppang', 'ricecake', 'sweetpotato', 'songpyeon']
const FLOWER = ['rose', 'sunflower', 'cosmos']
const HOUSE = ['shoes', 'kettle', 'fan', 'basket']
const ANIMAL = ['rabbit', 'chick', 'cat', 'pig']
export const KINDS = [FRUIT, FOOD, FLOWER, HOUSE, ANIMAL]

// 같은 그림 찾기

export const LEVELS = [
  { theme: '과일', cards: 4, pool: FRUIT },
  { theme: '먹거리', cards: 4, pool: FOOD },
  { theme: '꽃', cards: 4, pool: FLOWER },
  { theme: '생활용품', cards: 6, pool: HOUSE },
  { theme: '여름', cards: 6, pool: ['watermelon', 'fan', 'sunflower', 'rose'] },
  { theme: '겨울 간식', cards: 6, pool: ['tangerine', 'bungeoppang', 'sweetpotato', 'ricecake'] },
  { theme: '가을', cards: 8, pool: ['apple', 'pear', 'persimmon', 'songpyeon', 'cosmos'] },
  { theme: '과일과 꽃', cards: 8, pool: [...FRUIT, ...FLOWER] },
  { theme: '먹거리와 생활용품', cards: 8, pool: [...FOOD, ...HOUSE] },
  { theme: '모두 함께', cards: 12, pool: KINDS.flat() },
].map((l, i) => ({ ...l, number: i + 1 }))

// 그림 이름 맞추기. similar는 선택지에 섞는 같은 종류 그림의 수
export const QUESTIONS = 5
export const NAME_LEVELS = [
  { theme: '과일', choices: 2, similar: 0, pool: FRUIT },
  { theme: '먹거리와 꽃', choices: 2, similar: 0, pool: [...FOOD, ...FLOWER] },
  { theme: '동물과 생활용품', choices: 2, similar: 0, pool: [...ANIMAL, ...HOUSE] },
  { theme: '과일과 꽃', choices: 3, similar: 0, pool: [...FRUIT, ...FLOWER] },
  { theme: '먹거리와 동물', choices: 3, similar: 0, pool: [...FOOD, ...ANIMAL] },
  { theme: '꽃과 생활용품', choices: 3, similar: 0, pool: [...FLOWER, ...HOUSE] },
  { theme: '과일과 먹거리', choices: 3, similar: 1, pool: [...FRUIT, ...FOOD] },
  { theme: '동물과 꽃', choices: 3, similar: 1, pool: [...ANIMAL, ...FLOWER] },
  { theme: '먹거리와 생활용품', choices: 3, similar: 2, pool: [...FOOD, ...HOUSE] },
  { theme: '모두 함께', choices: 3, similar: 2, pool: KINDS.flat() },
].map((l, i) => ({ ...l, number: i + 1 }))

export const LAST_LEVEL = LEVELS.length // 두 게임 모두 10단계
