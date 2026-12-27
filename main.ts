import fs from "fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
const [file] = fs.readdirSync(inputDir);
const text = fs.readFileSync(inputDir + "/" + file, "utf8");
const reversed = text.replace(/[^\n]+/g, (line) => [...line].reverse().join(""));
const result = text === "" || text.endsWith("\n") ? reversed : reversed + "\n";
fs.writeFileSync(outputDir + "/" + file.slice(0, -3) + ".out", result);
