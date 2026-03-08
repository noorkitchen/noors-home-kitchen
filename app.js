/* Noor's Home Kitchen - Responsive bilingual site */
:root{
  --bg:#0b0f14;
  --surface:#111827;
  --card:#0f172a;
  --text:#e5e7eb;
  --muted:#9ca3af;
  --brand:#f59e0b;
  --brand2:#22c55e;
  --border:rgba(255,255,255,.10);
  --shadow: 0 16px 50px rgba(0,0,0,.45);
  --radius: 18px;
  --max: 1100px;
  --font: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, "Apple Color Emoji","Segoe UI Emoji";
}
*{ box-sizing:border-box; }
html{ scroll-behavior:smooth; }
body{
  margin:0;
  font-family:var(--font);
  color:var(--text);
  background:
    radial-gradient(1200px 600px at 10% -10%, rgba(245,158,11,.20), transparent 60%),
    radial-gradient(900px 500px at 90% 0%, rgba(34,197,94,.15), transparent 55%),
    linear-gradient(180deg, var(--bg), #070a0e 60%, #06080b);
}
a{ color:inherit; text-decoration:none; }
img{ max-width:100%; display:block; }
.container{ width: min(100% - 32px, var(--max)); margin:0 auto; }
.skip-link{ position:absolute; left:-999px; width:1px; height:1px; overflow:hidden; }
.skip-link:focus{ left:16px; top:16px; width:auto; height:auto; padding:10px 14px; background:var(--surface); border:1px solid var(--border); border-radius:12px; z-index:999; }
header{ position:sticky; top:0; z-index:30; backdrop-filter: blur(10px); background: rgba(11,15,20,.60); border-bottom:1px solid var(--border); }
.navbar{ display:flex; align-items:center; justify-content:space-between; padding:14px 0; gap:14px; }
.brand{ display:flex; align-items:center; gap:12px; min-width: 210px; }
.logo{ width:40px; height:40px; border-radius:12px; background: linear-gradient(135deg, var(--brand), var(--brand2)); box-shadow: 0 10px 30px rgba(245,158,11,.20); }
.brand h1{ font-size:16px; line-height:1.1; margin:0; }
.brand p{ margin:2px 0 0; font-size:12px; color:var(--muted); }
nav ul{ list-style:none; display:flex; gap:10px; padding:0; margin:0; align-items:center; flex-wrap:wrap; justify-content:flex-end; }
nav a{ padding:10px 12px; border-radius:12px; color:var(--text); border:1px solid transparent; }
nav a:hover{ border-color: var(--border); background: rgba(255,255,255,.04); }
nav a[aria-current="page"]{ border-color: rgba(245,158,11,.35); background: rgba(245,158,11,.10); }
.controls{ display:flex; align-items:center; gap:10px; }
.lang-toggle, .btn{ border:1px solid var(--border); background: rgba(255,255,255,.04); color: var(--text); border-radius: 12px; padding:10px 12px; cursor:pointer; }
.lang-toggle:hover, .btn:hover{ background: rgba(255,255,255,.07); }
.btn.primary{ border-color: rgba(245,158,11,.45); background: linear-gradient(135deg, rgba(245,158,11,.20), rgba(34,197,94,.10)); }
.btn.primary:hover{ background: linear-gradient(135deg, rgba(245,158,11,.28), rgba(34,197,94,.14)); }
.hero{ padding: 54px 0 22px; }
.hero-grid{ display:grid; grid-template-columns: 1.2fr .8fr; gap: 22px; align-items:stretch; }
.hero-card{ border:1px solid var(--border); background: linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01)); border-radius: var(--radius); padding: 26px; box-shadow: var(--shadow); }
.kicker{ display:inline-flex; align-items:center; gap:10px; color: var(--muted); font-size: 13px; border:1px solid var(--border); padding:8px 12px; border-radius: 999px; background: rgba(255,255,255,.03); }
.kicker b{ color: var(--text); }
.hero h2{ margin: 14px 0 10px; font-size: clamp(28px, 3vw, 42px); letter-spacing: -.02em; }
.hero p{ margin: 0 0 18px; color: var(--muted); font-size: 16px; line-height: 1.55; }
.hero-actions{ display:flex; gap:10px; flex-wrap:wrap; }
.hero-aside{ border:1px solid var(--border); background: rgba(17,24,39,.55); border-radius: var(--radius); padding: 22px; box-shadow: var(--shadow); display:flex; flex-direction:column; gap:14px; }
.badge{ display:flex; gap:10px; align-items:flex-start; padding: 14px; border-radius: 14px; background: rgba(255,255,255,.03); border:1px solid var(--border); }
.badge .dot{ width:12px; height:12px; border-radius: 999px; background: var(--brand); margin-top:4px; box-shadow: 0 0 0 6px rgba(245,158,11,.12); }
.badge h3{ margin:0; font-size:14px; }
.badge p{ margin:4px 0 0; color:var(--muted); font-size:13px; line-height:1.4; }
section{ padding: 26px 0; }
.section-title{ display:flex; align-items:flex-end; justify-content:space-between; gap:16px; margin-bottom:14px; }
.section-title h3{ margin:0; font-size: 20px; }
.section-title p{ margin:0; color:var(--muted); font-size: 13px; }
.grid{ display:grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.card{ border:1px solid var(--border); background: rgba(255,255,255,.03); border-radius: var(--radius); padding: 18px; }
.card h4{ margin:0 0 6px; }
.card p{ margin:0; color:var(--muted); line-height:1.5; font-size:14px; }
.pill{ display:inline-flex; gap:8px; align-items:center; font-size:12px; color: var(--muted); padding: 6px 10px; border-radius:999px; border:1px solid var(--border); background: rgba(255,255,255,.02); margin-top:12px; }
.menu-list{ display:grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.menu-item{ border:1px solid var(--border); border-radius: var(--radius); background: rgba(255,255,255,.03); padding: 16px; }
.menu-head{ display:flex; justify-content:space-between; gap:12px; align-items:flex-start; }
.menu-item h4{ margin:0; }
.price{ color: var(--brand); font-weight:700; }
.menu-item p{ margin: 8px 0 0; color: var(--muted); font-size:14px; line-height:1.45; }
.form{ display:grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.form .full{ grid-column: 1 / -1; }
label{ display:block; font-size: 13px; color: var(--muted); margin:0 0 6px; }
input, textarea, select{ width:100%; border-radius: 12px; border:1px solid var(--border); background: rgba(255,255,255,.03); color: var(--text); padding: 12px 12px; outline:none; }
textarea{ min-height: 120px; resize:vertical; }
input:focus, textarea:focus, select:focus{ border-color: rgba(245,158,11,.45); box-shadow: 0 0 0 6px rgba(245,158,11,.10); }
footer{ border-top:1px solid var(--border); padding: 22px 0; color: var(--muted); font-size: 13px; }
.footer-row{ display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; }
.note{ margin-top:10px; padding:12px 14px; border-radius: 14px; border:1px dashed rgba(245,158,11,.35); background: rgba(245,158,11,.06); color: var(--muted); font-size: 13px; }
@media (max-width: 900px){ .hero-grid{ grid-template-columns: 1fr; } .grid{ grid-template-columns: 1fr; } .menu-list{ grid-template-columns: 1fr; } .brand{ min-width: auto; } }
