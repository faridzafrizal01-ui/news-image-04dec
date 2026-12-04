import F from "node:fs";
const O = process.env.MAKEFUN_OUTPUT_DIR;
F.mkdirSync(O, { recursive: true });
F.copyFileSync("entry.png", O + "/entry.png");
