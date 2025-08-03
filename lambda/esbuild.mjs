import { build } from "esbuild"

build({
  entryPoints: ["src/index.ts"],
  bundle: true,
  platform: "node",
  target: "node22",
  outdir: "dist",
  format: "cjs", // ask-sdk-coreはESModule形式に対応していないので、出力ファイルはCommonJS形式にする
  sourcemap: false,
  minify: true,
}).catch(() => process.exit(1))
