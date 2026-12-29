// Auto-detect browser and set native new tab logo via Data URI (Zero disk I/O, 0ms lag)
(function () {
  var link = document.querySelector('link[rel="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }

  var BRAVE_ICON = "data:image/png;base64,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";
  var CHROME_ICON = "data:image/png;base64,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";
  var EDGE_ICON = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22e1%22%20x1%3D%220%25%22%20y1%3D%22100%25%22%20x2%3D%22100%25%22%20y2%3D%220%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230c59a4%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23114a8b%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20d%3D%22M88%2068c-4%2014-17%2024-33%2024-21%200-38-17-38-38%200-14%207-26%2018-33%205-3%2011-5%2017-5%2013%200%2024%206%2031%2016l-13%2010c-4-6-11-10-18-10-12%200-22%2010-22%2022%200%2011%208%2020%2019%2022%202%200%205%200%207-1%207-2%2013-8%2015-15h-22v-16h38c1%203%201%206%201%209%200%205-1%2010-3%2015z%22%20fill%3D%22url(%23e1)%22%2F%3E%3C%2Fsvg%3E";

  var ua = navigator.userAgent;
  var isEdge = /Edg\//i.test(ua);
  var brave = window.navigator.brave;

  function setIcon(iconUrl) {
    link.href = iconUrl;
  }

  if (isEdge) {
    setIcon(EDGE_ICON);
  } else if (brave && typeof brave.isBrave === 'function') {
    brave.isBrave().then(function (isBrave) {
      setIcon(isBrave ? BRAVE_ICON : CHROME_ICON);
    }).catch(function () {
      setIcon(CHROME_ICON);
    });
  } else {
    setIcon(CHROME_ICON);
  }
})();

// Only Chromium can run an SVG filter inside backdrop-filter; everyone else gets frosted glass.
if (/Chrome\//.test(navigator.userAgent)) {
  document.documentElement.classList.add("liquid");
}

// Update notifier: checks GitHub Releases (at most every 12 hours) and shows a
// small pill when a newer version is out. Clicking the pill opens a What's New
// card with the release notes and a download button. Extension pages only —
// the web demo is always current, so it never checks.
(function () {
  if (typeof chrome === "undefined" || !chrome.runtime || !chrome.runtime.id) return;

  var REPO = "sushilbyte7/ascii-animals-extension";
  var STORE_KEY = "asciiAnimals.updateCheck";
  var CHECK_EVERY_MS = 12 * 60 * 60 * 1000;
  var RETRY_AFTER_FAIL_MS = 60 * 60 * 1000;
  var currentVersion = chrome.runtime.getManifest().version;

  function readCache() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); }
    catch (e) { return {}; }
  }
  function writeCache(cache) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cache)); } catch (e) {}
  }
  function isNewer(latest, current) {
    var a = String(latest).replace(/^v/i, "").split(".").map(Number);
    var b = String(current).split(".").map(Number);
    for (var i = 0; i < Math.max(a.length, b.length); i++) {
      if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0);
    }
    return false;
  }
  // Release notes are markdown; flatten to clean plain-text lines.
  function notesToLines(markdown) {
    return String(markdown || "")
      .split(/\r?\n/)
      .map(function (line) {
        return line
          .replace(/^#{1,6}\s*/, "")
          .replace(/^\s*[-*+]\s+/, "• ")
          .replace(/\*\*([^*]+)\*\*/g, "$1")
          .replace(/`([^`]+)`/g, "$1")
          .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
          .trim();
      })
      .filter(Boolean);
  }

  function injectStyles() {
    if (document.getElementById("aa-update-style")) return;
    var style = document.createElement("style");
    style.id = "aa-update-style";
    style.textContent = [
      ".aa-update-pill{position:fixed;left:18px;bottom:18px;z-index:9999;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:999px;background:rgba(18,20,28,.82);border:1px solid rgba(255,255,255,.14);color:#f2f3f7;font:500 13px/1.3 Geist,system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 10px 30px rgba(0,0,0,.35);animation:aa-update-in .45s cubic-bezier(.2,.9,.25,1.2)}",
      ".aa-update-pill:hover{border-color:rgba(255,255,255,.3)}",
      ".aa-update-dot{width:8px;height:8px;border-radius:50%;background:#7dd87d;flex:none}",
      ".aa-update-close{border:0;background:none;color:rgba(255,255,255,.55);font-size:15px;line-height:1;padding:2px;cursor:pointer}",
      ".aa-update-close:hover{color:#fff}",
      "@keyframes aa-update-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}",
      ".aa-update-overlay{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;background:rgba(4,5,9,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:aa-update-fade .25s ease}",
      "@keyframes aa-update-fade{from{opacity:0}to{opacity:1}}",
      ".aa-update-card{width:min(420px,calc(100vw - 40px));max-height:min(70vh,560px);overflow:auto;border-radius:20px;background:rgba(20,22,31,.92);border:1px solid rgba(255,255,255,.13);color:#f2f3f7;padding:24px;font-family:Geist,system-ui,sans-serif;box-shadow:0 24px 60px rgba(0,0,0,.5);animation:aa-update-in .35s cubic-bezier(.2,.9,.25,1.15)}",
      ".aa-update-card h2{margin:0 0 4px;font-size:19px;font-weight:600}",
      ".aa-update-sub{margin:0 0 16px;color:rgba(255,255,255,.55);font-size:13px}",
      ".aa-update-notes{margin:0 0 20px;padding:0;list-style:none;font-size:14px;line-height:1.55;color:rgba(255,255,255,.88)}",
      ".aa-update-notes li{margin:0 0 8px}",
      ".aa-update-actions{display:flex;gap:10px}",
      ".aa-update-btn{flex:1;padding:11px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#f2f3f7;font:500 14px Geist,system-ui,sans-serif;cursor:pointer}",
      ".aa-update-btn:hover{background:rgba(255,255,255,.12)}",
      ".aa-update-btn-primary{background:#f2f3f7;color:#10121a;border-color:#f2f3f7}",
      ".aa-update-btn-primary:hover{background:#fff}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function showWhatsNew(cache) {
    injectStyles();
    var overlay = document.createElement("div");
    overlay.className = "aa-update-overlay";

    var card = document.createElement("div");
    card.className = "aa-update-card";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-label", "What's new");

    var title = document.createElement("h2");
    title.textContent = "What's new in v" + cache.latestVersion;
    var sub = document.createElement("p");
    sub.className = "aa-update-sub";
    sub.textContent = "You have v" + currentVersion + " installed.";
    card.append(title, sub);

    var lines = notesToLines(cache.notes);
    if (!lines.length) lines = ["A new version is ready to download."];
    var list = document.createElement("ul");
    list.className = "aa-update-notes";
    lines.forEach(function (line) {
      var li = document.createElement("li");
      li.textContent = line;
      list.appendChild(li);
    });
    card.appendChild(list);

    var actions = document.createElement("div");
    actions.className = "aa-update-actions";
    var later = document.createElement("button");
    later.className = "aa-update-btn";
    later.textContent = "Later";
    var download = document.createElement("button");
    download.className = "aa-update-btn aa-update-btn-primary";
    download.textContent = "Download update";
    actions.append(later, download);
    card.appendChild(actions);

    function close() { overlay.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e) { if (e.key === "Escape") close(); }
    later.addEventListener("click", close);
    download.addEventListener("click", function () {
      window.open(cache.url, "_blank");
      close();
    });
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    document.addEventListener("keydown", onKey);

    overlay.appendChild(card);
    document.body.appendChild(overlay);
  }

  function showPill(cache) {
    if (document.querySelector(".aa-update-pill")) return;
    injectStyles();
    var pill = document.createElement("div");
    pill.className = "aa-update-pill";
    pill.setAttribute("role", "button");
    pill.title = "See what's new";

    var dot = document.createElement("span");
    dot.className = "aa-update-dot";
    var label = document.createElement("span");
    label.textContent = "Update available — v" + cache.latestVersion;
    var close = document.createElement("button");
    close.className = "aa-update-close";
    close.textContent = "×";
    close.title = "Dismiss";
    pill.append(dot, label, close);

    pill.addEventListener("click", function () { showWhatsNew(cache); });
    close.addEventListener("click", function (e) {
      e.stopPropagation();
      var fresh = readCache();
      fresh.dismissedVersion = cache.latestVersion;
      writeCache(fresh);
      pill.remove();
    });
    document.body.appendChild(pill);
  }

  function maybeShow(cache) {
    if (cache.latestVersion && isNewer(cache.latestVersion, currentVersion) &&
        cache.dismissedVersion !== cache.latestVersion) {
      showPill(cache);
    }
  }

  function checkForUpdate() {
    var cache = readCache();
    maybeShow(cache);
    if (Date.now() - (cache.checkedAt || 0) < CHECK_EVERY_MS) return;
    // No custom headers: keeps this a simple CORS request (no preflight).
    fetch("https://api.github.com/repos/" + REPO + "/releases/latest")
      .then(function (res) { if (!res.ok) throw new Error(res.status); return res.json(); })
      .then(function (release) {
        var fresh = readCache();
        fresh.checkedAt = Date.now();
        fresh.latestVersion = String(release.tag_name || "").replace(/^v/i, "");
        fresh.notes = release.body || "";
        fresh.url = release.html_url ||
          "https://github.com/" + REPO + "/releases/latest";
        writeCache(fresh);
        maybeShow(fresh);
      })
      .catch(function () {
        // Offline or rate-limited: stay quiet, retry in an hour.
        var fresh = readCache();
        fresh.checkedAt = Date.now() - CHECK_EVERY_MS + RETRY_AFTER_FAIL_MS;
        writeCache(fresh);
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", checkForUpdate);
  } else {
    checkForUpdate();
  }
})();
