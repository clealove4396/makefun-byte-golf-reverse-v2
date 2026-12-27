import fs from 'fs';
const inputDir = process.env.MAKEFUN_INPUT_DIR;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
const [file] = fs.readdirSync(inputDir);
const text = fs.readFileSync(inputDir + '/' + file, 'utf8');
fs.writeFileSync(outputDir + '/' + file.slice(0, -2) + 'out', text.replace(/([^\n]+)\n?/g, (_, line) => [...line].reverse().join('') + '\n'));
