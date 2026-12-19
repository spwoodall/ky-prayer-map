#!/bin/sh
# Inline the county shapes into the page: src/template.html + src/ky.json -> index.html
cd "$(dirname "$0")" && node -e '
const fs=require("fs");
const t=fs.readFileSync("template.html","utf8"), d=fs.readFileSync("ky.json","utf8"), f=fs.readFileSync("facts.json","utf8");
fs.writeFileSync("../index.html", t.replace("__KY_DATA__", () => d).replace("__FACTS__", () => f));
console.log("index.html", fs.statSync("../index.html").size, "bytes");'
