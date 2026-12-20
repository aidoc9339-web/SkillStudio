const demo = {
  version: 1,
  voiceLimit: 3,
  ceilingDb: -1,
  cues: [
    { id: "strike", ms: 0, durationMs: 350, gainDb: -6, peakDb: -2, pan: 0 },
    { id: "wind", ms: 35, durationMs: 500, gainDb: -8, peakDb: -2, pan: -0.5 },
    { id: "spark", ms: 80, durationMs: 400, gainDb: -12, peakDb: -2, pan: 0.5 },
    { id: "rumble", ms: 150, durationMs: 300, gainDb: -9, peakDb: -2, pan: 0 },
    { id: "after", ms: 550, durationMs: 330, gainDb: -7, peakDb: -2, pan: 0.2 },
  ],
};
const meta = {
  i: 10,
  p: "SkillAudio",
  title: "SkillAudio",
  info: [
    "효과음 믹스 검사",
    "Schedule audio cues, inspect overlap and measure offline stereo WAV mix peaks",
    "Voice limits · stereo peaks",
    "볼륨·팬·시간을 지정하면 최악 조건의 피크를 추정합니다. 실제 PCM WAV를 연결하면 샘플별 스테레오 합산 결과도 검사합니다.",
  ],
};
