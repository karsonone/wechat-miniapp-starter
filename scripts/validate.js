const fs = require("node:fs");

const jsonFiles = ["app.json", "project.config.json", "sitemap.json"];
const requiredFiles = [
  "app.js",
  "app.json",
  "app.wxss",
  "project.config.json",
  "sitemap.json",
  "pages/index/index.js",
  "pages/index/index.json",
  "pages/index/index.wxml",
  "pages/index/index.wxss"
];

let failed = false;

for (const file of jsonFiles) {
  try {
    JSON.parse(fs.readFileSync(file, "utf8"));
    console.log("PASS JSON:", file);
  } catch (error) {
    failed = true;
    console.error("FAIL JSON:", file, error.message);
  }
}

for (const file of requiredFiles) {
  if (fs.existsSync(file) && fs.statSync(file).size > 0) {
    console.log("PASS FILE:", file);
  } else {
    failed = true;
    console.error("FAIL FILE:", file, "missing or empty");
  }
}

if (failed) process.exit(1);
console.log("\nProject structure validation passed.");
