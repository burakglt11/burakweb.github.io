/* style.css — Tam, temiz ve sağlam */
:root{
  --accent1: #ff5a5f;
  --accent2: #ff9f43;
  --panel: rgba(255,255,255,0.06);
  --muted: #9aa6b2;
  --text: #0b1220;
  --bg-dim: rgba(0,0,0,0.35);
}

/* Reset */
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{
  font-family: Inter, "Segoe UI", Roboto, Arial, sans-serif;
  color:var(--text);
  background:#eef3f8;
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  line-height:1.45;
}

/* FULLSCREEN BACKGROUND (per-page override via --bg-url inline on <body>) */
body{
  --bg-url: url("1.jpg.png"); /* default; HTML pages override this inline */
  position:relative;
  min-height:100vh;
}
/* pseudo-element ensures bg covers viewport and stays behind everything */
body::before{
  content:"";
  position:fixed;
  inset:0;
  background-image: var(--bg-url);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index:-2;
}
/* optional dim layer for readability */
body::after{
  content:"";
  position:fixed;
  inset:0;
  background: var(--bg-dim);
  z-index:-1;
  pointer-events:none;
}

/* CONTAINER */
.container{width:min(1100px,94%);margin:0 auto;padding:28px 0}

/* NAVBAR */
.navbar{
  width:100%;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding:12px 0;
  position:sticky;
  top:0;
  z-index:40;
  background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.03));
  backdrop-filter: blur(6px);
  border-bottom:1px solid rgba(255,255,255,0.03);
}
.brand{display:flex;align-items:center;gap:12px}
.logo{
  width:44px;height:44px;border-radius:8px;
  background: linear-gradient(135deg,var(--accent1),var(--accent2));
  display:grid;place-items:center;color:#fff;font-weight:800;
  box-shadow:0 8px 24px rgba(0,0,0,0.25);
}
.nav-links{display:flex;gap:14px;align-items:center}
.nav-links a{
  color:#fff; text-decoration:none; padding:8px 12px; border-radius:8px;
  font-weight:600; font-size:15px;
  background:transparent;
}
.nav-links a:hover{transform:translateY(-3px); background: rgba(255,255,255,0.03)}

/* Mobile */
.hamburger{display:none; background:transparent; border:none; color:#fff; font-size:22px; cursor:pointer}
@media (max-width:880px){
  .nav-links{display:none}
  .hamburger{display:block}
  .mobile-menu{position:fixed;right:16px;top:64px;width:260px;background:rgba(255,255,255,0.04);backdrop-filter:blur(6px);padding:12px;border-radius:10px;box-shadow:0 18px 40px rgba(0,0,0,0.45);display:none;z-index:45}
  .mobile-menu.open{display:block}
  .mobile-menu a{display:block;color:#fff;padding:10px;border-radius:8px;text-decoration:none;margin-bottom:6px}
}

/* HERO area (title sits over bg) */
.hero {
  padding:80px 0 28px;
  text-align:center;
  color:#fff;
}
.hero h1{font-size:44px;line-height:1.02;margin-bottom:8px;text-shadow:0 6px 30px rgba(0,0,0,0.6)}
.hero p{color:rgba(255,255,255,0.9);max-width:900px;margin:12px auto 0}

/* CONTENT BOX */
.content-box{
  max-width:980px;margin:28px auto;padding:22px;border-radius:12px;
  background: rgba(255,255,255,0.04);
  backdrop-filter: blur(6px);
  color: #fff;
  box-shadow: 0 10px 30px rgba(0,0,0,0.35);
}
.content-box h2{margin-bottom:10px;color:#fff}
.content-box p{color:rgba(255,255,255,0.92);margin-bottom:10px}

/* PROJECT GRID */
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}
.card{
  background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02));
  border-radius:10px;padding:16px;border:1px solid rgba(255,255,255,0.03);
  transition:transform .18s ease, box-shadow .18s ease;
}
.card:hover{transform:translateY(-8px);box-shadow:0 18px 40px rgba(0,0,0,0.45)}

/* FORM */
form input, form textarea{
  width:100%;padding:10px;border-radius:8px;border:1px solid rgba(255,255,255,0.06);background:transparent;color:#fff;margin-bottom:10px
}
form button{background:linear-gradient(90deg,var(--accent1),var(--accent2));border:none;color:#fff;padding:10px 14px;border-radius:8px;cursor:pointer}

/* FOOTER */
.footer{padding:18px 0;text-align:center;color:rgba(255,255,255,0.8);margin-top:24px}

/* REVEAL (for js) */
.reveal{opacity:0;transform:translateY(20px);transition:all .7s cubic-bezier(.2,.9,.2,1)}
.reveal.show{opacity:1;transform:none}

/* small screens */
@media (max-width:600px){
  .hero h1{font-size:28px}
  .hero{padding:60px 12px 24px}
  .content-box{margin:16px;padding:16px}
}
