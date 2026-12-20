// The existing Chinese and English are supplied in the markup; each row adds six translations.
const locales = ["fz", "ja", "ko", "de", "fr", "it"];
const translations = {
  "小马谷名册": [
    "小馬谷名冊",
    "ポニービルの案内帳",
    "포니빌 안내",
    "Ponyville-Verzeichnis",
    "Annuaire de Ponyville",
    "Guida a Ponyville"
  ],
  "我建立或参与的小马社群，以及常来往的朋友。点击群号即可复制。": [
    "這些是我建立或參與的小馬社群，以及常來往的朋友。點選 QQ 群號即可複製。",
    "私が運営・参加しているポニーのコミュニティと、親しくしている友人のサイトです。QQ のグループ番号はクリックでコピーできます。",
    "제가 운영하거나 참여하는 포니 모임과 친하게 지내는 친구들의 사이트입니다. QQ 그룹 번호를 누르면 복사할 수 있어요.",
    "Hier findest du Pony-Gruppen, die ich leite oder in denen ich aktiv bin, und die Seiten von Freunden. Klicke auf eine QQ-Gruppennummer, um sie zu kopieren.",
    "Voici les communautés de poneys que j’anime ou que je fréquente, ainsi que les sites de mes amis. Cliquez sur le numéro d’un groupe QQ pour le copier.",
    "Qui trovi le comunità di pony che gestisco o frequento e i siti dei miei amici. Fai clic sul numero di un gruppo QQ per copiarlo."
  ],
  "查看更多群请访问": [
    "查看更多群組",
    "ほかのグループを見る",
    "다른 그룹 보기",
    "Weitere Gruppen",
    "Voir les autres groupes",
    "Altri gruppi"
  ],
  "查看我的 bot 请访问": [
    "查看我的 bot",
    "私の bot を見る",
    "내 봇 보기",
    "Meine Bots",
    "Voir mes bots",
    "I miei bot"
  ],
  "小马社群": [
    "小馬社群",
    "ポニーのコミュニティ",
    "포니 커뮤니티",
    "Pony-Gruppen",
    "Communautés de poneys",
    "Comunità di pony"
  ],
  "4chan /mlpol/ 群": [
    "4chan /mlpol/ 群組",
    "4chan /mlpol/ グループ",
    "4chan /mlpol/ 그룹",
    "4chan-Gruppe /mlpol/",
    "Groupe 4chan /mlpol/",
    "Gruppo 4chan /mlpol/"
  ],
  "上海小马聚会群": [
    "上海小馬聚會群",
    "上海ブロニーミートアップ",
    "상하이 브로니 오프라인 모임",
    "Brony-Treffen in Shanghai",
    "Rencontres de bronies à Shanghai",
    "Incontri brony a Shanghai"
  ],
  "友谊优化器 · Brony AI 交流群": [
    "友誼優化器（Brony AI 交流群）",
    "Friendship Optimizers（Brony AI 交流会）",
    "Friendship Optimizers (브로니 AI 모임)",
    "The Friendship Optimizers (Brony-KI-Gruppe)",
    "The Friendship Optimizers (groupe brony sur l’IA)",
    "The Friendship Optimizers (gruppo brony sull’IA)"
  ],
  "小马环游世界 · 旅行与布偶摄影": [
    "小馬環遊世界（旅行與布偶攝影）",
    "Ponies Around the World（旅とぬい撮り）",
    "Ponies Around the World (여행과 인형 사진)",
    "Ponies Around the World (Reisen und Plüschtierfotografie)",
    "Ponies Around the World (voyages et photos de peluches)",
    "Ponies Around the World (viaggi e foto di peluche)"
  ],
  "小马贴贴群": [
    "小馬貼貼群",
    "ポニーのハグの会",
    "포니 포옹 모임",
    "Pony-Kuschelgruppe",
    "Groupe de câlins entre poneys",
    "Gruppo abbracci tra pony"
  ],
  "小马树洞": [
    "小馬樹洞",
    "ポニーの木のうろ",
    "포니의 나무 구멍",
    "Pony-Baumhöhle",
    "Le Creux de l’arbre des poneys",
    "La cavità nell’albero dei pony"
  ],
  "小马交流群": [
    "小馬交流群",
    "ブロニー雑談会",
    "브로니 채팅방",
    "Brony-Chat",
    "Discussion entre bronies",
    "Chat tra brony"
  ],
  "丰饶之角社团": [
    "豐饒之角社團",
    "コルヌコピア・クラブ",
    "코르누코피아 클럽",
    "Cornucopia-Club",
    "Club Cornucopia",
    "Club Cornucopia"
  ],
  "坎特洛特驻地球大使馆": [
    "坎特洛特駐地球大使館",
    "カンタロット駐地球大使館",
    "캔틀롯 지구 대사관",
    "Botschaft von Canterlot auf der Erde",
    "Ambassade de Canterlot sur Terre",
    "Ambasciata di Canterlot sulla Terra"
  ],
  "暗月帝国 / 比较抽象的马群": [
    "暗月帝國 / 比較抽象的馬群",
    "ダークムーン帝国 / かなりシュールなポニーの会",
    "다크 문 제국 / 조금 별난 포니 모임",
    "Dark Moon Empire / eine etwas schräge Pony-Gruppe",
    "Dark Moon Empire / un groupe de poneys plutôt décalé",
    "Dark Moon Empire / un gruppo di pony un po’ surreale"
  ],
  "同济小马谷 · 非本人创建": [
    "同濟小馬谷（由其他成員建立）",
    "同済ポニービル（ほかのメンバーが設立）",
    "퉁지 포니빌 (다른 회원이 개설)",
    "Tongji Ponyville (von anderen Mitgliedern gegründet)",
    "Tongji Ponyville (fondé par d’autres membres)",
    "Tongji Ponyville (fondato da altri membri)"
  ],
  "深圳小马聚会群": [
    "深圳小馬聚會群",
    "深圳ブロニーミートアップ",
    "선전 브로니 오프라인 모임",
    "Brony-Treffen in Shenzhen",
    "Rencontres de bronies à Shenzhen",
    "Incontri brony a Shenzhen"
  ],
  "上海小马交流群": [
    "上海小馬交流群",
    "上海ブロニー雑談会",
    "상하이 브로니 채팅방",
    "Brony-Chat Shanghai",
    "Discussion des bronies de Shanghai",
    "Chat dei brony di Shanghai"
  ],
  "河大附中小马群": [
    "河大附中小馬群",
    "河大附中（HDFZ）のブロニー会",
    "허다부중(HDFZ) 브로니 모임",
    "Brony-Gruppe der HDFZ",
    "Groupe brony de la HDFZ",
    "Gruppo brony della HDFZ"
  ],
  "其他身份": [
    "其他身分",
    "ほかの名義",
    "다른 활동 명의",
    "Weitere Identitäten",
    "Autres identités",
    "Altre identità"
  ],
  "Lyres（运营 /mlpol/）": [
    "Lyres（營運 /mlpol/）",
    "Lyres（/mlpol/ を運営）",
    "Lyres (/mlpol/ 운영)",
    "Lyres (betreibt /mlpol/)",
    "Lyres (administre /mlpol/)",
    "Lyres (gestisce /mlpol/)"
  ],
  "Ponylonia（机器马）": [
    "Ponylonia（機器馬）",
    "Ponylonia（ロボットポニー）",
    "Ponylonia (로봇 포니)",
    "Ponylonia (Roboterpony)",
    "Ponylonia (poney robot)",
    "Ponylonia (pony robot)"
  ],
  "友链": [
    "友站連結",
    "友人のサイト",
    "친구 사이트",
    "Seiten von Freunden",
    "Sites amis",
    "Siti amici"
  ],
  "夏夜流萤": [
    "夏夜流螢",
    "夏夜流螢（Firefly のブログ）",
    "夏夜流萤 (Firefly의 블로그)",
    "Fireflys Blog (夏夜流萤)",
    "Blog de Firefly (夏夜流萤)",
    "Blog di Firefly (夏夜流萤)"
  ],
  "飞萤之火自无梦的长夜亮起。": [
    "飛螢之火自無夢的長夜亮起。",
    "夢のない長い夜に、蛍の光がともる。",
    "꿈 없는 긴 밤에 반딧불이의 불빛이 켜진다.",
    "In einer langen, traumlosen Nacht leuchtet ein Glühwürmchen auf.",
    "Dans la longue nuit sans rêves, une luciole s’allume.",
    "Nella lunga notte senza sogni si accende una lucciola."
  ],
  "Firefly 主题文档": [
    "Firefly 佈景主題文件",
    "Firefly テーマのドキュメント",
    "Firefly 테마 문서",
    "Dokumentation zum Firefly-Theme",
    "Documentation du thème Firefly",
    "Documentazione del tema Firefly"
  ],
  "旧版 Skyblue 档案": [
    "舊版 Skyblue 檔案",
    "Skyblue の旧プロフィール",
    "Skyblue의 예전 프로필",
    "Skyblues früheres Profil",
    "Ancien profil de Skyblue",
    "Vecchio profilo di Skyblue"
  ],
  "查看原身份页与完整文字介绍": [
    "查看原身分頁與完整文字介紹",
    "元のプロフィールと自己紹介の全文を見る",
    "예전 프로필과 자기소개 전문 보기",
    "Zum ursprünglichen Profil und zur vollständigen Vorstellung",
    "Voir le profil d’origine et la présentation complète",
    "Apri il profilo originale e la presentazione completa"
  ],
  "住在上海的蓝色小天马 jushen智能": [
    "住在上海的藍色小天馬 jushen智能",
    "上海に住む青いペガサス、jushen智能",
    "상하이에 사는 파란 페가수스, jushen智能",
    "Ein blauer Pegasus aus Shanghai (jushen智能)",
    "Un petit pégase bleu qui vit à Shanghai (jushen智能)",
    "Un piccolo pegaso blu che vive a Shanghai (jushen智能)"
  ],
  "科研之余，我也是一个Brony。自设是出生在云中城的蓝色小天马，目前在人类世界学习。": [
    "科研之餘，我也是一個 Brony。我的自設是出生在雲中城的藍色小天馬，目前在人類世界學習。",
    "研究のかたわら、ブロニーとしても活動しています。私のポニーソナはクラウズデール生まれの青いペガサスで、今は人間の世界で勉強中です。",
    "연구를 하는 한편 브로니로도 활동해요. 제 포니소나는 클라우즈데일에서 태어난 파란 페가수스이고, 지금은 인간 세계에서 공부하고 있어요.",
    "Neben meiner Forschung bin ich auch Brony. Meine Ponysona ist ein blauer Pegasus, der in Cloudsdale geboren wurde und heute in der Menschenwelt studiert.",
    "En dehors de mes recherches, je suis aussi brony. Mon ponysona est un petit pégase bleu né à Cloudsdale, qui étudie aujourd’hui dans le monde des humains.",
    "Oltre a fare ricerca, sono anche un brony. Il mio ponysona è un piccolo pegaso blu nato a Cloudsdale che oggi studia nel mondo degli umani."
  ],
  "全名 Skyblue Mornbreeze（天蓝晨风）。外国社交媒体上可以叫我 Skyblue，Brony 可以叫我天蓝，而 Furry 则喜欢叫我小蓝。": [
    "全名 Skyblue Mornbreeze（天藍晨風）。在國外的社群媒體上可以叫我 Skyblue，Brony 可以叫我天藍，Furry 則喜歡叫我小藍。",
    "フルネームは Skyblue Mornbreeze（天蓝晨风）。海外の SNS では Skyblue、ブロニーの仲間からは天蓝（Tianlan）、ファーリーの仲間からは小蓝（Little Blue）と呼ばれています。",
    "제 이름은 Skyblue Mornbreeze(天蓝晨风)예요. 해외 SNS에서는 Skyblue라고 불러 주세요. 브로니 친구들은 톈란(天蓝), 퍼리 친구들은 샤오란(小蓝)이라고 불러요.",
    "Mein voller Name ist Skyblue Mornbreeze (天蓝晨风). Auf internationalen Plattformen kannst du mich Skyblue nennen, unter Bronies heiße ich Tianlan (天蓝). Meine Furry-Freunde nennen mich gern Little Blue (小蓝).",
    "Mon nom complet est Skyblue Mornbreeze (天蓝晨风). Sur les réseaux internationaux, vous pouvez m’appeler Skyblue. Les bronies m’appellent Tianlan (天蓝), et mes amis furries préfèrent Little Blue (小蓝).",
    "Il mio nome completo è Skyblue Mornbreeze (天蓝晨风). Sui social internazionali puoi chiamarmi Skyblue. Per i brony sono Tianlan (天蓝), mentre i miei amici furry mi chiamano Little Blue (小蓝)."
  ],
  "我也活跃在 tulpa、pony hypnosis 等社群中。": [
    "我也活躍在 tulpa、pony hypnosis 等社群中。",
    "タルパやポニーヒプノシスのコミュニティにも参加しています。",
    "툴파와 포니 최면 같은 커뮤니티에서도 활동해요.",
    "Ich bin auch in Communitys rund um Tulpas und Pony-Hypnose aktiv.",
    "Je participe aussi à des communautés autour des tulpas et de l’hypnose poney.",
    "Partecipo anche a comunità dedicate alle tulpa e all’ipnosi pony."
  ],
  "我是《背景小马》（虽然还没读完）和 4everfreebrony 的忠实粉丝，在网易云和 Gallery 上可以找到我常听的曲目！": [
    "我是《背景小馬》（雖然還沒讀完）和 4everfreebrony 的忠實粉絲。在網易雲音樂和 Gallery 上可以找到我常聽的曲目！",
    "『Background Pony』（まだ読み終わっていませんが）と 4everfreebrony の大ファンです。よく聴く曲は NetEase Cloud Music と Gallery で見つけられます！",
    "『Background Pony』와 4everfreebrony의 열렬한 팬이에요. 아직 책을 다 읽지는 못했어요. 제가 자주 듣는 곡은 NetEase Cloud Music과 Gallery에서 찾을 수 있어요!",
    "Ich bin großer Fan von Background Pony (auch wenn ich noch nicht ganz durch bin) und von 4everfreebrony. Was ich oft höre, findest du auf NetEase Cloud Music und in der Gallery!",
    "J’adore Background Pony (même si je ne l’ai pas encore fini) et 4everfreebrony. Vous trouverez mes écoutes du moment sur NetEase Cloud Music et dans la Gallery !",
    "Adoro Background Pony (anche se devo ancora finirlo) e 4everfreebrony. Trovi i brani che ascolto spesso su NetEase Cloud Music e nella Gallery!"
  ],
  "喜欢带着我的天琴心弦布偶环游世界、到处拍照，目前已经拍了2000多张了，想看的话可以QQ联系我。": [
    "我喜歡帶著我的天琴心弦布偶環遊世界、到處拍照，目前已經拍了兩千多張。想看的話，可以在 QQ 上聯絡我。",
    "ライラ・ハートストリングスのぬいぐるみを連れて世界を旅し、行く先々で写真を撮るのが好きです。もう2,000枚以上になりました。見てみたい方は QQ で声をかけてください。",
    "라이라 하트스트링스 인형과 세계를 여행하며 곳곳에서 사진을 찍는 걸 좋아해요. 벌써 2,000장 넘게 찍었어요. 보고 싶다면 QQ로 연락해 주세요.",
    "Ich reise gern mit meinem Lyra-Heartstrings-Plüschtier um die Welt und fotografiere es unterwegs. Inzwischen sind es über 2.000 Fotos. Schreib mir auf QQ, wenn du sie sehen möchtest.",
    "J’aime voyager avec ma peluche de Lyra Heartstrings et la photographier un peu partout. J’ai déjà pris plus de 2 000 photos. Écrivez-moi sur QQ si vous voulez les voir.",
    "Mi piace girare il mondo con il mio peluche di Lyra Heartstrings e fotografarlo ovunque. Ho già scattato più di 2.000 foto. Se vuoi vederle, scrivimi su QQ."
  ],
  "目前正在提升自己的画技，也在尝试创作fimtale小说和小马电子音乐。好希望我能有一台缝纫机，这样我就能制作小马布偶了！": [
    "目前正在磨練畫技，也在嘗試寫 Fimtale 小說和創作小馬電子音樂。好希望能有一台縫紉機，這樣我就能製作小馬布偶了！",
    "今は絵の練習をしながら、Fimtale の小説やポニーの電子音楽作りにも挑戦しています。ミシンがあったら、自分でポニーのぬいぐるみを縫えるのに！",
    "요즘은 그림 실력을 키우면서 Fimtale 소설과 포니 전자음악에도 도전하고 있어요. 재봉틀이 있으면 직접 포니 인형도 만들 수 있을 텐데요!",
    "Gerade übe ich Zeichnen, schreibe erste Fimtale-Geschichten und probiere elektronische Pony-Musik aus. Hätte ich bloß eine Nähmaschine, dann könnte ich auch Pony-Plüschtiere nähen!",
    "En ce moment, je travaille mon dessin et je m’essaie à l’écriture sur Fimtale et à la musique électronique inspirée des poneys. Avec une machine à coudre, je pourrais fabriquer mes propres peluches de poneys !",
    "Sto migliorando nel disegno e provo a scrivere racconti per Fimtale e a comporre musica elettronica a tema pony. Come vorrei una macchina da cucire per creare i miei peluche di pony!"
  ],
  "我的梦想是回到云中城，这也是我学习和科研的动力。也许哪一天我能做出像 Sweetiebot 一样厉害的机器小马，或者做出智能舒适的四足小马 fursuit，甚至参与Celestia AI的开发……我已经等不及了！": [
    "我的夢想是回到雲中城，這也是我學習和科研的動力。也許哪天我能做出像 Sweetiebot 一樣厲害的機器小馬，或做出聰明又舒適的四足小馬 fursuit，甚至參與 Celestia AI 的開發……我已經等不及了！",
    "クラウズデールに帰るのが夢です。それが勉強と研究の原動力です。いつか Sweetiebot に負けないロボットポニーや、賢くて着心地のいい四足歩行のポニースーツを作れるかもしれません。Celestia AI の開発にも携われたら……今から待ちきれません！",
    "제 꿈은 클라우즈데일로 돌아가는 거예요. 그 꿈이 공부하고 연구하는 힘이 돼요. 언젠가 Sweetiebot만큼 멋진 로봇 포니나 스마트하고 편안한 네발 포니 퍼슈트를 만들고, 어쩌면 Celestia AI 개발에도 참여할 수 있겠죠. 벌써 기다려져요!",
    "Ich träume davon, nach Cloudsdale zurückzukehren. Das treibt mich beim Lernen und Forschen an. Vielleicht baue ich eines Tages ein Roboterpony, das so viel kann wie Sweetiebot, oder einen intelligenten, bequemen Pony-Fursuit, mit dem man auf vier Beinen läuft. Vielleicht arbeite ich sogar an Celestia AI mit. Ich kann es kaum erwarten!",
    "Je rêve de retourner à Cloudsdale. C’est ce qui me motive dans mes études et mes recherches. Un jour, je construirai peut-être un poney robot aussi doué que Sweetiebot ou un fursuit de poney quadrupède intelligent et confortable. Je pourrai peut-être même participer au développement de Celestia AI… J’ai hâte !",
    "Il mio sogno è tornare a Cloudsdale. È ciò che mi spinge a studiare e a fare ricerca. Forse un giorno costruirò un pony robot capace quanto Sweetiebot o un fursuit da pony quadrupede intelligente e comodo. Magari contribuirò perfino allo sviluppo di Celestia AI… Non vedo l’ora!"
  ],
  "我的联系方式": [
    "我的聯絡方式",
    "連絡先",
    "연락처",
    "Kontakt",
    "Me contacter",
    "Contatti"
  ],
  "Skyblue Mornbreeze · 天蓝晨风 · 住在上海的蓝色小天马": [
    "Skyblue Mornbreeze（天藍晨風），住在上海的藍色小天馬",
    "Skyblue Mornbreeze（天蓝晨风）、上海に住む青いペガサスです。",
    "Skyblue Mornbreeze(天蓝晨风), 상하이에 사는 파란 페가수스예요.",
    "Skyblue Mornbreeze (天蓝晨风), ein blauer Pegasus in Shanghai.",
    "Skyblue Mornbreeze (天蓝晨风), un petit pégase bleu qui vit à Shanghai.",
    "Skyblue Mornbreeze (天蓝晨风), un piccolo pegaso blu che vive a Shanghai."
  ],
  "复制": [
    "複製",
    "コピー",
    "복사",
    "Kopieren",
    "Copier",
    "Copia"
  ],
  "网易云音乐": [
    "網易雲音樂",
    "NetEase Cloud Music",
    "넷이즈 클라우드 뮤직",
    "NetEase Cloud Music",
    "NetEase Cloud Music",
    "NetEase Cloud Music"
  ],
};

export function translateDialogs(lang) {
  const column = locales.indexOf(lang);
  const scope = ":is(#ponyville-dialog, #cloudsdale-dialog, #vanhoover-dialog) [data-zh][data-en]";
  for (const node of document.querySelectorAll(scope)) {
    const { zh, en } = node.dataset;
    node.textContent = lang === "zh" ? zh : translations[zh]?.[column] || en;
  }
}
