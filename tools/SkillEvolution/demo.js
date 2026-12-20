const demo = {
  version: 1,
  level: 4,
  budget: 8,
  owned: [],
  nodes: [
    { id: "sol", name: "Solar Pulse", level: 1, cost: 1, requires: [] },
    { id: "arc", name: "Arc Step", level: 2, cost: 2, requires: ["sol"] },
    { id: "veil", name: "Void Crown", level: 2, cost: 3, requires: ["sol"] },
    {
      id: "blade",
      name: "Moon Edge",
      level: 4,
      cost: 4,
      requires: ["arc", "veil"],
    },
  ],
};
