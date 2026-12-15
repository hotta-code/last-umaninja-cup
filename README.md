# LAST馬忍者CUP とまとぅー王国杯 特設サイト

GitHub Pages向けの静的サイトです。ビルド作業や有料サービスは不要です。

## 更新方法

- 賞品スポンサー: `site-data.js` の `sponsors` に `["表示名", "画像ファイル名"]` を追加し、画像を `assets/` に置きます。
- 冠スポンサー: `index.html` の `#title` セクションを更新します。
- 出走馬: `assets/asset22.webp` を差し替えるか、`#horses` セクションにカードを追加します。
- スケジュール: `assets/asset23.webp` を差し替えるか、`#schedule` セクションを編集します。
- レース結果: `index.html` の `#results` に結果画像または結果表を追加します。
- ルール: `index.html` の `#rules` の準備中表示を本文に置き換えます。

画像の推奨形式はWebP、動画はMP4です。ファイル名は半角英数字にし、参照パスは大文字・小文字まで一致させてください。

## GitHub Pages

リポジトリの **Settings → Pages** で、**Deploy from a branch**、ブランチ **main**、フォルダー **/(root)** を選択します。公開URLは通常 `https://<ユーザー名>.github.io/last-umaninja-cup/` です。
