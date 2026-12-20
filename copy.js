import { local } from "./places.js";

const labels = {
  hint: "滚动鼠标滚轮缩放，拖动地图探索|滾動滑鼠滾輪縮放，拖曳地圖探索|Scroll to zoom, drag to explore|ホイールで拡大縮小、ドラッグで移動|휠로 확대하고 드래그하여 이동하세요|Mit dem Mausrad zoomen, zum Erkunden ziehen|Zoomez avec la molette, glissez pour explorer|Usa la rotella per lo zoom e trascina per esplorare",
  pocket: "小马国旅行指南|小馬國旅行指南|A pocket guide to Equestria|エクエストリア旅行ガイド|이퀘스트리아 여행 안내서|Reiseführer für Equestria|Guide de voyage en Equestria|Guida di Equestria",
  map: "小马国地图|小馬國地圖|Map of Equestria|エクエストリアの地図|이퀘스트리아 지도|Karte von Equestria|Carte d’Equestria|Mappa di Equestria",
  privacy: "隐私政策|隱私權政策|Privacy policy|プライバシーポリシー|개인정보 처리방침|Datenschutz|Confidentialité|Informativa sulla privacy",
  copied: "已复制|已複製|Copied|コピーしました|복사했습니다|Kopiert|Copié|Copiato",
  close: "关闭|關閉|Close|閉じる|닫기|Schließen|Fermer|Chiudi",
  language: "切换语言|切換語言|Language|言語を変更|언어 변경|Sprache|Langue|Lingua",
  source: "地图原画|地圖原畫|Map artwork|地図の原画|지도 원화|Kartenillustration|Carte originale|Mappa originale",
  more: "作品与隐私说明|作品與隱私說明|Credits and privacy|作品とプライバシー|작품 및 개인정보|Werke und Datenschutz|Crédits et confidentialité|Crediti e privacy",
};
export const word = (key, lang) => local(labels[key], lang);

