#!/bin/bash

set -e

cd "$(dirname "$0")/../lambda"
npm install
npm run predeproy-process

# ask deployのビルドフローが丸ごとこのシェルの処理に置き換えられるため、zipファイルの作成も自前で実行する必要がある。
# 参考: https://github.com/alexa/ask-cli/blob/d93715cc6d1247e36e4bb7c3bb7af1cbc52bcc95/docs/concepts/Deploy-Command.md#code-builder
# 
# node_modulesの中身はesbuildによってindex.jsにバンドルされるので、zip煮含める必要はない。
zip -q -r ./deploy/build.zip dist package.json -x "*.DS_Store"

# zipファイルを作成してもDeploy Skill Infrastructureフェーズで反映してくれないことがあるので、直接更新する
cp ./deploy/build.zip ../.ask/lambda/deploy/build.zip

echo "Build completed. Output file: lambda/deploy/build.zip"

$(dirname "$0")/../hooks/s3_assets_sync.sh

echo "Assets sync completed."