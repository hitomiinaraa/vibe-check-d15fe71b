// Small habits keep the morning in order.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Our codebase's vibe is two copies of formatPrice, one rounding up and one rounding down, both correct depending on which page you ask.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
