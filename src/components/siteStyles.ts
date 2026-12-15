export const siteCss = `
body{background:linear-gradient(180deg,#2f2f2c 0,var(--bg) 360px)}
h1{font-size:clamp(2rem,6vw,3rem);margin:.2em 0 .3em;letter-spacing:.01em}
h2{font-size:1.35rem;margin-top:2.2rem;color:var(--accent)}
.lede{font-size:1.2rem;font-family:var(--font-heading);font-style:italic;max-width:38rem}
.wip{display:inline-block;border:1px solid var(--accent);color:var(--accent);border-radius:999px;padding:.1rem .8rem;font-size:.9rem}
figure{margin:1.5rem 0}
figure img{display:block;width:100%;height:auto;border-radius:6px;border:1px solid #46453f}
figcaption{color:var(--muted);font-size:.9rem;margin-top:.4rem}
.steam{border-left:3px solid var(--accent);padding:.2rem 1rem;margin:1.5rem 0}
.btn{display:inline-block;background:var(--accent);color:#2b2b28;padding:.5rem 1rem;border-radius:4px;text-decoration:none;font-weight:600}
.posts{list-style:none;padding:0}
.posts li{margin:1.4rem 0}
.posts time,.meta{color:var(--muted);font-size:.9rem}
.posts a{font-family:var(--font-heading);font-size:1.2rem}
.cover{width:100%;height:auto;border-radius:6px}
.post-body{max-width:40rem}
`;
