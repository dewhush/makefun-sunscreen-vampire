// Sell Sunscreen to a Vampire — writes the one-line pitch to the output dir
import { mkdirSync, writeFileSync } from "node:fs";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const line = "Count, SPF 100 blocks 99% of UV — brood on the beach at noon, not in the coffin. Bonus: it smells like virgin neck.";
writeFileSync(`${dir}/entry.txt`, line + "\n");
