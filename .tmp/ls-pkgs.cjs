const fs = require("node:fs");
const path = require("node:path");
const dir = path.join(process.env.DSH_INSTALL_DIR, "node_modules", "@deepseek-ai");
try {
  const names = fs.readdirSync(dir);
  console.log("count=" + names.length);
  console.log(names.filter(n => /plugin|market|detail/i.test(n)).join("\n"));
} catch (e) {
  console.log("ERR " + e.code + " " + e.message);
}
