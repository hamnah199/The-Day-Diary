/* The Day Diary - page loader (shows centered until page is fully loaded) */
(function () {
  var css = `
#tdd-loader{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#F8F3EF;transition:opacity .45s ease,visibility .45s ease}
#tdd-loader.tdd-hide{opacity:0;visibility:hidden}
.loader{--c1:#c9767a;--c2:#aec7db;width:40px;height:80px;border-top:4px solid var(--c1);border-bottom:4px solid var(--c1);background:linear-gradient(90deg,var(--c1) 2px,var(--c2) 0 5px,var(--c1) 0) 50%/7px 8px no-repeat;display:grid;overflow:hidden;animation:l5-0 2s infinite linear}
.loader::before,.loader::after{content:"";grid-area:1/1;width:75%;height:calc(50% - 4px);margin:0 auto;border:2px solid var(--c1);border-top:0;box-sizing:content-box;border-radius:0 0 40% 40%;-webkit-mask:linear-gradient(#000 0 0) bottom/4px 2px no-repeat,linear-gradient(#000 0 0);-webkit-mask-composite:destination-out;mask-composite:exclude;background:linear-gradient(var(--d,0deg),var(--c2) 50%,#0000 0) bottom/100% 205%,linear-gradient(var(--c2) 0 0) center/0 100%;background-repeat:no-repeat;animation:inherit;animation-name:l5-1}
.loader::after{transform-origin:50% calc(100% + 2px);transform:scaleY(-1);--s:3px;--d:180deg}
@keyframes l5-0{80%{transform:rotate(0)}100%{transform:rotate(.5turn)}}
@keyframes l5-1{10%,70%{background-size:100% 205%,var(--s,0) 100%}70%,100%{background-position:top,center}}`;

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var wrap = document.createElement("div");
  wrap.id = "tdd-loader";
  wrap.setAttribute("aria-label", "Loading");
  wrap.setAttribute("role", "status");
  wrap.innerHTML = '<div class="loader"></div>';
  document.documentElement.appendChild(wrap);

  var started = Date.now(), MIN = 700, done = false;
  function hide() {
    if (done) return;
    done = true;
    var wait = Math.max(0, MIN - (Date.now() - started));
    setTimeout(function () {
      wrap.classList.add("tdd-hide");
      setTimeout(function () { wrap.remove(); }, 600);
    }, wait);
  }
  window.hideSiteLoader = hide;               // manual hide if needed
  if (document.readyState === "complete") hide();
  else window.addEventListener("load", hide);
  setTimeout(hide, 8000);                      // safety: never stuck
})();