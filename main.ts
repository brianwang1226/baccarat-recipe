// Baccarat Rouge 540 home recipe — entry for make.fun competition
// Writes the 648-char recipe text to entry.txt.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Baccarat Rouge 540, at home. You need: saffron, jasmine absolute, amberwood oil, ambergris tincture, fir balsam, cedarwood oil, ambroxan, oakmoss absolute, sugar-cane alcohol, and perfumer's alcohol, from a perfume-supply shop, $30 a bottle. Blend in this order: 2 drops saffron, 6 drops jasmine, 4 drops amberwood, 2 drops ambergris, 3 drops fir balsam, 3 drops cedarwood, 2 drops ambroxan, 1 drop oakmoss. Stir into 10 ml perfumer's alcohol, top up to 30 ml with sugar-cane alcohol, about 20% strength. Cap it and shake daily; macerate 4 weeks in a dark cupboard. One spray per wrist; warm for hours. Store upright away from sun; it keeps a year.";

const OUTPUT_FILE = "entry.txt";

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
writeFileSync(join(outDir, OUTPUT_FILE), ENTRY);
