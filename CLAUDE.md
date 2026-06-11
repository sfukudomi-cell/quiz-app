# quiz-app

一般常識クイズアプリ。

## 技術スタック

- HTML
- CSS
- JavaScript（フレームワークなし、素のJS）

## プロジェクト構成

```
quiz-app/
├── index.html   # アプリのエントリーポイント
├── style.css    # スタイル定義
└── script.js    # クイズのロジック（問題出題、採点、結果表示など）
```

## 開発の進め方

- ビルドツールは使用しない。ブラウザで `index.html` を直接開くか、簡易サーバー（例: `npx serve` や VSCode Live Server）で動作確認する。
- 外部ライブラリへの依存を増やさず、シンプルな実装を保つ。
