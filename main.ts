import { mkdir, writeFile } from "node:fs/promises";

const story = [
  "I found the production password in our public repo, rotated it, and watched the attacker's session stay alive.",
].join("");
await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", story, "utf8");
