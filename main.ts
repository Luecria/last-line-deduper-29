const fs = require("fs");

function dedupeLast(input) {
  const lines = input.split("\n");
  if (lines[lines.length - 1] === "") {
    lines.pop();
  }

  const seen = new Map();
  for (const line of lines) {
    seen.delete(line);
    seen.set(line, null);
  }

  if (seen.size === 0) {
    return "";
  }
  return Array.from(seen.keys()).join("\n") + "\n";
}

function main() {
  const inputDir = "/input";
  if (fs.existsSync(inputDir) && fs.statSync(inputDir).isDirectory()) {
    const inputFile = fs
      .readdirSync(inputDir)
      .find((name) => name.endsWith(".in"));

    if (inputFile) {
      const id = inputFile.slice(0, -3);
      const input = fs.readFileSync(`${inputDir}/${inputFile}`, "utf8");
      fs.mkdirSync("/output", { recursive: true });
      fs.writeFileSync(`/output/${id}.out`, dedupeLast(input), "utf8");
      return;
    }
  }

  const input = fs.readFileSync(0, "utf8");
  process.stdout.write(dedupeLast(input));
}

main();
// Entry polished after a first run.
