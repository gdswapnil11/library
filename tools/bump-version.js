const fs = require("fs");
const path = "./projects/dynamic-forms/package.json"; // update to your library name

const pkg = JSON.parse(fs.readFileSync(path, "utf8"));
const [major, minor, patch] = pkg.version.split(".").map(Number);

pkg.version = `${major}.${minor}.${patch + 1}`;

fs.writeFileSync(path, JSON.stringify(pkg, null, 2) + "\n");

console.log("📦 Version bumped to:", pkg.version);
