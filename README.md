# 🐾 Animal Tetris - ポップで楽しい動物柄テトリス

[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.3.5-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.7-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> **ポートフォリオ品質の動物柄テトリスゲーム** - 可愛い動物の顔をブロックにした、ポップで親しみやすいテトリスゲームです。

## 🌟 特徴

### 🎮 ゲーム機能
- **オーソドックスなテトリスルール** - 7種類のテトリミノ（I, O, T, S, Z, J, L）
- **スコア制・レベルアップシステム** - プレイヤーの成長を実感
- **ハードドロップ機能** - 下矢印キーで一気に最下段まで落下
- **スムーズなアニメーション** - 60FPS動作で快適なプレイ体験
- **効果音付き** - ブロック回転、ライン消去、ゲームオーバー音

### 🎨 デザイン・UI/UX
- **7種類の可愛い動物の顔** - キリン、パンダ、ゾウ、サル、ライオン、ペンギン、ウサギ
- **1ブロック1動物の顔** - 分かりやすく美しいデザイン
- **ポップなカラーパレット** - 親しみやすい明るい色合い
- **完全日本語対応** - タイトル以外の全UI要素が日本語
- **レスポンシブデザイン** - PC・スマートフォン両対応
- **直感的な操作** - 矢印キーとスペースキーでの簡単操作

### 💻 技術仕様
- **React 19.1.0** - 最新のReactフレームワーク
- **Vite 6.3.5** - 高速ビルドツール
- **Tailwind CSS 4.1.7** - モダンなCSSフレームワーク
- **shadcn/ui** - 高品質UIコンポーネント
- **TypeScript対応準備** - 型安全な開発環境
- **ESLint設定** - コード品質の保証

## 🚀 クイックスタート

### 前提条件
- Node.js 18.0.0以上
- pnpm（推奨）またはnpm

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/your-username/animal-tetris.git
cd animal-tetris

# 依存関係をインストール
pnpm install

# 開発サーバーを起動
pnpm run dev
```

ブラウザで `http://localhost:5173` にアクセスしてゲームを開始！

### ビルド

```bash
# プロダクションビルド
pnpm run build

# ビルド結果をプレビュー
pnpm run preview
```

## 🎮 操作方法

| キー | 動作 |
|------|------|
| `←` `→` | ブロックを左右に移動 |
| `↓` | ハードドロップ（一気に最下段まで落下） |
| `↑` / `スペース` | ブロックを回転 |

### ゲームルール
1. 上から落ちてくる動物の顔ブロックを操作
2. 横一列を埋めるとラインが消去されスコア獲得
3. ブロックが上まで積み上がるとゲームオーバー
4. レベルが上がると落下速度が増加

## 🐾 動物キャラクター

| 動物 | テトリミノ | 色合い | 特徴 |
|------|------------|--------|------|
| 🦒 キリン | I (直線) | オレンジ系 | 長い首が特徴的 |
| 🐼 パンダ | O (正方形) | グレー系 | 白黒の愛らしい顔 |
| 🐘 ゾウ | T (T字) | 紫系 | 大きな耳が印象的 |
| 🐵 サル | S (S字) | 茶系 | いたずらっぽい表情 |
| 🦁 ライオン | Z (Z字) | 黄系 | 立派なたてがみ |
| 🐧 ペンギン | J (J字) | 青系 | つぶらな瞳が可愛い |
| 🐰 ウサギ | L (L字) | ピンク系 | 長い耳がチャームポイント |

## 🏗️ プロジェクト構造

```
animal-tetris/
├── public/                 # 静的ファイル
├── src/
│   ├── assets/            # アセットファイル
│   │   ├── animal_patterns/  # 動物の顔画像
│   │   ├── sounds/           # 効果音ファイル
│   │   └── background.png    # 背景画像
│   ├── components/        # Reactコンポーネント
│   │   └── Tetris.jsx     # メインゲームコンポーネント
│   ├── App.jsx           # アプリケーションルート
│   ├── App.css           # カスタムスタイル
│   └── main.jsx          # エントリーポイント
├── dist/                 # ビルド出力
├── README.md            # このファイル
├── package.json         # プロジェクト設定
└── vite.config.js       # Vite設定
```

## 🎨 カスタマイズ

### 動物の顔を変更
`src/assets/animal_patterns/` ディレクトリの画像ファイルを置き換えることで、異なる動物の顔を使用できます。

### 色とスタイルの変更
`src/App.css` ファイルでカスタムスタイルを編集できます。Tailwind CSSクラスも使用可能です。

### 効果音の変更
`src/assets/sounds/` ディレクトリの音声ファイルを置き換えることで、異なる効果音を使用できます。

## 🧪 テスト

### 手動テスト
- ✅ 全ゲーム操作（移動、回転、ハードドロップ）
- ✅ UI/UX（レスポンシブデザイン、アニメーション）
- ✅ ブラウザ互換性（Chrome, Firefox, Safari, Edge）
- ✅ モバイル対応（iOS Safari, Android Chrome）

### テスト結果
詳細なテスト結果は `test_results_final.md` を参照してください。

## 🚀 デプロイメント

### 静的サイトホスティング
このプロジェクトは静的サイトとしてデプロイ可能です：

- **Vercel** - `vercel --prod`
- **Netlify** - ドラッグ&ドロップでdistフォルダをアップロード
- **GitHub Pages** - GitHub Actionsでの自動デプロイ
- **Firebase Hosting** - `firebase deploy`

### 環境変数
現在、環境変数は不要です。全てのアセットは静的ファイルとして含まれています。

## 🤝 コントリビューション

プルリクエストやイシューの報告を歓迎します！

### 開発ガイドライン
1. フォークしてブランチを作成
2. 変更を実装
3. テストを実行
4. プルリクエストを作成

### コードスタイル
- ESLintルールに従う
- Prettierでフォーマット
- コンポーネントは関数型で記述
- CSSはTailwind CSS優先

## 📝 ライセンス

このプロジェクトは [MIT License](LICENSE) の下で公開されています。

## 🙏 謝辞

- **React Team** - 素晴らしいフレームワークの提供
- **Vite Team** - 高速な開発体験の実現
- **Tailwind CSS Team** - 美しいスタイリングシステム
- **shadcn/ui** - 高品質なUIコンポーネント

## 📞 サポート

質問やサポートが必要な場合は、以下の方法でお気軽にお問い合わせください：

- **Issues**: [GitHub Issues](https://github.com/your-username/animal-tetris/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/animal-tetris/discussions)

## 🔄 更新履歴

### v1.1.0 (2025-09-08)
- ✅ ハードドロップ機能の修正（一気に最下段まで落下）
- ✅ 動物の顔デザインの改善（1ブロック1動物の顔）
- ✅ 完全日本語対応
- ✅ レイアウト改善（右側縦配置）
- ✅ スクロール防止機能

### v1.0.0 (2025-09-08)
- 🎉 初回リリース
- ✅ 基本的なテトリス機能
- ✅ 7種類の動物柄ブロック
- ✅ レスポンシブデザイン
- ✅ 効果音対応

---

**🎮 Animal Tetrisで楽しいゲーム体験をお楽しみください！** 🐾

*Made with ❤️ by Manus AI*

