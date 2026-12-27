// Wi-Fi Drops at 99 Percent — the router's one-line excuse.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I carried your download to 99%, then saw the filename was 'final_FINAL_v9_REAL' and decided neither of us was ready for it to exist.";

if (excuse.length < 1 || excuse.length > 180) throw new Error("excuse out of range");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
