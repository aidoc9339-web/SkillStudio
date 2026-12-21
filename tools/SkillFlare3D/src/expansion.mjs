// Each row has a permanent key. Counts include the source for branching attacks.
export const schools = [
  ["bladecraft", "검술", "Bladecraft"],
  ["archery", "투사체", "Ballistics"],
  ["terrain", "지형", "Terrain"],
  ["aerial", "공중 공격", "Aerial"],
  ["familiars", "소환", "Familiars"],
  ["support", "수호와 회복", "Restoration"],
  ["riftcraft", "공간 왜곡", "Spatial"],
  ["wild", "자연", "Wild"],
  ["raid", "보스 패턴", "Raid"],
];
const rows = [
  [
    [
      "shears",
      "쌍월 가위",
      "Moon Shears",
      2,
      "moon",
      "sword",
      1.7,
      "두 검이 높이를 바꿔 엇갈린 뒤 다시 벌어집니다.",
      "Cross and reopen",
    ],
    [
      "harpoon",
      "사슬 갈고리",
      "Tether Hook",
      3,
      "blood",
      "hook",
      2.1,
      "세 갈고리가 날아가 잠시 멈춘 뒤 빠르게 돌아옵니다.",
      "Cast, hold and retract",
    ],
    [
      "vaultedge",
      "뒤집힌 검산",
      "Vaulting Edge",
      7,
      "sun",
      "sword",
      2.4,
      "뒤쪽에서 칼날이 솟아 머리 위를 넘어 꽂힙니다.",
      "Overhead blade vault",
    ],
    [
      "riposte",
      "거울 반격",
      "Mirror Riposte",
      4,
      "frost",
      "sword",
      2,
      "양쪽에서 칼을 모아 막고 앞으로 찌릅니다.",
      "Brace then thrust",
    ],
    [
      "razorline",
      "톱니 행진",
      "Serrated March",
      9,
      "ember",
      "hook",
      2.7,
      "지면을 스치는 톱날이 좌우로 번갈아 튑니다.",
      "Alternating saw skips",
    ],
    [
      "scabbard",
      "열두 칼집",
      "Twelve Scabbards",
      12,
      "void",
      "sword",
      3.1,
      "공중에 칼을 원형으로 정렬하고 한 점으로 찌릅니다.",
      "Crown of plunging steel",
    ],
  ],
  [
    [
      "skipshot",
      "수면 도탄",
      "Stone Skipper",
      5,
      "tide",
      "basalt",
      2.3,
      "물수제비처럼 네 번 튀며 점차 낮아집니다.",
      "Four diminishing skips",
    ],
    [
      "corkscrew",
      "송곳 비행",
      "Awl Flight",
      5,
      "thunder",
      "comet",
      2.2,
      "비행 중 나선 폭이 점점 좁아집니다.",
      "Tapering corkscrew",
    ],
    [
      "hourarrow",
      "모래시계 화살",
      "Hourglass Volley",
      10,
      "sun",
      "sword",
      2.4,
      "두 부채꼴이 중간에서 교차한 뒤 반대편으로 퍼집니다.",
      "Hourglass crossing",
    ],
    [
      "bankshot",
      "직각 반사",
      "Corner Bank",
      6,
      "forest",
      "comet",
      1.9,
      "양옆의 가상 벽에서 꺾여 목표선에 도착합니다.",
      "Bank off side planes",
    ],
    [
      "salvo",
      "숨은 일제사격",
      "Delayed Salvo",
      8,
      "moon",
      "chime",
      2.9,
      "어깨 옆에 떠오른 발사체가 하나씩 가속합니다.",
      "Float then accelerate",
    ],
    [
      "seekerpods",
      "추적 씨방",
      "Seeker Pods",
      11,
      "venom",
      "bud",
      2.8,
      "모체가 날아가며 작은 씨를 흘리고 씨가 종점으로 모입니다.",
      "Release and reconverge",
    ],
  ],
  [
    [
      "fault",
      "지각 봉합선",
      "Fault Stitch",
      18,
      "ember",
      "basalt",
      3.1,
      "갈라진 두 줄의 바위가 중앙선을 향해 솟습니다.",
      "Two ridges closing",
    ],
    [
      "icegate",
      "빙하의 턱",
      "Glacial Jaws",
      14,
      "frost",
      "glacier",
      3.2,
      "목표 양쪽의 빙주가 위로 기울며 닫힙니다.",
      "Ice jaws close",
    ],
    [
      "geysers",
      "온천 분출",
      "Spring Vents",
      9,
      "tide",
      "helix",
      3,
      "격자 위에서 물기둥이 대각선 순서로 터집니다.",
      "Diagonal geyser wave",
    ],
    [
      "steps",
      "흑요 계단",
      "Obsidian Stair",
      12,
      "void",
      "basalt",
      3.3,
      "전방으로 계단이 차례차례 상승합니다.",
      "Ascending stairway",
    ],
    [
      "quarry",
      "부유 채석장",
      "Sky Quarry",
      10,
      "sun",
      "basalt",
      3,
      "땅에서 돌을 뽑아 띄운 뒤 목표로 던집니다.",
      "Lift and hurl rubble",
    ],
    [
      "calyx",
      "석화 꽃받침",
      "Stone Calyx",
      16,
      "forest",
      "glacier",
      2.9,
      "이중 고리의 암주가 바깥쪽으로 피어납니다.",
      "Two tiers of rising spires",
    ],
  ],
  [
    [
      "hailwheel",
      "우박 수레바퀴",
      "Hail Wheel",
      18,
      "frost",
      "glacier",
      3.4,
      "우박이 원을 따라 차례로 낙하합니다.",
      "Clockwise hailfall",
    ],
    [
      "anvil",
      "하늘 대장간",
      "Sky Forge",
      6,
      "ember",
      "basalt",
      2.9,
      "세 쌍의 바위가 충돌한 뒤 지면으로 내려칩니다.",
      "Paired aerial collisions",
    ],
    [
      "combrain",
      "빗살 폭우",
      "Slant Rain",
      18,
      "tide",
      "comet",
      2.7,
      "기울어진 세 줄의 비가 뒤에서 앞으로 훑습니다.",
      "Three rain curtains",
    ],
    [
      "sunfall",
      "석양의 파편",
      "Sunset Fragments",
      13,
      "sun",
      "star",
      3.1,
      "태양핵이 정점에서 갈라져 별을 쏟습니다.",
      "Apex star shower",
    ],
    [
      "boltgrid",
      "천둥 격자",
      "Thunder Tiles",
      16,
      "thunder",
      "lightning",
      3.5,
      "4×4 격자에 번개가 바둑판 순서로 떨어집니다.",
      "Alternating storm tiles",
    ],
    [
      "phalanx",
      "비익 창진",
      "Winged Lances",
      12,
      "moon",
      "sword",
      2.5,
      "V자 창진이 활공한 뒤 일제히 급강하합니다.",
      "V formation dive",
    ],
  ],
  [
    [
      "swallows",
      "제비 귀환",
      "Swallow Flight",
      7,
      "tide",
      "moth",
      3.4,
      "새 떼가 두 무리로 갈라져 크게 돌아옵니다.",
      "Forking return flock",
    ],
    [
      "lanterns",
      "반딧불 순찰",
      "Lantern Patrol",
      12,
      "forest",
      "bud",
      3.7,
      "반딧불이 서로 다른 높이로 떠올라 순찰합니다.",
      "Firefly patrol",
    ],
    [
      "beehive",
      "벌집 지휘자",
      "Hive Conductor",
      13,
      "venom",
      "moth",
      3.8,
      "선두를 따라 작은 날개들이 연속으로 출격합니다.",
      "Queen launches scouts",
    ],
    [
      "wisparch",
      "등불 다리",
      "Lantern Arch",
      11,
      "sun",
      "chime",
      3.5,
      "등불이 물결치며 공중에 아치형 다리를 만듭니다.",
      "Floating lantern bridge",
    ],
    [
      "shoal",
      "유리 물고기 떼",
      "Glass Shoal",
      15,
      "frost",
      "shards",
      3.2,
      "물고기 떼가 굽이치는 대형으로 헤엄칩니다.",
      "Undulating school",
    ],
    [
      "seraph",
      "새벽의 날개",
      "Aurora Wings",
      14,
      "moon",
      "petal",
      3.3,
      "어깨 뒤에 두 날개가 펼쳐졌다가 접힙니다.",
      "Paired unfolding wings",
    ],
  ],
  [
    [
      "triage",
      "세 갈래 치유",
      "Triage Stream",
      12,
      "forest",
      "cross",
      3,
      "세 지점으로 치유의 표식이 네 차례 날아갑니다.",
      "Three allies, four pulses",
    ],
    [
      "reliquary",
      "유리 성소",
      "Glass Sanctuary",
      6,
      "frost",
      "card",
      3.6,
      "육각형 방패벽이 올라와 안쪽으로 모입니다.",
      "Six closing panels",
    ],
    [
      "rebound",
      "반사 수호진",
      "Rebound Ward",
      10,
      "sun",
      "star",
      2.6,
      "밖에서 날아온 별이 결계에 닿아 되튕깁니다.",
      "Reflect incoming stars",
    ],
    [
      "renewal",
      "다시 피는 숨",
      "Breath of Renewal",
      9,
      "forest",
      "petal",
      3.2,
      "바닥 꽃잎이 솟아올라 머리 위에서 합쳐집니다.",
      "Petals gather overhead",
    ],
    [
      "bellward",
      "정화의 성종",
      "Cleansing Bells",
      5,
      "moon",
      "chime",
      3.4,
      "다섯 종이 시전자 쪽으로 흔들리며 내려옵니다.",
      "Inward bell pendulums",
    ],
    [
      "lifeweave",
      "생명 실타래",
      "Lifeweave",
      8,
      "blood",
      "cross",
      2.9,
      "두 줄의 회복 표식이 서로 감기며 돌아옵니다.",
      "Braided inward healing",
    ],
  ],
  [
    [
      "lemniscate",
      "무한 매듭",
      "Infinity Knot",
      8,
      "void",
      "star",
      3.5,
      "별이 세로로 뒤틀린 팔자 궤도를 반복합니다.",
      "Twisted figure eight",
    ],
    [
      "eclipse",
      "일식의 문",
      "Eclipse Gate",
      12,
      "moon",
      "card",
      3.4,
      "세로 고리가 회전하며 안쪽으로 닫힙니다.",
      "Vertical iris closing",
    ],
    [
      "slingshot",
      "중력 새총",
      "Gravity Sling",
      5,
      "void",
      "basalt",
      2.8,
      "중간 지점을 크게 돌아 가속하며 튕겨 나갑니다.",
      "Orbital slingshot",
    ],
    [
      "rewind",
      "시간 역류",
      "Reverse Current",
      7,
      "tide",
      "bud",
      3,
      "감속 후 궤적을 거슬러 시작점으로 돌아갑니다.",
      "Trace a path backwards",
    ],
    [
      "prism",
      "차원 분광",
      "Prism Refraction",
      9,
      "thunder",
      "shards",
      2.7,
      "한 점에서 굴절된 빛이 수직 부채꼴로 갈라집니다.",
      "Vertical refracted fan",
    ],
    [
      "mobius",
      "뒤집힌 궤도",
      "Inverted Orbit",
      16,
      "blood",
      "hook",
      3.7,
      "안쪽과 바깥쪽을 맞바꾸며 비틀린 고리를 돕니다.",
      "Half-twist orbit",
    ],
  ],
  [
    [
      "thicket",
      "가시 울타리",
      "Thorn Thicket",
      16,
      "venom",
      "hook",
      3.1,
      "가시 덩굴이 좌우로 서로 얽혀 벽을 만듭니다.",
      "Interwoven hedge",
    ],
    [
      "dandelion",
      "민들레 표류",
      "Dandelion Drift",
      17,
      "forest",
      "petal",
      4,
      "한 송이에서 씨앗이 흩어져 바람을 타고 갑니다.",
      "Windborne seed release",
    ],
    [
      "tidepool",
      "달물 웅덩이",
      "Moonpool",
      12,
      "tide",
      "bud",
      3.2,
      "물이 안쪽으로 빠졌다가 중앙에서 치솟습니다.",
      "Drain then surge",
    ],
    [
      "leafstorm",
      "낙엽 소나기",
      "Autumn Spiral",
      20,
      "sun",
      "petal",
      3.7,
      "나뭇잎이 흔들리며 비스듬히 떨어집니다.",
      "Fluttering leaf fall",
    ],
    [
      "wildfire",
      "산불 전선",
      "Fireline",
      13,
      "ember",
      "bud",
      3,
      "불씨가 굽이치는 횡대를 이루어 전진합니다.",
      "Advancing brush fire",
    ],
    [
      "rootstar",
      "뿌리 별자리",
      "Root Constellation",
      10,
      "forest",
      "helix",
      3.5,
      "별 모양의 다섯 갈래 뿌리가 두 차례 뻗어갑니다.",
      "Five roots, two waves",
    ],
  ],
  [
    [
      "safeclock",
      "빈 시계판",
      "Broken Clock",
      11,
      "thunder",
      "comet",
      3.5,
      "한 칸을 비운 열한 방향에서 공격이 좁혀집니다.",
      "Twelve sectors, one safe gap",
    ],
    [
      "spiralcage",
      "나선 감옥",
      "Helix Prison",
      16,
      "blood",
      "sword",
      3.6,
      "목표를 포위한 검이 회전하며 안쪽으로 좁혀집니다.",
      "Shrinking blade prison",
    ],
    [
      "checker",
      "교차 폭쇄",
      "Checkered Ruin",
      16,
      "ember",
      "basalt",
      3.9,
      "두 번의 교차 파동이 격자 바닥을 들어 올립니다.",
      "Two alternating floor waves",
    ],
    [
      "fallcrown",
      "추락 왕관",
      "Falling Crown",
      13,
      "sun",
      "sword",
      3.9,
      "공중 왕관에서 열두 자루 검이 원형으로 낙하합니다.",
      "Descending sword crown",
    ],
    [
      "scissors",
      "심판의 협곡",
      "Judgment Canyon",
      14,
      "frost",
      "glacier",
      4,
      "두 줄의 얼음벽이 앞에서부터 맞물리며 조입니다.",
      "Zipping ice walls",
    ],
    [
      "eventide",
      "황혼 폭심",
      "Dusk Collapse",
      19,
      "void",
      "star",
      4.2,
      "중앙에서 열여덟 별이 솟아 퍼진 뒤 외곽으로 떨어집니다.",
      "Eighteen star detonation",
    ],
  ],
];
export const additions = rows.flat();
export const family = (id) =>
  schools[rows.findIndex((g) => g.some((r) => r[0] === id))];
