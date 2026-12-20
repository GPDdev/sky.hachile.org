// Positions in the map's 1920 × 1200 coordinate system. The ellipse covers the
// illustration, while the label has its own anchor so it never hides the town.
export const languages = {
  zh: ["简体中文", "zh-Hans"], fz: ["繁體中文", "zh-Hant"], en: ["English", "en"],
  ja: ["日本語", "ja"], ko: ["한국어", "ko"], de: ["Deutsch", "de"],
  fr: ["Français", "fr"], it: ["Italiano", "it"],
};
export const SUPPORTED_LANGUAGES = Object.keys(languages);
export const normalizeLanguage = value => SUPPORTED_LANGUAGES.includes(value) ? value : "zh";
export const languageForPath = path => normalizeLanguage(path.replace(/^\/m\//, "/").split("/")[1]);
export const routeFor = (lang, mobile) => (mobile ? "/m/" : "/") + (lang === "zh" ? "" : lang + "/");
export function mobileRoute(path, isMobile) {
  return isMobile && !/^\/m(?:\/|$)/.test(path) ? routeFor(languageForPath(path), true) : null;
}
export function local(row, lang) {
  const values = row.split("|");
  return values[SUPPORTED_LANGUAGES.indexOf(lang)] || values[2];
}

export const destinations = [
  // key, target, illustration [x,y,rx,ry], label [x,y,width], name and caption
  ["cloudsdale", "#cloudsdale-dialog", [628,454,96,84], [622,356,216],
    "云中城|雲中城|Cloudsdale|クラウズデール|클라우즈데일", "我的主要简介|我的主要簡介|My main profile|自己紹介|내 소개|Mein Profil|Mon profil|Il mio profilo"],
  ["canterlot", "https://home.hachile.org/", [759,553,43,67], [746,476,166],
    "坎特洛特|坎特洛特|Canterlot|キャンタロット|캔털롯", "网站交通枢纽|網站交通樞紐|Site hub|サイトの玄関|사이트 허브|Startseite|Portail|Portale"],
  ["ponyville", "#ponyville-dialog", [700,688,72,27], [687,645,160],
    "小马谷|小馬谷|Ponyville|ポニービル|포니빌", "QQ群与友链|QQ群與友鏈|Groups & friends|グループと友達|모임과 친구|Gruppen & Freunde|Groupes et amis|Gruppi e amici"],
  ["vanhoover", "#vanhoover-dialog", [219,457,51,28], [217,406,174],
    "温蹄华|溫蹄華|Vanhoover|ヴァンフーバー|밴후버", "我的联系方式|我的聯絡方式|My contacts|連絡先|연락처|Kontakt|Me contacter|Contatti"],
  ["manehattan", "https://dev.hachile.org/", [1367,516,58,47], [1401,445,188],
    "马哈顿|馬哈頓|Manehattan|メーンハッタン|메인해튼", "开发作品与实验|開發作品與實驗|Projects & labs|開発と実験|개발과 실험|Projekte & Labor|Projets et essais|Progetti e prove"],
  ["ruins", "https://blog.hachile.org/", [807,768,33,24], [863,730,246],
    "两姐妹城堡|兩姊妹城堡|Castle of the Two Sisters|二人の姉妹の城|두 자매의 성|Schloss der zwei Schwestern|Château des deux sœurs|Castello delle due sorelle", "我的博客|我的部落格|My blog|ブログ|블로그|Mein Blog|Mon blog|Il mio blog"],
  ["applewood", "https://gallery.hachile.org/", [386,853,56,25], [451,803,153],
    "苹果坞|蘋果塢|Applewood|アップルウッド|애플우드", "我的画廊|我的畫廊|My gallery|ギャラリー|갤러리|Meine Galerie|Ma galerie|Galleria"],
  ["baltimare", "https://tools.hachile.org/", [1269,749,52,31], [1303,698,166],
    "巴尔的马|巴爾的馬|Baltimare|ボルティメア|볼티메어", "我的工具箱|我的工具箱|My toolbox|ツール集|도구 모음|Werkzeuge|Mes outils|Strumenti"],
  ["forbidden-jungle", "https://bronymap.hachile.org/", [1237,1132,89,50], [1094,1085,252],
    "探险丛林|探險叢林|Forbidden Jungle|禁じられた密林|금지된 정글|Verbotener Dschungel|Jungle interdite|Giungla proibita", "寻找附近的小马迷|尋找附近的小馬迷|Find local bronies|近くのファン|주변의 브로니|Bronies in der Nähe|Bronies à proximité|Brony vicini"],
  ["crystal-empire", "https://ponylonia.hachile.org/", [749,257,100,50], [713,190,216],
    "水晶城|水晶城|Crystal Empire|クリスタルエンパイア|크리스털 제국|Kristallreich|Empire de cristal|Impero di cristallo", "Ponylonia 机器马|Ponylonia 機器馬|Ponylonia bot|Ponylonia ボット|Ponylonia 봇|Ponylonia Bot|Robot Ponylonia|Bot Ponylonia"],
  ["griffonstone", "https://site.hachile.org/", [1716,674,67,72], [1721,766,200],
    "狮鹫岩|獅鷲岩|Griffonstone|グリフォンストーン|그리폰스톤", "Hachile 站点目录|Hachile 站點目錄|Site directory|サイト一覧|사이트 목록|Verzeichnis|Annuaire|Elenco siti"],
  ["appleloosa", "https://old.hachile.org/skyblue/", [751,899,65,48], [750,848,180],
    "苹果鲁萨|蘋果魯薩|Appleloosa|アップルルーサ|애플루사", "旧版小马主页|舊版小馬主頁|Old pony home|旧ホームページ|이전 홈페이지|Alte Startseite|Ancien site|Vecchio sito"],
];

// x, y, maximum label width, angle, bend and names. Proper names retain
// the spelling on the print where the locale uses the Latin alphabet.
export const geography = [
  [460,211,158,0,3,"牦牛国|犛牛國|Yakyakistan|ヤクヤキスタン|야크야키스탄"],
  [773,113,290,0,10,"永蹄峰|永蹄峰|Mount Everhoof|エバーフーフ山|에버후프산|Ewighufberg|Mont Saboternel|Monte Semprezoccolo"],
  [362,264,300,0,16,"冰封北境|冰封北境|Frozen North|凍てつく北の地|얼어붙은 북부|Eisiger Norden|Nord gelé|Nord ghiacciato"],
  [1175,165,242,10,13,"牦牛山脉|犛牛山脈|Yaket Range|ヤケット山脈|야켓 산맥|Yaket-Gebirge|Chaîne de Yaket|Monti Yaket"],
  [1670,193,295,16,26,"熊蜂领地|熊蜂領地|Bug Bear Territory|バグベアの領地|버그베어 영토|Käferbärenland|Territoire des ours-abeilles|Terra degli orsapi"],
  [1199,256,137,-4,5,"彩虹瀑布|彩虹瀑布|Rainbow Falls|虹の滝|무지개 폭포|Regenbogenfälle|Chutes arc-en-ciel|Cascate arcobaleno"],
  [985,331,282,16,12,"水晶山脉|水晶山脈|Crystal Mountains|クリスタル山脈|크리스털 산맥|Kristallberge|Montagnes de cristal|Monti di cristallo"],
  [1456,331,142,6,5,"星光熠熠的洞穴|星光熠熠的洞穴|Starlight's Cave|スターライトの洞窟|스타라이트의 동굴|Starlights Höhle|Grotte de Starlight|Grotta di Starlight"],
  [1165,404,171,3,5,"星光熠熠的村庄|星光熠熠的村莊|Starlight's Village|スターライトの村|스타라이트의 마을|Starlights Dorf|Village de Starlight|Villaggio di Starlight"],
  [119,322,140,0,3,"月亮湾|月亮灣|Luna Bay|ルナ湾|루나 만|Lunabucht|Baie de Luna|Baia di Luna"],
  [86,486,163,0,8,"北月亮洋|北月亮洋|North Luna Ocean|北ルナ海|북루나해|Nördlicher Lunaozean|Océan Luna Nord|Oceano Luna Nord"],
  [231,508,108,2,2,"高谈镇|高談鎮|Tall Tale|トールテイル|톨 테일"],
  [479,410,131,-14,3,"奔腾峡谷|奔騰峽谷|Galloping Gorge|ギャロッピング峡谷|갤러핑 협곡|Galoppschlucht|Gorges du Galop|Gola del Galoppo"],
  [368,506,183,35,-8,"独角兽山脉|獨角獸山脈|Unicorn Range|ユニコーン山脈|유니콘 산맥|Einhorngebirge|Monts des licornes|Monti degli unicorni"],
  [895,422,159,0,4,"尼亚加拉瀑布|尼亞加拉瀑布|Neighagra Falls|ネイアガラの滝|네이아가라 폭포|Neighagrafälle|Chutes de Neighagra|Cascate Neighagra"],
  [558,582,133,0,3,"暮光城堡|暮光城堡|Twilight's Castle|トワイライトの城|트와일라잇의 성|Twilights Schloss|Château de Twilight|Castello di Twilight"],
  [280,608,189,-13,-10,"烟雾山脉|煙霧山脈|Smokey Mountains|霧の山脈|연기 산맥|Rauchberge|Monts brumeux|Monti fumosi"],
  [133,682,240,-3,10,"未知西境|未知西境|Undiscovered West|未踏の西部|미지의 서부|Unentdeckter Westen|Ouest inexploré|Ovest inesplorato"],
  [429,737,150,-11,2,"白尾林|白尾林|White Tail Woods|白いしっぽの森|흰꼬리 숲|Weißschweifwald|Bois de la Queue-Blanche|Bosco Coda Bianca"],
  [653,741,131,-21,4,"永恒自由森林|永恆自由森林|Everfree Forest|エバーフリーの森|에버프리 숲|Immerfreier Wald|Forêt Everfree|Foresta Everfree"],
  [809,650,84,13,1,"马鞍湖|馬鞍湖|Saddle Lake|サドル湖|새들 호수|Sattelsee|Lac de la Selle|Lago Sella"],
  [713,796,112,2,2,"蛙底沼泽|蛙底沼澤|Froggy Bottom Bog|カエル沼|개구리 늪|Froschsumpf|Marais aux grenouilles|Palude delle rane"],
  [948,675,144,7,0,"碎石岭|碎石嶺|Rambling Rock Ridge|岩の尾根|바위 능선|Felsgrat|Crête rocheuse|Cresta rocciosa"],
  [985,584,137,0,3,"幼驹山|幼駒山|Foal Mountain|子馬山|망아지산|Fohlenberg|Mont du Poulain|Monte Puledro"],
  [1124,533,141,5,3,"幽影谷|幽影谷|Hollow Shades|ホロウシェイズ|할로셰이즈"],
  [1256,596,147,2,5,"费城|費城|Fillydelphia|フィリーデルフィア|필리델피아"],
  [1590,378,152,-3,4,"特洛丁翰|特洛丁翰|Trottingham|トロッティンガム|트로팅엄"],
  [1564,447,108,0,3,"狮鹫群岛|獅鷲群島|Griffish Isles|グリフィッシュ諸島|그리피시 제도|Greifeninseln|Îles des griffons|Isole dei grifoni"],
  [1765,469,184,0,4,"狮鹫岩车站|獅鷲岩車站|Griffonstone Station|グリフォンストーン駅|그리폰스톤역|Bahnhof Griffonstone|Gare de Griffonstone|Stazione di Griffonstone"],
  [1732,516,117,-19,2,"古托河|古托河|Guto River|グート川|구토강|Guto-Fluss|Rivière Guto|Fiume Guto"],
  [1474,750,208,-4,9,"天角海|天角海|Celestial Sea|セレスティア海|천상의 바다|Himmelsmeer|Mer céleste|Mare celeste"],
  [1305,869,142,5,-4,"马蹄湾|馬蹄灣|Horseshoe Bay|蹄鉄湾|편자 만|Hufeisenbucht|Baie du Fer-à-Cheval|Baia del Ferro di Cavallo"],
  [1210,938,190,32,13,"干草沼泽|乾草沼澤|Hayseed Swamps|干し草の沼|건초 늪|Heusümpfe|Marais du Foin|Paludi del Fieno"],
  [916,791,122,4,2,"道奇城|道奇城|Dodge City|ドッジシティ|도지 시티"],
  [288,816,112,-17,7,"天马维加斯|天馬維加斯|Los Pegasus|ロスペガサス|로스 페가수스"],
  [581,843,105,-49,4,"惊魂峡谷|驚魂峽谷|Ghastly Gorge|恐怖の峡谷|공포의 협곡|Geisterschlucht|Gorges de l'Effroi|Gola spettrale"],
  [511,914,116,-2,3,"石头农场|石頭農場|Rock Farm|石の農場|돌 농장|Steinfarm|Ferme de pierres|Fattoria di pietre"],
  [287,946,183,-37,9,"圣帕洛米诺沙漠|聖帕洛米諾沙漠|San Palomino Desert|サンパロミノ砂漠|산팔로미노 사막|San-Palomino-Wüste|Désert San Palomino|Deserto San Palomino"],
  [391,968,117,-18,1,"索姆南布拉|索姆南布拉|Somnambula|ソムナンビュラ|솜남불라"],
  [760,988,217,-5,-14,"麦金托什丘陵|麥金托什丘陵|Macintosh Hills|マッキントッシュ丘陵|매킨토시 언덕|Macintosh-Hügel|Collines Macintosh|Colline Macintosh"],
  [998,1027,183,0,4,"荒地|荒地|Badlands|荒野|황무지|Ödland|Terres arides|Terre aride"],
  [1756,1069,182,-2,4,"巨龙巢穴|巨龍巢穴|Dragons' Lair|ドラゴンの巣|용의 둥지|Drachenhort|Repaire des dragons|Tana dei draghi"],
  [595,1102,202,-1,5,"独眼兽领地|獨眼獸領地|Arimaspi Territory|アリマスピの領地|아리마스피 영토|Arimaspi-Gebiet|Territoire des Arimaspi|Terra degli Arimaspi"],
  [103,899,179,-2,6,"南月亮洋|南月亮洋|South Luna Ocean|南ルナ海|남루나해|Südlicher Lunaozean|Océan Luna Sud|Oceano Luna Sud"],
];