// Keep this in step with the actual page requests and the shared Hachi embed.
export const privacy = {
  zh: [
    "你可以直接浏览地图，无需登录。页面不会请求你的位置。缩放、拖动和打开窗格都在浏览器里完成，语言由网址决定。点击复制时，页面只把选中的公开账号或群号写入剪贴板，不读取原有内容。",
    "本站托管在 GitHub Pages。加载网页时，托管服务会收到 IP 地址等连接信息。站点助手 Hachi 来自 site.hachile.org，会收到当前页面路径和语言。地图本身没有加入访问统计脚本。",
    "打开页面会连接 YouTube 和 Google，加载播放器并尝试自动播放。即使还没点播放，服务方也可能收到 IP 地址、浏览器和来源站点信息。播放时可能使用 Cookie 或本地存储。你可以暂停或收起播放器。",
    "点击曲名、地名或友链可能打开其他网站，届时适用对方的隐私政策。地图、音乐和字体的权利归各自权利人。如有疑问，可在温蹄华找到我的联系方式。"
  ],
  fz: [
    "瀏覽地圖不必登入，網頁不會要求你提供位置。縮放、拖曳和開啟視窗都在瀏覽器中完成，語言由網址決定。按下複製時，只會把選取的公開帳號或群號寫入剪貼簿，不會讀取原有內容。",
    "本站託管於 GitHub Pages。載入網頁時，主機服務會收到 IP 位址等連線資訊。來自 site.hachile.org 的站點助手 Hachi 會收到目前的頁面路徑和語言。地圖本身沒有加入流量分析程式。",
    "開啟網頁時會連線到 YouTube 和 Google，載入播放器並嘗試自動播放。即使尚未播放，服務商也可能收到 IP 位址、瀏覽器和來源網站資訊。播放時可能使用 Cookie 或本機儲存空間。你可以暫停或收起播放器。",
    "點選曲名、地名或友站連結可能開啟其他網站，屆時適用對方的隱私權政策。地圖、音樂和字型的權利歸各自權利人。如有疑問，可在溫蹄華找到我的聯絡方式。"
  ],
  en: [
    "You can explore without signing in or sharing your location. Zooming, panning and opening panels happen in your browser. The URL sets the language. Copy buttons write only the public ID you select and never read your clipboard.",
    "GitHub Pages hosts this site and receives connection details such as your IP address. Hachi, the guide from site.hachile.org, receives the page path and language. The map has no analytics script.",
    "On load, the player connects to YouTube and Google and tries to start playing. Even before playback they may receive your IP address, browser details and referring site. Playback may use cookies or local storage. You can pause or collapse the player.",
    "Song titles, places and friend links can open sites with their own privacy policies. The map, music and fonts belong to their respective rights holders. For questions, find my contact details in Vanhoover."
  ],
  ja: [
    "ログインも位置情報の提供も不要です。地図の拡大縮小、移動、パネルの表示はブラウザ内で行い、言語は URL で決まります。コピー操作では選んだ公開 ID だけを書き込み、クリップボードの内容は読み取りません。",
    "配信元の GitHub Pages は IP アドレスなどの接続情報を受け取ります。site.hachile.org の案内役 Hachi にはページのパスと言語が渡ります。地図にアクセス解析用スクリプトはありません。",
    "ページを開くと YouTube と Google に接続し、自動再生を試みます。再生前でも IP アドレス、ブラウザ、参照元サイトの情報が送信される場合があります。再生時に Cookie やローカルストレージが使われることがあります。一時停止や折りたたみが可能です。",
    "曲名、地名、友人のリンクから別のサイトを開くと、移動先の方針が適用されます。地図、音楽、フォントの権利は各権利者に帰属します。お問い合わせ先はヴァンフーバーにあります。"
  ],
  ko: [
    "로그인하거나 위치를 공유할 필요가 없습니다. 지도 확대, 이동, 창 열기는 브라우저에서 처리하며 언어는 URL로 정합니다. 복사 버튼은 선택한 공개 ID만 기록하고 클립보드를 읽지 않습니다.",
    "호스팅 서비스인 GitHub Pages는 IP 주소 등의 연결 정보를 받습니다. site.hachile.org의 안내 도우미 Hachi는 페이지 경로와 언어를 받습니다. 지도에 별도 방문 분석 스크립트는 없습니다.",
    "페이지가 열리면 YouTube와 Google에 연결하여 자동 재생을 시도합니다. 재생 전에도 IP 주소, 브라우저, 참조 사이트 정보가 전송될 수 있습니다. 재생 시 쿠키나 로컬 저장소를 사용할 수 있습니다. 재생을 멈추거나 플레이어를 접을 수 있습니다.",
    "곡명이나 지명, 친구 링크로 이동한 사이트에는 해당 사이트의 개인정보 처리방침이 적용됩니다. 지도, 음악, 글꼴의 권리는 각 권리자에게 있습니다. 문의처는 밴후버에서 확인하세요."
  ],
  de: [
    "Die Karte braucht weder Anmeldung noch Standort. Zoomen, Verschieben und Öffnen der Fenster laufen im Browser. Die URL bestimmt die Sprache. Kopieren schreibt nur die gewählte öffentliche Kennung und liest die Zwischenablage nicht aus.",
    "GitHub Pages stellt die Seite bereit und erhält Verbindungsdaten wie die IP-Adresse. Hachi von site.hachile.org erhält den Seitenpfad und die Sprache. Die Karte enthält kein Analyseskript.",
    "Beim Laden verbindet sich der Player mit YouTube und Google und versucht, Musik abzuspielen. Auch vorher können IP-Adresse, Browserdaten und Herkunftsseite übertragen werden. Bei der Wiedergabe können Cookies oder lokaler Speicher zum Einsatz kommen. Du kannst pausieren oder den Player einklappen.",
    "Für verlinkte Seiten gelten deren eigene Datenschutzregeln. Die Rechte an Karte, Musik und Schriften liegen bei den jeweiligen Rechteinhabern. Bei Fragen findest du meine Kontaktdaten in Vanhoover."
  ],
  fr: [
    "Aucun compte ni accès à votre position n’est nécessaire. Le zoom, le déplacement et les volets fonctionnent dans votre navigateur. L’URL fixe la langue. Le bouton de copie écrit uniquement l’identifiant public choisi sans lire le presse-papiers.",
    "GitHub Pages héberge le site et reçoit des données de connexion telles que votre adresse IP. Hachi, le guide de site.hachile.org, reçoit le chemin de la page et la langue. La carte ne contient aucun script de mesure d’audience.",
    "Au chargement, le lecteur se connecte à YouTube et à Google et tente de lancer la musique. Ils peuvent recevoir votre adresse IP, des informations sur votre navigateur et le site d’origine avant même la lecture. La lecture peut utiliser des cookies ou le stockage local. Vous pouvez suspendre la lecture ou replier le lecteur.",
    "Les liens des morceaux, des lieux et des amis peuvent ouvrir des sites ayant leur propre politique. Les droits sur la carte, les morceaux et les polices appartiennent à leurs titulaires. Mes coordonnées se trouvent à Vanhoover."
  ],
  it: [
    "Non occorre accedere né condividere la posizione. Zoom, spostamenti e pannelli funzionano nel browser. La lingua dipende dall’URL. Il pulsante di copia scrive solo l’ID pubblico scelto e non legge gli appunti.",
    "GitHub Pages ospita il sito e riceve dati di connessione come l’indirizzo IP. Hachi, la guida di site.hachile.org, riceve il percorso della pagina e la lingua. La mappa non usa script di analisi delle visite.",
    "Al caricamento, il lettore si collega a YouTube e Google e prova ad avviare la musica. Anche prima della riproduzione possono ricevere l’indirizzo IP, informazioni sul browser e il sito di provenienza. La riproduzione può usare cookie o memoria locale. Puoi mettere in pausa o ridurre il lettore.",
    "I collegamenti dei brani, dei luoghi e degli amici possono aprire siti con proprie regole sulla privacy. I diritti su mappa, musica e caratteri appartengono ai rispettivi titolari. Per domande trovi i miei contatti a Vanhoover."
  ]
};
