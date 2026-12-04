import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(output, 'entry.txt'), "I bought a self-help book on boundaries and it won't stop asking me to leave a review.", 'utf8');
