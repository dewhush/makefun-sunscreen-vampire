// Sunscreen pitch for a vampire: one funny, convincing line for the judge.
import { mkdirSync as ensureDir, writeFileSync as putFile } from "node:fs";

const pitch = "Count, SPF 100 blocks 99% of UV — brood on the beach at noon, not in the coffin. Bonus: it smells like virgin neck.";
const targetDir = "/output";

ensureDir(targetDir, { recursive: true });
putFile(targetDir + "/entry.txt", pitch, "utf8");
console.log("pitch written:", pitch);
