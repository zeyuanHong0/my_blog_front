const fs = require("node:fs");
const path = require("node:path");

const target = path.resolve(__dirname, "../../blog_monitor/packages/sdk");
const link = path.resolve(__dirname, "../node_modules/web-observer-sdk");
const backup = path.resolve(
  __dirname,
  "../node_modules/.web-observer-sdk-backup",
);
const viteCache = path.resolve(__dirname, "../node_modules/.vite");

if (!fs.existsSync(path.join(target, "dist/index.js"))) {
  throw new Error("本地监控 SDK 尚未打包，请先执行 npm run monitor:link");
}

if (fs.existsSync(backup)) {
  throw new Error(
    "检测到上次链接备份，请先检查 node_modules/.web-observer-sdk-backup",
  );
}

fs.rmSync(viteCache, { recursive: true, force: true });

if (fs.lstatSync(link, { throwIfNoEntry: false })) {
  if (
    fs.lstatSync(link).isSymbolicLink() &&
    path.resolve(path.dirname(link), fs.readlinkSync(link)) === target
  ) {
    console.log("已链接本地监控 SDK");
    process.exit(0);
  }
  fs.renameSync(link, backup);
}

try {
  fs.symlinkSync(target, link, "junction");
  if (fs.existsSync(backup))
    fs.rmSync(backup, { recursive: true, force: true });
  console.log("已链接本地监控 SDK");
} catch (error) {
  if (fs.existsSync(backup)) fs.renameSync(backup, link);
  throw error;
}
