# 双葉アイ - 美少女AI会話Alexaスキル -
<img src="assets/images/logo.png" width=200>
<img src="assets/images/face_excited_medium.jpg" width=200>

美少女AI「双葉アイ」と会話できるAlexaスキルです。  
「Alexa、双葉トークを開いて」でスキルを開始してから、「アイちゃん、好きな食べ物はなに？」のように話しかけて利用します。  
ディスプレイ表示可能なEchoデバイスの場合、会話ログ画面が表示されます。  
会話の応答には、[Google Gemini](https://gemini.google.com?hl=ja)を使用しています。[Groq](https://groq.com)を使うように設定することもできます。  

**機能詳細**  
*「Alexa、双葉トークを開いて」*  
→ スキルが開始され、簡単な機能説明を行います。

*「Alexa、双葉トークで好きな食べ物はなに？と送信」*  
*(スキル開始後に)「アイちゃん、好きな食べ物はなに？」*  
→ 双葉アイへメッセージを送信し、それに対する返答を発話します。ディスプレイ表示に対応している場合は、会話ログ画面が表示されます。  
その他のメッセージ送信方法については、ja-JP.json の設定を確認してください。  
発話には、[amazon:emotionタグ](https://developer.amazon.com/ja-JP/docs/alexa/custom-skills/speech-synthesis-markup-language-ssml-reference.html#amazon-emotion)が付与され、感情(excited | disappointed)とその強さ(high | medium | low) の組み合わせからなるパターンで発話の声色が変化します。  
また、声色の各パターンで会話ログ上の双葉アイの表情が変化します。  


## 導入

### 環境
Mac OS あるいは Linux OS での導入を想定しています。  
  
必要なアカウント
- [AWSアカウント](https://aws.amazon.com/jp/free/)
- [Amazon Developer Account](https://developer.amazon.com/ja/) ([Alexa Developer Console](https://developer.amazon.com/alexa/console/ask) ログイン用)
- [Google AI Studio](https://aistudio.google.com/prompts/new_chat)のアカウント

必要なソフトウェア(ローカル環境)
- [Git](https://git-scm.com/book/ja/v2/%E4%BD%BF%E3%81%84%E5%A7%8B%E3%82%81%E3%82%8B-Git%E3%81%AE%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AB)
- [Node.js](https://nodejs.org/ja/download)
- [AWS CLI](https://docs.aws.amazon.com/ja_jp/cli/latest/userguide/getting-started-install.html)
  - `aws configure` などで、デフォルトのアカウントプロフィールを設定済みであること
- [Alexa Skills Kit CLI](https://developer.amazon.com/ja-JP/docs/alexa/smapi/quick-start-alexa-skills-kit-command-line-interface.html#install-initialize)
  - `ask configure` で、AWS認証情報を連携済みであること

### 導入手順
1. [Google AI Studio](https://aistudio.google.com/app/apikey?hl=ja)でGeminiのAPIキーを作成し、内容を取得します。
2. AWSコンソールにログインし、AWS Systems ManagerパラメータストアにGeminiのAPIキーを設定します。
   1. AWSコンソール上部から「パラメータストア」と検索し、AWS Systems Managerパラメータストアの設定画面を開く
   2. 「パラメータの作成」をクリック
   3. 以下の設定にして、ページ下部の「パラメータを作成」をクリック
      1. 名前: `/alexa-skill/futaba-ai/gemini-api-key/`
      2. 説明: `futaba-aiのgemini用APIキー`
      3. タイプ: `安全な文字列`を選択
      4. 値: 作成したGeminiのAPIキーを貼り付ける
3. 本リポジトリをGitでクローンし、ターミナルでリポジトリのディレクトリに入ります。
4. `npm -C lambda ci` で必要なnpmパッケージを取得します。
5. `cp skill-package/skill.sample.json skill-package/skill.json` コマンドを実行し、スキルのメタデータファイルを作成します。
6. `ask deploy` コマンドを実行し、スキルをデプロイします。
7. デプロイに成功したら、手持ちのEchoデバイスに対して「Alexa、双葉トークでこんにちはと送信」のように話しかけてみて、応答が返ってくるかを確認してください。

[スキル一覧ページ](https://developer.amazon.com/alexa/console/ask)から「双葉トーク」を選択し、「テスト」タブを開くと、テキストでの動作確認を行うこともできます。

## 開発

### ディレクトリ構成
```
.
├── ask-resources.json : ask deployでAWSリソースを立ち上げるときの情報などを記載する設定ファイル
├── assets
│   └── images : APLで使用する画像を配置する。S3の専用バケットに内容が同期されます。
├── hooks
│   ├── build.sh : ask deploy コマンドで実行されるカスタムスクリプト
│   └── s3_assets_sync.sh : assets/imagesの画像をS3に同期するスクリプト。build.shで実行されます。
├── infrastructure
│   └── cfn-deployer
│       └── skill-stack.yaml : Cloud FormationでAWSリソースを管理するためのyamlファイル
├── lambda
│   ├── biome.json : コードフォーマット用ライブラリ「biome」の設定ファイル
│   ├── esbuild.mjs : TypeScriptのトランスパイルとコードのバンドルを行う「esbuild」の設定ファイル
│   ├── package-lock.json
│   ├── package.json
│   ├── src : lambdaのメインソースファイルを配置するディレクトリ
│   │   ├── apls : JSON形式のAPLドキュメントを配置するディレクトリ
│   │   ├── constants : 定数・設定情報を配置するディレクトリ
│   │   ├── handlers : インテント・リクエストに対するハンドラを配置するディレクトリ。index.tsから参照します。
│   │   ├── index.ts : lambda関数のルートファイル
│   │   ├── modules : 複数のutilsを組み合わせたり、複数のhandlersから共通で使う機能群を配置するディレクトリ。handlersから参照あします。
│   │   └── utils : プロジェクトに依存しない、特定の機能実装やライブラリのクライアント実装を配置するディレクトリ。handlersとmodulesから参照します。
│   ├── tests : LLMとの連携動作確認用の実装などを配置するディレクトリ。今のところ、jestなどのテストフレームワークではなくnodeで実行します。
│   └── tsconfig.json : TypeScriptの設定ファイル
└── skill-package
    ├── assets : Alexaスキルのアイコン画像などを配置するディレクトリ
    ├── interactionModels
    │   └── custom
    │       └── ja-JP.json : ユーザーの発話とインテント・リクエストを結びつける、インタラクションモデルの設定ファイル
    └── skill.sample.json : スキルの情報や設定を記載するファイルのサンプル。コピーしてskill.jsonにリネームして使用します。
```

### 作成されるAWSリソース
CloudFormationで作成されるもの
- Lambda関数
  - スキルの処理を実行するためのもの
  - Alexaスキルからの実行許可も同時に設定
- IAMロール・IAMポリシー
  - Lambda関数から各種AWSリソースへアクセスするための
- S3バケット
  - Lambda関数のコードファイルをアップロードするためのバケット
  - APLで使用するアセット(画像)ファイルをアップロードするためのバケット
- CloudWatchLogsのロググループ
  - Lambda関数の実行ログを保存するためのもの

各リソースの詳細は、skill-stack.yamlを確認してください。

ユーザーが手動で作成するもの
- SSMパラメータストア
  - Geminiを利用するためのAPIキー
  - Groqを利用するためのAPIキー

### ask deploy で実行されるカスタムスクリプトについて
本プロジェクトでは、`hooks/build.sh`スクリプトによって、ask deploy時の挙動を以下のようにカスタムしています。  
1. npm installの実行
2. biomeによるコードフォーマットのチェック
3. TypeScriptの型チェック
4. esbuildによるバンドルファイルのビルド
5. 作成したビルドファイルとpackage.jsonを合わせてzipファイルを作成
6. assets/imagesディレクトリの内容の対応S3バケットへの同期

上記のスクリプト実行が完了した後、CloudFormationによるAWSリソースの内容反映と、5でビルドしたlambda関数のコードのアップロードが実行されます。

### Groqを利用する設定
`lambda/src/constants/ai.ts` の `AI_NAME` 変数に、`"Groq"` を設定し、`ask deploy` を実行してください。

### LLMとの連携動作確認方法
`lambda/tests/utils`ディレクトリに、Gemini・Groqとの連携動作確認を行うTypeScriptファイルが配置されています。  
これらを実行するには、まず`sample.test.env`をコピーし、`test.env`に名前を変え、中身に自身が取得したAPIキーの内容を設定してください。  
その後、`npx ts-node -r tsconfig-paths/register tests/utils/gemini_test.ts` のようにコマンドを実行することで、Gemini・Groqとの連携動作が確認できます。  

### 便利なサイト
- [音声履歴を確認](https://www.amazon.co.jp/alexa-privacy/apd/rvh)ページ
  - Alexaへの音声入力がどのようなものであったのか確認できます。
- [新しい視覚応答を作成](https://developer.amazon.com/alexa/console/ask/displays/#/resource/)ページ
  - 上記ページの「空のドキュメント」ボタンから、[APL(Alexa Presentation Language)](https://developer.amazon.com/ja-JP/docs/alexa/alexa-presentation-language/apl-document.html)のコードに対するプレビュー画面を開けます。
