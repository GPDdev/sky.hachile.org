// Artist uploads, paired with their releases for browsers that cannot load YouTube.
const tracks = [
  ["Equestria's Finest", "NXbUxHd9hWg", "https://neighsayer.bandcamp.com/track/equestrias-finest-2"],
  ["Walking With Shadows", "YWQk991tgS0", "https://turquoisesplash.bandcamp.com/track/walking-with-shadows-feat-fritzybeat-4everfreebrony"],
  ["Where We Belong", "ogQlZb5pO_8", "https://poniesatdawn.bandcamp.com/track/where-we-belong"],
  ["Loyalty (Aviators Remix)", "CaJ983xhY9o", "https://soundoftheaviators.bandcamp.com/track/loyalty-aviators-remix"],
  ["A Summer in the Stars", "FhTEu3W39Gw", "https://forestrainmedia.com/album/a-summer-in-the-stars"],
];

const labels = {
  zh: ["播放", "暂停", "下一首", "音乐播放器", "在 Bandcamp 收听", "点击播放", "播放器暂不可用，可点击曲名收听。"],
  fz: ["播放", "暫停", "下一首", "音樂播放器", "在 Bandcamp 收聽", "點擊播放", "播放器暫時無法使用，可點選曲名收聽。"],
  en: ["Play", "Pause", "Next track", "Music player", "Listen on Bandcamp", "Press play to listen", "Player unavailable. Open the track title to listen."],
  ja: ["再生", "一時停止", "次の曲", "音楽プレーヤー", "Bandcamp で聴く", "再生ボタンを押してください", "曲名から Bandcamp でお聴きください。"],
  ko: ["재생", "일시 정지", "다음 곡", "음악 플레이어", "Bandcamp에서 듣기", "재생 버튼을 눌러 주세요", "플레이어를 사용할 수 없습니다. 곡 제목을 눌러 들어 보세요."],
  de: ["Abspielen", "Pausieren", "Nächster Titel", "Musikplayer", "Auf Bandcamp anhören", "Zum Hören auf Play drücken", "Player nicht verfügbar. Zum Anhören den Titel öffnen."],
  fr: ["Lire", "Mettre en pause", "Morceau suivant", "Lecteur de musique", "Écouter sur Bandcamp", "Appuyez sur lecture", "Lecteur indisponible. Cliquez sur le titre pour écouter."],
  it: ["Riproduci", "Pausa", "Brano successivo", "Lettore musicale", "Ascolta su Bandcamp", "Premi il pulsante di riproduzione", "Lettore non disponibile. Apri il titolo per ascoltare."],
};

const panelLabels = {
  zh: ["展开播放器", "收起播放器"], fz: ["展開播放器", "收起播放器"],
  en: ["Expand player", "Collapse player"], ja: ["プレーヤーを開く", "プレーヤーを閉じる"],
  ko: ["플레이어 펼치기", "플레이어 접기"], de: ["Player ausklappen", "Player einklappen"],
  fr: ["Déployer le lecteur", "Réduire le lecteur"], it: ["Espandi il lettore", "Riduci il lettore"],
};

function icon(pathData) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "20");
  svg.setAttribute("height", "20");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", pathData);
  path.setAttribute("fill", "currentColor");
  svg.append(path);
  return svg;
}

let apiPromise;
function youtubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) apiPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      resolve(window.YT);
      previous?.();
    };
    script.onerror = () => reject(new Error("YouTube API unavailable"));
    document.head.append(script);
  });
  return apiPromise;
}

