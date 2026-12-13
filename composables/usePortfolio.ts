export const usePortfolio = () => {
    const profile = {
        name: 'ishi720',
        bio: '休日は、無駄なものを開発しているオカメインコです。革新的なアイデアや文化は、無駄から生まれると思ってます。',
        avatar: '/images/ishi720_profile.jpeg',
    }

    const socials = [
        { name: 'GitHub', url: 'https://github.com/ishi720' },
        { name: 'Qiita', url: 'https://qiita.com/ishi720' },
        { name: 'Zenn', url: 'https://zenn.dev/ishi720' },
        { name: 'Note', url: 'https://note.com/ishi720' },
        { name: 'npm', url: 'https://www.npmjs.com/~ishi720' },
        { name: 'Packagist', url: 'https://packagist.org/users/ishi720/' },
        { name: 'VS Marketplace', url: 'https://marketplace.visualstudio.com/publishers/ishi720' },
        { name: 'LINE Store', url: 'https://store.line.me/stickershop/author/5872119/ja' },
    ]

    const developments = [
        { title: 'ポケモンパーティメーカー', url: 'https://ppm.suisui.fun/', image: 'ppm.png', description: 'ポケモンをランダムで選出します。しりとり選出機能もあります。', techs: ['PHP', 'JavaScript'] },
        { title: 'Collatz Visualization', url: 'https://ishi720.github.io/collatz_visualization/', image: 'collatz_visualization.png', description: '未解決問題のひとつであるコラッツ問題をvis.jsを用いて視覚化しました。', techs: ['JavaScript', 'Vue'] },
        { title: "Let's Typo", url: 'https://ishi720.github.io/make_typo/', image: 'lets_typo.png', description: 'タイポグリセミア現象を使った、文章変換サービスです。', techs: ['JavaScript'] },
        { title: '正規表現シミュレーター', url: 'https://ishi720.github.io/regexp/', image: 'regexp.png', description: 'Angular.jsを利用して作成しました。リアルタイムに正規表現のシミュレーションができます。', techs: ['JavaScript', 'Angular'] },
        { title: 'コイントスの統計', url: 'https://ishi720.github.io/cointoss_statistics/dist/', image: 'cointoss_statistics.png', description: 'コイントスのシミュレートし、二項分布のグラフをchart.jsを用いて表現しました。', techs: ['JavaScript'] },
        { title: 'Qiitaアナリティクス', url: 'https://qiita-api-sample.onrender.com/', image: 'qiita_analytics.png', description: 'Qiitaの記事を日付ごとの「いいね」数でグラフ化しました。', techs: ['JavaScript', 'Python', 'Flask'] },
        { title: 'Numnator', url: 'https://numnator.suisui.fun', image: 'numnator.png', description: '開発途中の数字を当てるゲームです。Vue.jsで作成しています。', techs: ['JavaScript', 'Vue'] },
        { title: 'キーボードUI', url: 'https://ishi720.github.io/keyboardUI/', image: 'keyboardUI.png', description: '自作のWEBキーボードです。かな、ローマ字、ハングルの3種類のキーボードを選択できます。', techs: ['JavaScript'] },
        { title: '子音チェンジャー', url: 'https://consonant-changer.suisui.fun/', image: 'ConsonantChanger.png', description: '文字の変換ができるサービスです。Go言語のechoフレームワークを使って作成しました。', techs: ['Go', 'Echo'] },
        { title: 'Mechanical Sketcher', url: 'https://ishi720.github.io/mechanical-sketcher/', image: 'mechanical_sketcher.png', description: 'リンク機構の軌道を描画するシミュレーションするプログラムです。p5.jsで作成しました。', techs: ['JavaScript'] },
        { title: '正規表現のスキルチェック', url: 'https://regex-challenge.vercel.app/', image: 'regex-challenge.png', description: '正規表現のスキルをチェックできるサービスです。Reactで作成中です。', techs: ['TypeScript', 'React'] },
        { title: 'レーベンシュタイン距離の検索機能サンプル', url: 'https://levenshtein-distance-search-silk.vercel.app/', image: 'levenshtein-distance-search.png', description: 'Reactでレーベンシュタイン距離を使った検索機能を実装しました。', techs: ['TypeScript', 'React'] },
        { title: '4点を通る正方形を描く', url: 'https://ishi720.github.io/draw_shapes/', image: 'draw_shapes.png', description: 'p5.jsを用いて、移動する4点を通る正方形を描画するプログラムを作成しました。', techs: ['JavaScript'] },
        { title: '2048パズル', url: 'https://two048puzzle-1.onrender.com/', image: '2048puzzle.png', description: 'Reactとp5.jsで2048パズルを作成しました。', techs: ['JavaScript', 'React'] },
        { title: 'モールス信号シミュレーター', url: 'https://morse-code-simulator-seven.vercel.app/', image: 'morse-code-simulator.png', description: 'モールス信号のシミュレーターをReactで作成しました。', techs: ['JavaScript', 'React'] },
        { title: '3Dマインスイーパー', url: 'https://minesweeper3d.suisui.fun/', image: 'MineSweeper3d.png', description: 'Three.jsで3Dマインスイーパーを作成しました。', techs: ['JavaScript'] },
        { title: 'WEBラテアート', url: 'https://ishi720.github.io/web-latte-art/', image: 'web-latte-art.png', description: 'ブラウザでラテアートが楽しめる、流体シミュレーションアプリケーションです。', techs: ['JavaScript'] },
        { title: 'ラバーペンシル現象', url: 'https://ishi720.github.io/RubberPencilIllusion/', image: 'RubberPencilIllusion.png', description: 'ラバーペンシル現象の錯覚を再現したWebアプリケーションです。', techs: ['JavaScript'] },
        { title: '4目並べ', url: 'https://play.unity.com/ja/games/d623ce55-a4fa-44f6-9733-d2912f7c07df/connect4', image: 'connect4.png', description: 'Unityで作成した4目並べです。', techs: ['C#', 'Unity'] },
        { title: 'ハニカム構造マインスイパー', url: 'https://ishi720.github.io/MineSweeperHoneycomb/', image: 'MineSweeperHoneycomb.png', description: 'ハニカム構造のマインスイーパーです。', techs: ['JavaScript'] },
        { title: 'ハニカム構造リバーシ', url: 'https://ishi720.github.io/HoneycombReversi/', image: 'HoneycombReversi.png', description: 'ハニカム構造リバーシです。CPUも実装しています。', techs: ['JavaScript', 'React'] },
        { title: 'Honeycomb Pixel Art', url: 'https://honeycomb-pixel-art.vercel.app/', image: 'HoneycombPixelArt.png', description: '画像ファイルをハニカムピクセルに変換するサービスです。', techs: ['JavaScript', 'React'] },
        { title: 'Polygonal Geometric Pattern', url: 'https://ishi720.github.io/PolygonalGeometricPattern/', image: 'PolygonalGeometricPattern.png', description: '多角形の辺上を移動する点から生成される幾何学的パターンを可視化するサービスです。', techs: ['JavaScript'] },
        { title: 'ReuleauxPhysics', url: 'https://ishi720.github.io/ReuleauxPhysics/', image: 'ReuleauxPhysics.png', description: 'ルーローの三角形の物理シミュレーションです。', techs: ['JavaScript'] },
        { title: 'Tech Catalog', url: 'https://ishi720.github.io/tech-catalog/', image: 'tech-catalog.png', description: 'プログラミング技術一覧をまとめたサービスです。', techs: ['JavaScript', 'Nuxt', 'Vue'] },
        { title: '音程検出', url: 'https://ishi720.github.io/pitch-detector/', image: 'pitch-detector.png', description: '音程を検出するサービスです。', techs: ['JavaScript', 'Next.js'] },
        { title: 'ホテリングの法則シミュレーター', url: 'https://ishi720.github.io/hotelling-sim/', image: 'hotelling-sim.png', description: 'ホテリングの法則をシミュレートするサービスです。', techs: ['JavaScript', 'Nuxt', 'Vue'] },
        { title: '白は、どこまで白か。', url: 'https://ishi720.github.io/white_boundary_simulator/', image: 'white_boundary_simulator.png', description: '白が200色あるか確かめるシミュレータです', techs: ['JavaScript'] },
        { title: '反復横跳びチャレンジ', url: 'https://ishi720.github.io/side_steps/', image: 'side_steps.png', description: '反復横跳びのミニゲームです', techs: ['JavaScript'] },
        { title: 'Shifting Corkboard', url: 'https://ishi720.github.io/shifting-corkboard-viewer/', image: 'shifting-corkboard-viewer.png', description: '動くコルクボードを作れます。データはブラウザ上に保存しているので他人に見られることもありません', techs: ['JavaScript', 'Svelte'] },
        { title: '紙を破く', url: 'https://ishi720.github.io/paper-tear/', image: 'paper-tear.png', description: '紙を破けます', techs: ['JavaScript', 'Svelte'] },
        { title: 'HPバーシミュレーター', url: 'https://ishi720.github.io/hp-bar-simulator/', image: 'hp-bar-simulator.png', description: 'HPバーの動作をシミュレートするサービスです。', techs: ['JavaScript', 'Svelte'] },
        { title: 'デフラグ・ビジュアライザー', url: 'https://ishi720.github.io/defrag-visualizer/', image: 'defrag-visualizer.png', description: 'ディスクの断片化と、デフラグで並べ直す様子をブラウザで見える化するツールです。', techs: ['JavaScript', 'Alpine.js'] },
        { title: 'Relatime', url: 'https://ishi720.github.io/relatime/', image: 'relatime.png', description: 'relation（関係）＋ time（時間）。時系列で変わる人物の相関図を作るWebアプリです。', techs: ['TypeScript', 'Next.js'] },
        { title: 'コイン回転のパラドックス シミュレーター', url: 'https://ishi720.github.io/coin-rotation-paradox-simulator/', image: 'coin-rotation-paradox-simulator.png', description: 'コイン回転のパラドックスをシミュレートするサービスです。', techs: ['JavaScript', 'Svelte'] },
        { title: '病院から最寄りの薬局距離', url: 'https://ishi720.github.io/pharmacy-hospital-distance/', image: 'pharmacy-hospital-distance.png', description: '薬局と病院の距離を可視化するサービスです。', techs: ['JavaScript', 'Svelte'] },
        { title: 'ぱたぱたカプセル', url: 'https://ishi720.github.io/tumble-pill/', image: 'tumble-pill.png', description: '球の入ったカプセルがぱたぱた転がる物理シミュレーションです。', techs: ['JavaScript', 'Svelte'] },
        { title: '座席シミュレーター', url: 'https://ishi720.github.io/seat-simulator/', image: 'seat-simulator.png', description: 'どの席が一番使われるのかを確かめるシミュレーターです。', techs: ['JavaScript'] },
        { title: '球体のカフェウォール錯視', url: 'https://ishi720.github.io/cafe-wall-sphere/', image: 'cafe-wall-sphere.png', description: 'カフェウォール錯視を球体に貼り付けて表示するサービスです。', techs: ['JavaScript'] },
        { title: 'コエドロップ', url: 'https://ishi720.github.io/koedrop/', image: 'koedrop.png', description: '話した言葉が文字になって降ってくる音声認識アプリです。', techs: ['JavaScript', 'Svelte'] },
    ]

    const chromeExtensions = [
        { title: 'Feeduck', url: 'https://chromewebstore.google.com/detail/feeduck/alfjohbjhjgkcmgecbhjcjhhkiphccne', image: 'feeduck-chrome-extension.png', description: 'RSSフィードを表示するChrome拡張機能です。', techs: ['JavaScript'] },
    ];

    const vscodeExtensions = [
        { title: 'Mirror Text (鏡文字)', url: 'https://marketplace.visualstudio.com/items?itemName=ishi720.mirror-text', description: 'エディタ上のテキストを鏡文字で表示するVSCode拡張機能です。1文字ずつ反転するモードと行全体を反転するモードがあります。', techs: ['JavaScript'] },
    ];

    const lineStamps = [
        { title: 'うちのドラム式', url: 'https://store.line.me/stickershop/product/32539347/ja', image: 'linestamp_DrumType.png', description: 'ドラム式洗濯機のキャラクターです。 見ての通りマイペースです。' },
    ];

    const npmPackages = [
        {
            name: 'jquery-textfit',
            url: 'https://www.npmjs.com/package/jquery-textfit',
            github: 'https://github.com/ishi720/jquery-textfit',
            description: 'textfitjsのjQuery版。要素からはみ出た文字を削って省略記号をつけるjQueryプラグインです。',
            techs: ['JavaScript', 'jQuery'],
            version: '1.1.1'
        },
        {
            name: 'gulp-package-version-format',
            url: 'https://www.npmjs.com/package/gulp-package-version-format',
            github: 'https://github.com/ishi720/gulp-package-version-format',
            description: 'Gulpプラグイン。package.jsonのバージョンを指定された形式で更新できます。',
            techs: ['JavaScript', 'Gulp'],
            version: '1.6.1'
        },
        {
            name: 'pake-style',
            url: 'https://www.npmjs.com/package/pake-style',
            github: 'https://github.com/ishi720/pake-style',
            description: '時間差で順番に動いていくアニメーションのスタイルです。',
            techs: ['CSS'],
            version: '1.0.5'
        },
        {
            name: 'textfit',
            url: 'https://www.npmjs.com/package/textfitjs',
            github: 'https://github.com/ishi720/textfitJS',
            description: '要素からはみ出た文字を削って省略記号をつけるJavaScriptライブラリです。',
            techs: ['JavaScript'],
            version: '2.0.1'
        },
        {
            name: 'gaming-css',
            url: 'https://www.npmjs.com/package/gaming-css',
            github: 'https://github.com/ishi720/gaming-css',
            description: 'ゲーミングなスタイリングするCSSです',
            techs: ['CSS'],
            version: '1.0.2'
        },

    ]

    const composerPackages = [
        {
            name: 'bysensor-gacha',
            url: 'https://packagist.org/packages/ishi720/bysensor-gacha',
            github: 'https://github.com/ishi720/bysensor-gacha',
            description: '集めるほど持っていない観光地が出にくくなる、物欲センサー搭載のガチャライブラリです。',
            techs: ['PHP'],
            version: '1.0.0'
        },
    ]

    const skills = [
        { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg', level: 90 },
        { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg', level: 90 },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', level: 80 },
        { name: 'Python3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', level: 50 },
        { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg', level: 60 },
        { name: 'Ruby', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ruby/ruby-original.svg', level: 20 },
        { name: 'Go', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original-wordmark.svg', level: 20 },
        { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg', level: 10 },
    ]

    const article_platforms = [
        { title: 'Qiita', url: 'https://qiita.com/ishi720'},
        { title: 'Zenn', url: 'https://zenn.dev/ishi720'},
    ]

  return { profile, socials, developments, chromeExtensions, vscodeExtensions, lineStamps, npmPackages, composerPackages, skills, article_platforms }
}