export const isBranch = (m) =>
  [
    "seekerpods",
    "sunfall",
    "beehive",
    "prism",
    "dandelion",
    "fallcrown",
    "eventide",
  ].includes(m);
export const heightModes =
  "vaultedge skipshot quarry geysers steps fault icegate calyx hailwheel anvil combrain sunfall boltgrid phalanx wisparch renewal bellward tidepool leafstorm checker fallcrown scissors eventide".split(
    " ",
  );
const tau = Math.PI * 2,
  { sin, cos, abs } = Math;
const clip = (x) => Math.max(0, Math.min(1, x));
export function schedule(c, i) {
  const { mode: m, shots: n } = c,
    f = i / (n - 1);
  if (isBranch(m)) {
    if (m === "beehive" || m === "dandelion" || m === "seekerpods") {
      const a = 0.22 + (0.29 * (i - 1)) / (n - 2);
      return i ? [a, a + 0.31] : [0.08, 0.7];
    }
    return i ? [0.42, 0.79] : [0.08, 0.42];
  }
  let delay = 0,
    duration = 0.64;
  if (
    [
      "fault",
      "icegate",
      "steps",
      "scissors",
      "razorline",
      "salvo",
      "hailwheel",
      "thicket",
      "lanterns",
    ].includes(m)
  ) {
    delay = 0.35 * f;
    duration = 0.34;
  }
  if (["checker", "boltgrid"].includes(m)) {
    delay = ((i + Math.floor(i / 4)) % 2) * 0.34;
    duration = 0.32;
  }
  if (["combrain", "anvil", "triage", "rootstar"].includes(m)) {
    delay =
      Math.floor(
        i / (m === "combrain" ? 6 : m === "anvil" ? 2 : m === "triage" ? 3 : 5),
      ) * 0.12;
    duration = 0.34;
  }
  if (m === "geysers") {
    delay = ((i % 3) + Math.floor(i / 3)) * 0.085;
    duration = 0.33;
  }
  return [0.1 + delay, 0.1 + delay + duration];
}