const mounted = new WeakMap();
export function startMusic(lang) {
  const root = document.querySelector(".player");
  if (!root) return;
  const strings = labels[lang] || labels.en;
  if (mounted.has(root)) {
    mounted.get(root)(lang);
    return;
  }
  function element(tag, className) {
    const node = document.createElement(tag);
    node.className = className;
    return node;
  }
  const media = element("div", "player-media");
  const toolbar = element("div", "player-toolbar");
  const toggle = element("button", "player-toggle");
  const next = element("button", "player-next");
  const panel = element("button", "player-panel");
  const title = element("a", "player-track");
  const status = element("span", "player-status");
  status.setAttribute("role", "status");
  root.setAttribute("role", "region");
  toggle.type = next.type = panel.type = "button";
  next.append(icon("M4 4v16l12-8zm13 0h3v16h-3z"));
  title.target = "_blank";
  title.rel = "noopener noreferrer";
  toolbar.append(toggle, next, title, panel);
  root.replaceChildren(media, toolbar, status);

  let words = strings;
  let panelWords = panelLabels[lang] || panelLabels.en;
  let collapsed = false;
  let index = 0;
  let apiPlayer;
  let ready = false;
  let playing = false;
  let autoplayRequested = true;
  let message = "";
  let watchdog;
  const frame = document.createElement("iframe");
  frame.allow = "autoplay; encrypted-media; fullscreen";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.width = "300";
  frame.height = "200";
  function embedURL() {
    const url = new URL("https://www.youtube-nocookie.com/embed/" + tracks[index][1]);
    url.search = new URLSearchParams({ enablejsapi: "1", playsinline: "1", origin: location.origin });
    return url.href;
  }
  frame.src = embedURL();
  media.append(frame);

  function render() {
    const name = tracks[index][0];
    root.setAttribute("aria-label", words[3]);
    frame.title = words[3] + " — " + name;
    title.href = tracks[index][2];
    title.textContent = name;
    title.title = words[4];
    title.setAttribute("aria-label", name + " — " + words[4]);
    toggle.setAttribute("aria-label", toggle.title = words[playing ? 1 : 0]);
    toggle.replaceChildren(icon(playing ? "M5 4h5v16H5zm9 0h5v16h-5z" : "M6 3v18l15-9z"));
    next.setAttribute("aria-label", next.title = words[2]);
    panel.setAttribute("aria-expanded", String(!collapsed));
    panel.setAttribute("aria-label", panel.title = panelWords[collapsed ? 0 : 1]);
    panel.replaceChildren(icon(collapsed ? "m4 15 8-8 8 8-2 2-6-6-6 6z" : "m4 9 2-2 6 6 6-6 2 2-8 8z"));
    if (message === "error") toggle.setAttribute("aria-label", toggle.title = words[4]);
    status.textContent = message === "error" ? words[6] : message === "blocked" ? words[5] : "";
  }
  mounted.set(root, (locale) => {
    words = labels[locale] || labels.en;
    panelWords = panelLabels[locale] || panelLabels.en;
    render();
  });
  render();

  function reportError() {
    clearTimeout(watchdog);
    playing = false;
    autoplayRequested = false;
    message = "error";
    showControlsOnly();
  }
  function visible() {
    const rect = frame.getBoundingClientRect();
    const w = Math.max(0, Math.min(innerWidth, rect.right) - Math.max(0, rect.left));
    const h = Math.max(0, Math.min(innerHeight, rect.bottom) - Math.max(0, rect.top));
    return !collapsed && !document.hidden && rect.width >= 200 && rect.height >= 200 && w * h > rect.width * rect.height / 2;
  }
  function tryAutoplay() {
    if (!ready || !autoplayRequested || !visible()) return;
    autoplayRequested = false;
    apiPlayer.playVideo();
  }
  const observer = new IntersectionObserver(tryAutoplay, { threshold: [0, .51, 1] });
  observer.observe(frame);
  document.addEventListener("visibilitychange", tryAutoplay);

  function advance() {
    const unavailable = message === "error" && !ready;
    if (!unavailable && collapsed) setCollapsed(false);
    index = (index + 1) % tracks.length;
    playing = false;
    message = "";
    autoplayRequested = true;
    if (ready) {
      const videoId = tracks[index][1];
      if (visible()) {
        autoplayRequested = false;
        apiPlayer.loadVideoById(videoId);
      } else apiPlayer.cueVideoById(videoId);
    } else {
      // The native iframe controls still work if the optional host API is blocked.
      frame.src = embedURL();
      message = unavailable ? "error" : "blocked";
    }
    render();
  }
  next.onclick = advance;
  function showControlsOnly() {
    collapsed = true;
    media.hidden = true;
    root.classList.add("is-collapsed");
    render();
  }
  function setCollapsed(value) {
    if (value) {
      autoplayRequested = false;
      if (ready) apiPlayer.pauseVideo();
      else frame.src = embedURL();
      playing = false;
      showControlsOnly();
      return;
    }
    collapsed = false;
    media.hidden = false;
    root.classList.remove("is-collapsed");
    render();
  }
  panel.onclick = () => setCollapsed(!collapsed);
  toggle.onclick = () => {
    if (message === "error") { title.click(); return; }
    if (collapsed) { autoplayRequested = false; setCollapsed(false); }
    if (!ready) {
      autoplayRequested = true;
      frame.focus();
      return;
    }
    autoplayRequested = false;
    if (playing) apiPlayer.pauseVideo();
    else apiPlayer.playVideo();
  };

  watchdog = setTimeout(reportError, 7500);
  youtubeApi().then(({ Player }) => {
    apiPlayer = new Player(frame, {
      host: "https://www.youtube-nocookie.com",
      events: {
        onReady: () => {
          clearTimeout(watchdog);
          ready = true;
          message = "";
          render();
          tryAutoplay();
        },
        onStateChange: ({ data }) => {
          if (collapsed && (data === 1 || data === 3)) { apiPlayer.pauseVideo(); return; }
          if (data === 0) { advance(); return; }
          if (data === 1 || data === 2) {
            playing = data === 1;
            message = "";
            render();
          }
        },
        onAutoplayBlocked: () => { playing = false; message = "blocked"; showControlsOnly(); },
        onError: reportError,
      },
    });
  }).catch(reportError);
}
