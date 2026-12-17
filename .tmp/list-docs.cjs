const fs = require("node:fs");
const path = require("node:path");
const root = path.join(process.env.DSH_INSTALL_DIR, "docs");
function walk(dir, depth) {
  let out = [];
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return [dir + "  <" + e.code + ">"]; }
  for (const e of entries.slice(0, 300)) {
    const p = path.join(dir, e.name);
    out.push(p);
    if (e.isDirectory() && depth > 0) out = out.concat(walk(p, depth - 1));
  }
  return out;
}
for (const p of walk(root, 2)) console.log(p);
