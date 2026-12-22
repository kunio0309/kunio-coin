// コインの「使う」メニュー。コインアプリとコイン係（エックスサーバー）の両方がこのファイルを読みます。
// 書き方の決まり：JSON（キーも文字も " で囲む）。最後の ]; まで消さないでください。
window.USE_ITEMS = [
 { "id": "consult-30", "icon": "🤝", "name": "個別面談（30分）", "sub": "KUNIOと1対1", "prices": { "gold": 10000, "silver": 15000, "bronze": 20000 }},
 { "id": "consult-work", "icon": "🤝", "name": "個別面談＋一緒に作業（1時間）", "sub": "面談後に実作業もサポート", "prices": { "gold": 28000, "silver": 35000, "bronze": 50000 }},
 { "id": "dinner", "icon": "🍽️", "name": "KUNIOと高級ディナー", "sub": "1人2万〜4万の高級料理を無料でKUNIOと食べに行きます。時間はKUNIOと相談。", "prices": { "gold": 30000, "silver": 45000, "bronze": 60000 }},
 { "id": "manga", "icon": "🎨", "name": "漫画作成（10ページ程度）", "sub": "オリジナル漫画を制作", "prices": { "gold": 20000, "silver": 30000, "bronze": 50000 }},
 { "id": "rental-day", "icon": "👑", "name": "KUNIO一日レンタル", "sub": "内容・地域により要相談", "prices": null},
 { "id": "summon", "icon": "👑", "name": "KUNIO召喚 通常（6時間）", "sub": "KUNIOが直接手伝いに来る", "prices": { "gold": 30000, "silver": 45000, "bronze": 60000 }},
 { "id": "summon-truck", "icon": "🚛", "name": "KUNIO召喚 トラック（6時間）", "sub": "地域により要相談", "prices": null},
 { "id": "youtube", "icon": "▶️", "name": "YouTube＋メルマガでKUNIOに無料作業員の募集を依頼", "sub": "YouTubeとメルマガの両方で告知。作業員が0の場合は次回の告知無料", "prices": { "gold": 8000, "silver": 12000, "bronze": 16000 }},
 { "id": "mail", "icon": "📧", "name": "メルマガでKUNIOに無料作業員の募集を依頼", "sub": "KUNIOのメルマガで告知", "prices": { "gold": 5000, "silver": 8000, "bronze": 10000 }},
 { "id": "lp-real-estate", "icon": "🏢", "name": "営業ツール（不動産業者向け）", "sub": "営業用ページとチラシ用QRコードを作成（初回のみコイン）", "prices": { "gold": 1000, "silver": 2000, "bronze": 3000 }, "type": "lp-tool"},
 { "id": "lp-shigyo", "icon": "🏢", "name": "営業ツール（税理士・司法書士向け）", "sub": "先生に配るチラシとページ、先生がお客様に渡すチラシとページを作成（初回のみコイン）", "prices": { "gold": 1000, "silver": 2000, "bronze": 3000 }, "type": "lp-tool"},
 { "id": "lp-reform", "icon": "🏢", "name": "営業ツール（リフォーム業者向け）", "sub": "リフォーム会社・工務店に配るチラシとページ、業者さんがお客様に渡すチラシとページを作成（初回のみコイン）", "prices": { "gold": 1000, "silver": 2000, "bronze": 3000 }, "type": "lp-tool"},
 { "id": "lp-sogi", "icon": "🕊️", "name": "営業ツール（葬儀社向け）", "sub": "葬儀社に配るチラシとページ、葬儀社がご遺族に渡すチラシとページを作成（初回のみコイン）", "prices": { "gold": 1000, "silver": 2000, "bronze": 3000 }, "type": "lp-tool"},
 { "id": "lp-kaitai", "icon": "🏗️", "name": "営業ツール（解体業者向け）", "sub": "解体業者に配るチラシと営業ページを作成（初回のみコイン）", "prices": { "gold": 1000, "silver": 2000, "bronze": 3000 }, "type": "lp-tool"},
 { "id": "lp-kaitori", "icon": "💍", "name": "営業ツール（買取店向け）", "sub": "貴金属・ブランドの買取店に配るチラシとページ、買取店がお客様に渡すチラシとページを作成（初回のみコイン）", "prices": { "gold": 1000, "silver": 2000, "bronze": 3000 }, "type": "lp-tool"},
 { "id": "gyoshu-kensaku", "icon": "🔍", "name": "業種検索ツール", "sub": "近くの業者を地図で探して、訪問・電話の記録とメモが残せます。リサイクラーズは60日・卒業生は30日使えて、その間に現地で10件記録すると次の期間も自動で無料延長。ゼロコストリサイクラーズは無料", "prices": { "gold": 0, "silver": 2000, "bronze": 5000 }, "type": "tool-access", "rankOnly": ["silver", "bronze"]},
 { "id": "zoom-ebay-1101", "icon": "📹", "name": "ダイスケさんイーベイ勉強会（11/1）", "sub": "11/1(土) 20:00〜 Zoom参加", "prices": { "gold": 0, "silver": 1000, "bronze": 2000 }, "type": "zoom", "zoomEventId": "ebay-1101", "zoomExpiry": "2026-11-02"},
 { "id": "nijikai-1116", "icon": "🍻", "name": "11/16 二次会参加費", "sub": "11/16(日)｜ゼロコスト・リサイクラーズ: 2,200枚 ／ 卒業生: 4,400枚", "prices": { "gold": 2200, "silver": 2200, "bronze": 4400 }, "type": "event", "eventId": "nijikai-1116", "eventExpiry": "2026-11-16"},
 { "id": "nijikai-1223", "icon": "🍻", "name": "12/23 二次会参加費", "sub": "12/23(水) 20:45〜 韓国料理 トンマッコル 上野店｜ゼロコスト・リサイクラーズ: 2,750枚 ／ 卒業生: 5,500枚", "prices": { "gold": 2750, "silver": 2750, "bronze": 5500 }, "type": "event", "eventId": "nijikai-1223", "eventExpiry": "2026-12-23", "dateLabel": "12/23（水）20:45〜", "place": "韓国料理 トンマッコル 上野店", "placeUrl": "https://tonmakkori-ueno.foodre.jp/", "bandUrl": "https://band.us/band/97842858/post/956"}
];
