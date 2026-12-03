import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Tidak: airnya selamat dari dinosaurus, zaman es, dan perut manusia, masuk botol plastik malah dikasih tanggal kedaluwarsa.";
if (entry.includes("\n") || entry.length > 140) throw new Error("entry must be one line of at most 140 characters");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
