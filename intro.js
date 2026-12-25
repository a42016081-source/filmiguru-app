/* FilmiGuru intro: <body> ke turant baad <script src="intro.js"></script> */
(function () {
  var SKIP_IN_APK = true; // APK me pehle se intro hai, isliye 2 baar na chale
  if (SKIP_IN_APK && window.FGNative) return;
  try { if (sessionStorage.getItem("fg_intro")) return; sessionStorage.setItem("fg_intro", "1"); } catch (e) {}

  var css = document.createElement("style");
  css.textContent =
    "#fgi{position:fixed;inset:0;z-index:1000;background:#000;transition:opacity .35s}" +
    "#fgi video{width:100%;height:100%;object-fit:contain;opacity:0;pointer-events:none}" +
    "#fgi video::-webkit-media-controls,#fgi video::-webkit-media-controls-start-playback-button{display:none!important;-webkit-appearance:none}";
  document.head.appendChild(css);

  var box = document.createElement("div");
  box.id = "fgi";
  var v = document.createElement("video");
  // transparent poster = grey play icon nahi dikhega
  v.poster = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  v.playsInline = true;
  v.setAttribute("playsinline", "");
  v.setAttribute("webkit-playsinline", "");
  v.preload = "auto";
  v.disableRemotePlayback = true;
  v.src = "intro.mp4";
  box.appendChild(v);
  document.body.appendChild(box);

  var done = false, started = false;
  function close() {
    if (done) return;
    done = true;
    box.style.opacity = "0";
    box.style.pointerEvents = "none";
    setTimeout(function () { v.pause(); v.removeAttribute("src"); v.load(); box.remove(); }, 400);
  }
  // video asli me chalne lage tabhi dikhao
  v.addEventListener("timeupdate", function () {
    if (!started && v.currentTime > 0) { started = true; v.style.opacity = "1"; }
  });
  v.addEventListener("ended", close);
  v.addEventListener("error", close);
  box.addEventListener("click", close); // tap = skip

  function play() {
    var p = v.play(); // pehle awaaz ke saath
    if (p) p.catch(function () {
      v.muted = true; // browser roke to bina awaaz
      var m = v.play();
      if (m) m.catch(close);
    });
  }
  play();
  setTimeout(function () { if (!started) close(); }, 3500); // slow net: app mat roko
  setTimeout(close, 7000);
})();
