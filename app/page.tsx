@import "tailwindcss";

:root { color-scheme: dark; }
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0; background: #080b12; color: #eef2f8;
  font-family: Arial, Helvetica, sans-serif;
}
button, a { -webkit-tap-highlight-color: transparent; }
::selection { background: rgba(124, 156, 255, .3); }
.panel {
  background: linear-gradient(145deg, rgba(20,27,42,.92), rgba(13,18,29,.96));
  border: 1px solid rgba(148,163,184,.13);
  box-shadow: 0 18px 55px rgba(0,0,0,.18);
}
.muted { color: #8793a8; }
.grid-bg {
  background-image: linear-gradient(rgba(148,163,184,.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148,163,184,.035) 1px, transparent 1px);
  background-size: 36px 36px;
}
