#!/bin/bash

set -e

cd "$(dirname "$0")/../lambda"
npm install
npm run predeproy-process

# ask deployのビルドフローが丸ごとこのシェルの処理に置き換えられるため、zipファイルの作成も自前で実行する必要がある。
# 参考: https://github.com/alexa/ask-cli/blob/d93715cc6d1247e36e4bb7c3bb7af1cbc52bcc95/docs/concepts/Deploy-Command.md#code-builder
zip -qr ./deploy/build.zip dist/ node_modules/ package.json
