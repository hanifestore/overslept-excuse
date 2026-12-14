import { mkdirSync, writeFileSync } from "node:fs";

// One scene, one acquired role: Rosa, the dream market, 6:15.
// The last clause is a new fact (a standing Thursday duty),
// not an echo of the setup.
const line =
  "I overslept: Rosa elected me mayor of the dream farmers market at 6:15; ribbon-cutting ran long, Thursdays now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
