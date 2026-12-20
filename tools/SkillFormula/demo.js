const demo = {
  version: 1,
  expression: "max(0, atk * (1 + rank * 0.12) - armor) * mult",
  axis: "atk",
  start: 0,
  end: 500,
  step: 25,
  expected: "increasing",
  maxJump: 80,
  variables: [
    { name: "atk", value: 160 },
    { name: "rank", value: 3 },
    { name: "armor", value: 100 },
    { name: "mult", value: 2 },
  ],
};
const meta = {
  i: 8,
  p: "SkillFormula",
  title: "SkillFormula",
  info: [
    "피해 공식 검증",
    "Evaluate damage formulas safely and sweep stat ranges for discontinuities",
    "Formula · parameter sweep",
    "변수 이름과 수식을 입력하세요. 0으로 나누기, 음수, 급증과 역전 구간을 검사합니다. 임의 코드는 실행하지 않습니다.",
  ],
};
