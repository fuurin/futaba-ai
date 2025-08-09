# 双葉アイ - 美少女AI会話Alexaスキル -

美少女AI「双葉アイ」と会話できるAlexaスキルです。  
「Alexa、双葉トークを開いて」でスキルを開始してから、「アイちゃん、好きな食べ物はなに？」のように話しかけて利用します。  
ディスプレイ表示可能なEchoデバイスの場合、会話ログ画面が表示されます。  
会話の応答には、Google Geminiを使用しています。Groqを使うように設定することもできます。

## 導入

### 環境
Mac OS あるいは Linux OS での導入を想定しています。  
  
必要なアカウント
- [AWSアカウント](https://aws.amazon.com/jp/free/)
- [Amazon Developer Account](https://developer.amazon.com/ja/) ([Alexa Developer Console](https://developer.amazon.com/alexa/console/ask) ログイン用)

必要なソフトウェア(ローカル環境)
- [Git](https://git-scm.com/book/ja/v2/%E4%BD%BF%E3%81%84%E5%A7%8B%E3%82%81%E3%82%8B-Git%E3%81%AE%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AB)
- [Node.js](https://nodejs.org/ja/download)
- [AWS CLI](https://docs.aws.amazon.com/ja_jp/cli/latest/userguide/getting-started-install.html)
  - `aws configure` などで、デフォルトのアカウントプロフィールを設定済みであること
- [Alexa Skills Kit CLI](https://developer.amazon.com/ja-JP/docs/alexa/smapi/quick-start-alexa-skills-kit-command-line-interface.html#install-initialize)
  - `ask configure` で、AWS認証情報を連携済みであること

### 導入手順
1. [Google AI Studio](https://aistudio.google.com/app/apikey?hl=ja)でGeminiのAPIキーを作成し、取得する
2. AWSコンソールにログインし、AWS Systems ManagerパラメータストアにGeminiのAPIキーを設定する
   1. AWSコンソール上部から「パラメータストア」と検索し、AWS Systems Managerパラメータストアの設定画面を開く
   2. 「パラメータの作成」をクリック
   3. 以下の設定にして、ページ下部の「パラメータを作成」をクリック
      1. 名前: `/alexa-skill/futaba-ai/gemini-api-key/`
      2. 説明: `futaba-aiのgemini用APIキー`
      3. タイプ: `安全な文字列`を選択
      4. 値: 作成したGeminiのAPIキーを貼り付ける
3. 本リポジトリをGitでクローンし、ターミナルでリポジトリのディレクトリに入ります。
4. `cp skill-package/skill.sample.json skill-package/skill.json` コマンドを実行し、スキルのメタデータファイルを作成します。
5. `ask deploy` コマンドを実行し、スキルをデプロイします。

## 開発