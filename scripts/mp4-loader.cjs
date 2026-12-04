/**
 * Turbopack has no built-in type for .mp4 imports.
 * This loader copies the file into /public/media and exports its URL,
 * so `import demoVideo from "../assets/demoVideo.mp4"` works in `next dev --turbopack`.
 * Production webpack builds use asset/resource in next.config.ts instead.
 */
const fs = require("fs");
const path = require("path");

module.exports = function mp4Loader() {
  const src = this.resourcePath;
  if (!src) {
    throw new Error("mp4-loader could not read the imported file path.");
  }

  const name = path.basename(src);
  const destDir = path.join(process.cwd(), "public", "media");
  fs.mkdirSync(destDir, { recursive: true });

  const dest = path.join(destDir, name);
  const srcStat = fs.statSync(src);
  const destStat = fs.existsSync(dest) ? fs.statSync(dest) : null;
  const stale = !destStat || destStat.size !== srcStat.size || destStat.mtimeMs < srcStat.mtimeMs;
  if (stale) fs.copyFileSync(src, dest);

  return `export default ${JSON.stringify("/media/" + name)};`;
};