export function track(c, i, t) {
  const { mode: m, range: r, radius: w, shots: n, altitude: h } = c;
  const f = i / (n - 1),
    b = f * 2 - 1,
    a = (tau * i) / n,
    j = i % 2 ? 1 : -1,
    k = Math.floor(i / 2),
    q = sin(t * Math.PI),
    u = t * tau;
  let x = 0,
    y = 1.12,
    z = -r * t;
  const circle = (d, v, o = 0) => {
    x = d * sin(v);
    z = o - d * cos(v);
  };
  if (isBranch(m)) {
    const source = (v) =>
      m === "sunfall" || m === "fallcrown"
        ? [0, 1.12 + (h - 1.12) * v, -r * v]
        : m === "beehive"
          ? [w * 0.48 * sin(v * tau), 1.5 + sin(v * Math.PI), -r * 0.45 * v]
          : m === "dandelion"
            ? [0, 0.12 + 1.6 * v, 0]
            : [0, 1.12, -r * v * (m === "prism" ? 0.5 : 1)];
    if (!i) [x, y, z] = source(t);
    else {
      const [start, end] = schedule(c, 0),
        p = source((schedule(c, i)[0] - start) / (end - start)),
        v = (tau * (i - 1)) / (n - 1);
      x = p[0];
      y = p[1];
      z = p[2];
      if (m === "prism") {
        x += w * t * cos(v);
        y += w * 0.51 * t * sin(v);
        z -= (r * t) / 2;
      }
      if (m === "fallcrown" || m === "sunfall") {
        x += w * sin(v) * (m === "fallcrown" ? q * 1.4 + t : t);
        z += w * cos(v) * t;
        y = h * (1 - t * t);
      }
      if (m === "eventide") {
        x += w * 1.7 * t * sin(v + u * 0.24);
        z += w * 1.7 * t * cos(v + u * 0.24);
        y = 1.12 * (1 - t) + h * q;
      }
      if (m === "beehive") {
        x = x * (1 - t) + w * sin(v) * q;
        z += (-r - z) * t;
        y += 0.55 * sin(v) * q - t * 0.65;
      }
      if (m === "dandelion") {
        x += w * (sin(v) * t + 0.19 * sin(2 * u + v) * q);
        z -= r * t;
        y += q * (1 + cos(v)) - 0.35 * t;
      }
      if (m === "seekerpods") {
        x += w * q * sin(v);
        z += (-r - z) * t;
        y += q * (0.32 + 0.68 * cos(v));
      }
    }
  } else
    switch (m) {
      case "shears":
        x = j * w * cos(u);
        y += j * 0.52 * sin(u);
        z = -r * 0.4 * q;
        break;
      case "harpoon": {
        const l = clip(t / 0.4) - clip((t - 0.61) / 0.39) ** 2;
        z = -r * l;
        x = w * b * l;
        break;
      }
      case "vaultedge":
        x = w * b;
        y = 1 - t + h * q;
        z = r * (0.2 - 1.2 * t);
        break;
      case "riposte":
        x = w * j * (1 - 0.9 * clip(t * 2));
        z = -r * (0.1 * t + 0.9 * clip((t - 0.53) / 0.47));
        y += 0.42 * (k - 0.5);
        break;
      case "razorline":
        x = w * j * q;
        z = (-r * (i + t)) / n;
        y = 0.17 + 0.74 * q;
        break;
      case "scabbard":
        circle(w * (1 - clip((t - 0.4) / 0.6)), a + 0.63 * t, -r * t * t);
        y = 1.3 + 1.4 * q;
        break;
      case "skipshot":
        x = w * b * t;
        y = 0.16 + 0.49 * h * abs(sin(u * 2)) * (1 - t);
        break;
      case "corkscrew":
        x = w * (1 - t) * sin(a + 3 * u);
        y += w * 0.48 * (1 - t) * cos(a + 3 * u);
        break;
      case "hourarrow":
        x = w * b * (1 - 2 * t);
        y += 0.55 * j * q;
        break;
      case "bankshot":
        x = j * w * (1 - abs(2 * t - 1)) * (0.58 + k * 0.23);
        y += 0.3 * b;
        break;
      case "salvo":
        x = b * w * (1 - t);
        y += 0.65 * q;
        z = -r * t ** 3;
        break;
      case "fault":
        x = j * w * (1 - 0.85 * t);
        y = h * 0.28 * q;
        z = (-r * (k + 1)) / 9;
        break;
      case "icegate":
        x = j * w * (1 - 0.67 * t);
        y = h * 0.42 * t;
        z = -r + (w * (k - 3)) / 3;
        break;
      case "geysers":
        x = w * ((i % 3) - 1);
        z = -r + w * (Math.floor(i / 3) - 1);
        y = 0.43 * h * q;
        break;
      case "steps":
        x = j * w * 0.22;
        z = (-r * (i + 1)) / n;
        y = h * 0.6 * f * t;
        break;
      case "quarry":
        circle(w * (1 - t), a, -r * t * t);
        y = 0.15 + h * q;
        break;
      case "calyx":
        circle(w * (j > 0 ? 1 : 0.58) * t, a, -r);
        y = h * (0.37 + j * 0.14) * q;
        break;
      case "hailwheel":
        circle(w, a, -r);
        y = h * (1 - t * t);
        break;
      case "anvil":
        x = j * w * (1 - clip(2 * t));
        z = -r + w * (k - 1);
        y = h * (1 - clip((t - 0.45) / 0.55) ** 2);
        break;
      case "combrain":
        x = w * ((i % 6) / 2.5 - 1) + 1 - t;
        z = -r + w * (Math.floor(i / 6) - 1);
        y = h * (1 - t);
        break;
      case "boltgrid":
      case "checker":
        x = w * ((i % 4) - 1.5) * 0.65;
        z = -r + w * (Math.floor(i / 4) - 1.5) * 0.65;
        y = m === "boltgrid" ? h * (1 - t) ** 2 : 0.34 * h * q;
        break;
      case "phalanx":
        x = (w * j * (k + 1)) / 6;
        z = -r * t + (w * k) / 6;
        y = h * (1 - t ** 4);
        break;
      case "swallows":
        x = j * w * q * (1 + 0.4 * k);
        z = -r * q;
        y += 0.52 * sin(2 * u + a) * q;
        break;
      case "lanterns":
        circle(w * (0.5 + 0.44 * f), a + u * (1 + 0.2 * j), -r * 0.5 * t);
        y = 0.25 + (1 + f) * q;
        break;
      case "wisparch":
        x = w * b * t;
        z = -r * t;
        y = 0.4 + h * (1 - b * b) * t;
        break;
      case "shoal":
        x = w * (0.67 * sin(u + 0.65 * f) + b * 0.4);
        y += 0.47 * sin(2 * u + a);
        z += w * f;
        break;
      case "seraph":
        x = w * j * (1 + k / 6) * q;
        z = -0.42 * cos(a) - 0.25;
        y += q * (k - 2) * 0.43;
        break;
      case "triage":
        x = ((i % 3) - 1) * w * t;
        y += q * (0.62 + k * 0.32);
        z = -r * t * (i % 3 === 1 ? 1 : 0.72);
        break;
      case "reliquary":
        circle(w * (1 - 0.52 * t * t), a);
        y = 0.12 + 1.51 * clip(t * 3);
        break;
      case "rebound":
        circle(w * (0.42 + abs(2 * t - 1)), a);
        y += 0.54 * sin(a) * q;
        break;
      case "renewal":
        circle(w * (1 - t), a + u * 0.42);
        y = 0.1 + h * 0.63 * t;
        break;
      case "bellward":
        circle(w * (0.68 + 0.29 * cos(u * 2)), a);
        y = h * (1 - t) + 0.43;
        break;
      case "lifeweave":
        z = -r * (1 - t);
        x = w * (1 - t) * cos(a + u * 1.5);
        y += 0.64 * sin(a + u * 1.5);
        break;
      case "lemniscate":
        x = w * sin(u + a);
        z = -r * 0.5 + w * 0.62 * sin(2 * (u + a));
        y += 0.6 * cos(u + a);
        break;
      case "eclipse":
        x = w * (1 - t) * sin(a + u);
        y += w * (1 - t) * cos(a + u);
        z = -r;
        break;
      case "slingshot":
        x = w * q * sin(u * 1.4 + a);
        z = -r * t + w * 0.48 * q * cos(u * 1.4 + a);
        y += q;
        break;
      case "rewind":
        x = w * b * sin(Math.PI * q);
        z = -r * q;
        y += 0.46 * q;
        break;
      case "mobius":
        circle(w * (1 + 0.32 * j * cos((u + a) * 0.5)), a + u, -r * 0.5);
        y += 0.73 * j * sin((u + a) * 0.5);
        break;
      case "thicket":
        x = w * b + 0.35 * j * sin(u);
        z = -r + 0.33 * cos(u);
        y = 2.4 * t;
        break;
      case "tidepool":
        circle(w * (1 - t) ** 2, a + u * 0.38, -r);
        y = 0.12 + h * t ** 4;
        break;
      case "leafstorm":
        x = w * b + 0.43 * sin(u * 2 + a);
        z = -r * t + 0.72 * cos(a);
        y = h * (1 - t) + 0.23 * sin(a + 3 * u) * q;
        break;
      case "wildfire":
        x = w * b;
        z += 0.7 * q * cos(a * 2);
        y = 0.23 + 0.39 * abs(sin(u * 2 + a));
        break;
      case "rootstar":
        circle(
          w * t,
          (tau * (i % 5)) / 5 + 0.21 * sin(u) + 0.45 * Math.floor(i / 5),
          -r,
        );
        y = 0.12 * t;
        break;
      case "safeclock":
        circle(w * (1.7 - 1.4 * t), (tau * (i + 1)) / 12, -r);
        y = 0.6;
        break;
      case "spiralcage":
        circle(w * (1.65 - 1.45 * t), a + u, -r);
        y += 0.69 * cos(3 * a + u);
        break;
      case "scissors":
        x = j * w * (1 - 0.9 * t);
        z = (-r * (k + 1)) / 7;
        y = h * 0.35 * q;
        break;
      default:
        throw Error("Unknown trajectory " + m);
    }
  const v = (c.heading * Math.PI) / 180;
  return [x * cos(v) - z * sin(v), y, z * cos(v) + x * sin(v)];
}
