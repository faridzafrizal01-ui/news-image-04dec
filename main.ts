import F from "node:fs";
import P from "node:path";
import U from "node:url";
const D = P.dirname(U.fileURLToPath(import.meta.url));
const O = process.env.MAKEFUN_OUTPUT_DIR;
F.mkdirSync(O, { recursive: true });
F.copyFileSync(P.join(D, "entry.png"), `${O}/entry.png`);
