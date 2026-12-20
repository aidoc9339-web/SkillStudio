const demo = {
  version: 1,
  range: 400,
  skills: [
    {
      id: "flare",
      name: "Solar Pulse",
      damage: 240,
      mana: 12,
      cooldownMs: 1500,
      hits: 1,
    },
    {
      id: "bolt",
      name: "Storm Arc",
      damage: 85,
      mana: 9,
      cooldownMs: 1200,
      hits: 3,
    },
    {
      id: "frost",
      name: "Frost Veil",
      damage: 160,
      mana: 8,
      cooldownMs: 2000,
      hits: 2,
    },
    {
      id: "nova",
      name: "Nightfall",
      damage: 580,
      mana: 30,
      cooldownMs: 4000,
      hits: 1,
    },
  ],
  observed: [
    { caseId: "flare.mana_low", actual: true },
    { caseId: "flare.ready", actual: true },
    { caseId: "bolt.dead", actual: false },
  ],
};
const meta = {
  i: 2,
  p: "SkillTest",
  title: "SkillTest",
  info: [
    "스킬 테스트 생성기",
    "Generate boundary tests for skill rules and compare engine observations",
    "Expected vs observed",
    "생성된 cases.json의 입력을 게임 테스트 코드에 전달하세요. observed에 실제 결과를 넣어야 테스트가 검증됩니다.",
  ],
};
