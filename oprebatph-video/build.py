#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Génère le storyboard / script vidéo OPREBATPH.

Sorties :
  - storyboard-oprebatph.html  (document prêt à présenter / imprimer en PDF)
  - script-oprebatph.md        (script texte seul, pour validation client et comédien voix off)

Lancer :  python3 build.py
"""
import html
import re
from pathlib import Path

HERE = Path(__file__).parent

CLIENT = "OPREBATPH"
VERSION = "v1 — 03 décembre 2026"

# ---------------------------------------------------------------------------
# DONNÉES
# ---------------------------------------------------------------------------
# Chaque plan : titre, timecode, durée (s), image, description, textes écran, voix off, son/montage.
V16 = [
    dict(
        n="01", time="00:00 → 00:04", dur=4, img="01-equipe-chantier.jpg", ratio="16/9",
        title="Ouverture — l'équipe",
        desc="Plan large, léger travelling avant. L'équipe OPREBATPH en EPI complets, face caméra, "
             "chantier actif au lever du jour. Le spectateur comprend en 2 secondes à qui il a affaire.",
        s_fr="Chaque heure travaillée mérite de finir en sécurité.",
        s_ar="كل ساعة عمل تستحق أن تنتهي بسلام.",
        v_fr="Sur un chantier, chaque heure compte. Et chaque geste aussi.",
        v_ar="كل ساعة عمل تستحق أن تنتهي بسلام.",
        son="Nappe musicale douce qui monte. Ambiance chantier discrète (grues, voix lointaines).",
    ),
    dict(
        n="02", time="00:04 → 00:12", dur=8, img="04-epi.jpg", ratio="16/9",
        title="Le risque, en gros plan",
        desc="Série de 3 inserts rapides (1,5 s chacun) sur les EPI posés : casque, gants, lunettes. "
             "Cadres serrés, profondeur de champ courte. Le montage s'accélère, la musique se tend.",
        s_fr="Chutes. Produits chimiques. Contamination. Poussière.",
        s_ar="سقوط. مواد كيميائية. تلوث. غبار.",
        v_fr="Une chute, un produit mal stocké, une contamination… Un accident n'arrive jamais par hasard.",
        v_ar="سقوط من علو، مادة كيميائية مخزنة بشكل خاطئ، تلوث… الحادث لا يقع بالصدفة.",
        son="Accélération du rythme, respirations coupées, whoosh sur chaque insert.",
    ),
    dict(
        n="03", time="00:12 → 00:22", dur=10, img="02-hygiene.jpg", ratio="16/9",
        title="Hygiène & désinfection",
        desc="Plan d'action : pulvérisation, gouttes en contre-jour, technicien en combinaison. "
             "Split-screen à droite avec un local propre livré. Carte-titre « Hygiène ».",
        s_fr="Hygiène des sites, des bases-vie et des locaux techniques.",
        s_ar="نظافة الورشات وأماكن الإقامة والمرافق التقنية.",
        v_fr="OPREBATPH intervient sur vos sites : désinfection, assainissement, hygiène des bases-vie.",
        v_ar="تتدخل OPREBATPH في ورشاتكم: تعقيم، تنظيف، ونظافة أماكن الإقامة والمرافق التقنية.",
        son="Textures liquides, spray. Musique plus posée, un temps de respiration.",
    ),
    dict(
        n="04", time="00:22 → 00:32", dur=10, img="03-prevention.jpg", ratio="16/9",
        title="Prévention des risques",
        desc="L'inspecteur arpente le site, tablette en main, balise une zone à risque. "
             "Plans de coupe sur les mains, la tablette, le regard. Carte-titre « Prévention ».",
        s_fr="Prévention des risques professionnels.",
        s_ar="الوقاية من المخاطر المهنية.",
        v_fr="Nous identifions les risques, nous mettons en place les protections et nous faisons appliquer les règles sur le terrain.",
        v_ar="نحدد المخاطر، نضع وسائل الحماية، ونحرص على تطبيق القواعد في الميدان.",
        son="Pas, ambiance site. Montée progressive de la musique vers le milieu du film.",
    ),
    dict(
        n="05", time="00:32 → 00:42", dur=10, img="05-formation-salle.jpg", ratio="16/9",
        title="Formation — la salle",
        desc="Formateur debout, participants attentifs, casques posés sur les tables. "
             "Champ / contrechamp léger entre formateur et stagiaires. Carte-titre « Formation ».",
        s_fr="Formation des équipes, en salle et sur le terrain.",
        s_ar="تكوين الفرق، في القاعة وفي الميدان.",
        v_fr="Parce qu'une consigne comprise est une consigne appliquée : nos formateurs préparent vos équipes aux bonnes pratiques.",
        v_ar="لأن التعليمات المفهومة هي تعليمات مطبقة، يكوّن مؤطرونا فرقكم على الممارسات الصحيحة.",
        son="Ambiance salle feutrée, voix du formateur en fond (non intelligible), musique soutenue.",
    ),
    dict(
        n="06", time="00:42 → 00:52", dur=10, img="06-formation-pratique.jpg", ratio="16/9",
        title="Formation — le terrain",
        desc="Exercice pratique : extincteur, geste guidé par le formateur, fumée légère et contrôlée. "
             "Un ralenti de 1,5 s sur le geste juste. Le message : on s'entraîne pour de vrai.",
        s_fr="Des gestes, pas seulement des consignes.",
        s_ar="تصرفات عملية، لا مجرد تعليمات.",
        v_fr="Exercices sur site, simulations, maniement des équipements : vos équipes s'entraînent en conditions réelles.",
        v_ar="تمارين ميدانية، محاكاة، واستعمال التجهيزات: فرقكم تتدرب في ظروف حقيقية.",
        son="Sifflement de l'extincteur, ralenti sonore. Point culminant de la musique.",
        ),
    dict(
        n="07", time="00:52 → 01:02", dur=10, img="07-intervention.jpg", ratio="16/9",
        title="Une équipe présente, du début à la fin",
        desc="Les agents installent le balisage et le contrôle d'accès à l'entrée du chantier. "
             "Plan large puis détail. Carte « un seul partenaire ».",
        s_fr="Un seul partenaire : hygiène, prévention, formation.",
        s_ar="شريك واحد: النظافة، الوقاية، التكوين.",
        v_fr="Un seul partenaire pour l'hygiène, la prévention et la formation, du premier jour du chantier à la livraison.",
        v_ar="شريك واحد للنظافة والوقاية والتكوين، من أول يوم في الورشة إلى التسليم.",
        son="Ambiance site qui reprend, musique qui redescend vers l'émotion.",
    ),
    dict(
        n="08", time="01:02 → 01:10", dur=8, img="08-cloture.jpg", ratio="16/9",
        title="Le résultat",
        desc="Poignée de main client / responsable sécurité, équipe souriante en arrière-plan, "
             "lumière de fin de journée. Plan large, stable, chaleureux.",
        s_fr="Un chantier sûr. Une équipe formée. Un client serein.",
        s_ar="ورشة آمنة. فريق مكوَّن. عميل مطمئن.",
        v_fr="Un chantier plus sûr, des équipes formées, et un client qui avance sereinement.",
        v_ar="ورشة أكثر أمانًا، فرق مكوَّنة، وعميل يتقدم بكل اطمئنان.",
        son="Dernière phrase musicale, respiration avant le carton final.",
    ),
    dict(
        n="09", time="01:10 → 01:15", dur=5, img=None, ratio="16/9", ratio_note="Carton graphique",
        title="Carton de fin + appel à l'action",
        desc="Fond bleu nuit, logo OPREBATPH centré, filet orange, coordonnées. "
             "Fondu au noir 0,4 s en toute fin. Le numéro reste affiché au moins 3 secondes.",
        s_fr="OPREBATPH — Hygiène · Prévention · Formation<br>Devis et visite de site : [téléphone] · [site web]",
        s_ar="OPREBATPH — النظافة · الوقاية · التكوين<br>عرض أسعار وزيارة ميدانية: [الهاتف] · [الموقع]",
        v_fr="OPREBATPH. La prévention commence par un réflexe. Appelez-nous.",
        v_ar="OPREBATPH. الوقاية تبدأ بردّ فعل. اتصلوا بنا.",
        son="Note finale tenue, silence de 0,5 s avant extinction.",
    ),
]

V09 = [
    dict(
        n="01", time="00:00 → 00:03", dur=3, img="v1-accroche-vertical.jpg", ratio="9/16",
        title="Accroche — le geste",
        desc="Gros plan vertical : la sangle du casque que l'on ferme. Aucun mot avant la seconde 2 : "
             "l'image doit arrêter le pouce. Texte d'accroche en haut, zone safe.",
        s_fr="Ce geste-là évite un accident.",
        s_ar="هذا التصرف يمنع حادثًا.",
        v_fr="Trente secondes pour éviter un accident.",
        v_ar="ثلاثون ثانية لمنع حادث.",
        son="Départ direct sur un impact sonore (clic de la sangle). Musique dès la seconde 0.",
    ),
    dict(
        n="02", time="00:03 → 00:09", dur=6, img="01-equipe-chantier.jpg", ratio="9/16",
        title="Le décor",
        desc="Recadrage vertical de l'équipe devant le chantier. Mouvement lent vers le haut. "
             "Le risque est nommé : chute, produit chimique, poussière.",
        s_fr="Sur un chantier, le risque n'attend pas.",
        s_ar="في الورشة، الخطر لا ينتظر.",
        v_fr="Sur un chantier, le risque n'attend pas. Mais la prévention, si.",
        v_ar="في الورشة، الخطر لا ينتظر. أما الوقاية، فنعم.",
        son="Whoosh de transition, texte animé mot à mot.",
    ),
    dict(
        n="03", time="00:09 → 00:16", dur=7, img="02-hygiene.jpg", ratio="9/16",
        title="Hygiène",
        desc="Plan vertical sur la pulvérisation. Le geste technique occupe le centre du cadre. "
             "Sous-titre en bas, texte arabe au-dessus.",
        s_fr="Hygiène & désinfection",
        s_ar="نظافة وتعقيم",
        v_fr="Hygiène des sites, désinfection, assainissement : nous protégeons vos équipes et vos locaux.",
        v_ar="تعقيم، تنظيف، ونظافة المرافق: نحمي فرقكم ومحلاتكم.",
        son="Spray, texture liquide. Musique régulière, cardio.",
    ),
    dict(
        n="04", time="00:16 → 00:23", dur=7, img="03-prevention.jpg", ratio="9/16",
        title="Prévention",
        desc="L'inspecteur balise la zone. Recadrage vertical serré, regard caméra à la fin du plan. "
             "Carte-titre « Prévention » en bas de cadre.",
        s_fr="Prévention des risques",
        s_ar="الوقاية من المخاطر",
        v_fr="Audit, plan de prévention, équipements de protection : chaque risque a sa solution.",
        v_ar="تشخيص، مخطط وقاية، تجهيزات حماية: لكل خطر حلّه.",
        son="Ruban de balisage, pas. Montée de la musique.",
    ),
    dict(
        n="05", time="00:23 → 00:31", dur=8, img="v2-formation-vertical.jpg", ratio="9/16",
        title="Formation",
        desc="Le formateur montre le harnais, les stagiaires en contrebas. Un cut rapide sur l'exercice "
             "extincteur (image 06) au milieu du plan pour la preuve.",
        s_fr="Formation sur le terrain",
        s_ar="تكوين في الميدان",
        v_fr="Et parce que la sécurité s'apprend, nous formons vos équipes, en salle et sur le terrain.",
        v_ar="ولأن السلامة تُتعلَّم، نكوّن فرقكم في القاعة وفي الميدان.",
        son="Ambiance atelier, voix d'instructions en fond, sommet musical.",
    ),
    dict(
        n="06", time="00:31 → 00:36", dur=5, img="08-cloture.jpg", ratio="9/16",
        title="Le résultat",
        desc="Poignée de main, recadrage vertical sur les deux visages et le sourire de l'équipe. "
             "La tension redescend, le message est positif.",
        s_fr="Zéro accident, ça se prépare.",
        s_ar="صفر حوادث، يُحضَّر له.",
        v_fr="Résultat : des équipes formées, un chantier conforme, un client serein.",
        v_ar="النتيجة: فرق مكوَّنة، ورشة مطابقة، وعميل مطمئن.",
        son="Musique qui s'ouvre, respiration.",
    ),
    dict(
        n="07", time="00:36 → 00:40", dur=4, img=None, ratio="9/16", ratio_note="Carton graphique",
        title="Carton de fin + CTA",
        desc="Fond bleu nuit, logo centré, une seule ligne d'action. Zone haute réservée à l'interface "
             "de la plateforme. Fondu au noir final.",
        s_fr="OPREBATPH<br>Devis gratuit · [téléphone]",
        s_ar="OPREBATPH<br>عرض أسعار مجاني · [الهاتف]",
        v_fr="OPREBATPH. Parlons de votre chantier.",
        v_ar="OPREBATPH. لنتحدث عن ورشتكم.",
        son="Note tenue, coupure nette sur le dernier mot.",
    ),
]

RATE_FR = 2.5   # mots par seconde, débit posé
RATE_AR = 2.0

HOOKS = [
    ("A", "L'urgence maîtrisée",
     "« 30 secondes pour éviter un accident. »",
     "« ثلاثون ثانية لمنع حادث. »",
     "Le plus universel : marche pour un public large, pas seulement le BTP."),
    ("B", "La question qui pique",
     "« Votre chantier est-il vraiment sûr ? »",
     "« هل ورشتكم آمنة فعلًا؟ »",
     "À cibler sur les dirigeants et maîtres d'ouvrage ; à réserver à LinkedIn / site web."),
    ("C", "Le chiffre",
     "« Un accident coûte plus cher qu'une formation. »",
     "« الحادث يكلف أكثر من التكوين. »",
     "Efficace en B2B, mais à valider juridiquement avant diffusion (pas de chiffre inventé)."),
]

DECLINAISONS = [
    ("Master", "16:9 · 1920×1080 · 25 ips", "01:15", "Site web, YouTube, présentation client"),
    ("Social vertical", "9:16 · 1080×1920 · 25/30 ips", "00:40", "Reels, TikTok, Stories Facebook"),
    ("Carré", "1:1 · 1080×1080 · 25 ips", "00:30", "Fil LinkedIn, Facebook"),
    ("Bumper", "16:9 et 9:16 · 6 s", "00:06", "Publicité YouTube, pré-roll"),
    ("Sans texte", "16:9 · clean feed", "01:15", "Version sous-titrée extérieurement / arabe seul"),
]

A_COMPLETER = [
    ("Logo OPREBATPH", "Fichier vectoriel (.ai, .svg ou .pdf) sur fond transparent"),
    ("Coordonnées", "Téléphone, e-mail, site web, adresse exacte, réseaux sociaux"),
    ("Photos réelles", "10 à 15 photos de vos chantiers, de vos équipes et de vos sessions de formation"),
    ("Chiffres", "Nombre de chantiers suivis, de stagiaires formés, années d'expérience (uniquement des données vérifiables)"),
    ("Agréments", "Références réglementaires ou certifications à afficher, s'il y en a"),
    ("Prononciation", "Comment se dit « OPREBATPH » à l'oral : O-péré-bat ? O-pré-bat-pé-ache ?"),
    ("Musique", "Titre et licence de la musique retenue (ou validation d'une piste libre de droits)"),
]

PALETTE = [
    ("#0E2A3C", "Bleu nuit", "Confiance, rigueur, BTP", "Fonds, cartons, habillage"),
    ("#F2811D", "Orange sécurité", "Prévention, énergie, visibilité", "Accents, filets, appels à l'action"),
    ("#2E9E6B", "Vert hygiène", "Propreté, santé, conformité", "Séquence hygiène uniquement"),
    ("#F5F1EA", "Blanc sable", "Clarté, respiration", "Textes sur fond sombre, aplats"),
]


# ---------------------------------------------------------------------------
# OUTILS
# ---------------------------------------------------------------------------
def esc(t: str) -> str:
    return html.escape(t, quote=False)


def plain(t: str) -> str:
    """Retire les balises et normalise pour le comptage de mots."""
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", t or "")).strip()


def words(t: str) -> int:
    return len(plain(t).split())


def badge(vo: str, dur: int, rate: float) -> str:
    w = words(vo)
    need = w / rate
    if need <= dur:
        return f'<span class="ok">≈ {w} mots · {need:.0f} s / {dur} s</span>'
    return f'<span class="warn">≈ {w} mots · {need:.0f} s pour {dur} s — à raccourcir</span>'


def timeline(shots):
    total = sum(s["dur"] for s in shots)
    segs = []
    for s in shots:
        pct = s["dur"] / total * 100
        segs.append(
            f'<div class="seg" style="width:{pct:.2f}%">'
            f'<span>{s["dur"]}s</span></div>'
        )
    return f'<div class="timeline" style="--total:{total}">{"".join(segs)}</div>'


def shot_card(s, ratio_class):
    img = (
        f'<img src="images/{s["img"]}" alt="{esc(s["title"])}" loading="lazy">'
        if s.get("img")
        else f'<div class="media-placeholder"><span>{esc(s.get("ratio_note", "Carton graphique"))}</span></div>'
    )
    return f"""
      <article class="shot {ratio_class}">
        <div class="shot-media">
          <div class="frame">{img}</div>
          <span class="tc">{s["time"]} · {s["dur"]} s</span>
        </div>
        <div class="shot-body">
          <h4><span class="num">{s["n"]}</span> {esc(s["title"])}</h4>
          <p class="desc">{esc(s["desc"])}</p>
          <div class="lines">
            <div class="line">
              <span class="lbl">Texte écran · FR</span>
              <p class="fr">{s["s_fr"]}</p>
            </div>
            <div class="line ar">
              <span class="lbl">نص الشاشة · AR</span>
              <p lang="ar" dir="rtl">{s["s_ar"]}</p>
            </div>
            <div class="line">
              <span class="lbl">Voix off · FR {"".join([badge(s["v_fr"], s["dur"], RATE_FR)])}</span>
              <p class="fr">{esc(s["v_fr"])}</p>
            </div>
            <div class="line ar">
              <span class="lbl">التعليق الصوتي · AR {badge(s["v_ar"], s["dur"], RATE_AR)}</span>
              <p lang="ar" dir="rtl">{s["v_ar"]}</p>
            </div>
          </div>
          <p class="son"><strong>Son / montage</strong> {esc(s["son"])}</p>
        </div>
      </article>
    """


# ---------------------------------------------------------------------------
# HTML
# ---------------------------------------------------------------------------
CSS = """
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Inter:wght@400;500;600;700&family=Noto+Kufi+Arabic:wght@500;700&family=Noto+Naskh+Arabic:wght@400;600&display=swap');

:root{
  --navy:#0E2A3C; --navy-2:#14384F; --navy-3:#1D4A63;
  --orange:#F2811D; --orange-soft:#FDEBD8; --green:#2E9E6B;
  --sand:#F5F1EA; --ink:#16212A; --muted:#5C6B77; --line:#E2DCD2;
  --white:#fff;
  --fr:"Inter","Segoe UI",system-ui,-apple-system,sans-serif;
  --head:"Montserrat","Inter",system-ui,sans-serif;
  --ar:"Noto Naskh Arabic","Noto Kufi Arabic","Geeza Pro","Traditional Arabic",serif;
  --ar-head:"Noto Kufi Arabic","Noto Naskh Arabic","Geeza Pro",sans-serif;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0; background:var(--sand); color:var(--ink);
  font-family:var(--fr); font-size:16px; line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
.wrap{max-width:1180px; margin:0 auto; padding:0 28px}
img{display:block; max-width:100%}
p{margin:0}

/* ---------- couverture ---------- */
.cover{position:relative; min-height:640px; display:flex; align-items:flex-end; overflow:hidden; background:var(--navy)}
.cover img{position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:.62; filter:saturate(.95)}
.cover::after{content:""; position:absolute; inset:0;
  background:linear-gradient(180deg, rgba(14,42,60,.15) 0%, rgba(14,42,60,.72) 55%, rgba(14,42,60,.97) 100%)}
.cover .inner{position:relative; z-index:2; width:100%; padding:56px 0 44px}
.kicker{display:inline-flex; align-items:center; gap:10px; color:#FFD9B3; font:600 12px/1 var(--head);
  letter-spacing:.18em; text-transform:uppercase; margin-bottom:22px}
.kicker::before{content:""; width:34px; height:2px; background:var(--orange)}
.cover h1{font:800 clamp(38px,6vw,68px)/1.02 var(--head); color:#fff; margin:0 0 10px; letter-spacing:-.02em}
.cover h1 em{font-style:normal; color:var(--orange)}
.cover .ar-title{font-family:var(--ar); font-size:clamp(22px,3vw,34px); color:#EADFD2; margin:0 0 26px; direction:rtl; text-align:left}
.cover .sub{color:#D7E2E8; font-size:17px; max-width:700px}
.meta{display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:rgba(255,255,255,.16);
  margin-top:34px; border-radius:4px; overflow:hidden}
.meta div{background:rgba(9,31,45,.72); padding:14px 16px}
.meta dt{font:600 10px/1.4 var(--head); letter-spacing:.14em; text-transform:uppercase; color:#8FB2C4; margin:0 0 4px}
.meta dd{margin:0; color:#fff; font-weight:600; font-size:14px}

/* ---------- sections ---------- */
section{padding:64px 0; border-bottom:1px solid var(--line)}
section:nth-of-type(even){background:#FBF8F3}
.sec-head{display:flex; gap:18px; align-items:baseline; margin-bottom:34px}
.sec-num{font:800 13px/1 var(--head); color:var(--orange); letter-spacing:.16em; padding-top:6px}
.sec-head h2{font:800 clamp(24px,3.4vw,36px)/1.15 var(--head); margin:0; color:var(--navy); letter-spacing:-.01em}
.sec-head .ar{font-family:var(--ar-head); font-size:18px; color:var(--muted); margin:6px 0 0; direction:rtl}
.lede{max-width:760px; color:#33424D; font-size:17px; margin:-14px 0 30px}
h3{font:700 19px/1.3 var(--head); color:var(--navy); margin:0 0 14px}

/* ---------- concept ---------- */
.concept{display:grid; grid-template-columns:1.35fr 1fr; gap:34px}
.big-quote{font:700 clamp(24px,3vw,34px)/1.25 var(--head); color:var(--navy); margin:0 0 12px; letter-spacing:-.01em}
.big-quote span{color:var(--orange)}
.big-quote-ar{font-family:var(--ar); font-size:24px; color:var(--muted); direction:rtl; margin:0 0 18px}
.card{background:#fff; border:1px solid var(--line); border-radius:10px; padding:22px 24px}
.card h4{font:700 13px/1 var(--head); letter-spacing:.12em; text-transform:uppercase; color:var(--orange); margin:0 0 10px}
.card p{color:#33424D; font-size:15px}
.card ul{margin:8px 0 0; padding-left:18px; color:#33424D; font-size:15px}
.card li{margin:5px 0}
.stack{display:grid; gap:16px}

/* ---------- palette ---------- */
.swatches{display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-top:8px}
.sw{border-radius:8px; overflow:hidden; border:1px solid var(--line); background:#fff}
.sw .chip{height:78px}
.sw .txt{padding:10px 12px}
.sw code{font:600 11px/1.4 ui-monospace,Menlo,monospace; color:var(--muted)}
.sw strong{display:block; font-size:13px; color:var(--navy)}
.sw small{color:var(--muted); font-size:12px; display:block; line-height:1.45}

/* ---------- tableaux ---------- */
table{width:100%; border-collapse:collapse; font-size:14.5px; background:#fff; border:1px solid var(--line);
  border-radius:10px; overflow:hidden}
th{text-align:left; font:700 11px/1.4 var(--head); letter-spacing:.1em; text-transform:uppercase;
  color:#fff; background:var(--navy); padding:11px 14px}
td{padding:11px 14px; border-top:1px solid var(--line); vertical-align:top; color:#33424D}
tbody tr:nth-child(even) td{background:#FBF8F3}
td strong{color:var(--navy)}

/* ---------- timeline ---------- */
.timeline{display:flex; gap:3px; margin:0 0 22px; height:34px; align-items:stretch}
.timeline .seg{background:var(--navy-3); border-radius:4px; display:flex; align-items:center; justify-content:center;
  color:#DCEAF2; font:600 10.5px/1 var(--head); min-width:22px; transition:.2s}
.timeline .seg:nth-child(3n+1){background:var(--navy)}
.timeline .seg:nth-child(4n){background:var(--orange)}
.timeline .seg:hover{filter:brightness(1.18)}
.timeline-lg{height:40px}

/* ---------- fiches plan ---------- */
.shots{display:grid; gap:22px}
.shot{display:grid; grid-template-columns:330px 1fr; gap:24px; background:#fff; border:1px solid var(--line);
  border-radius:12px; padding:16px; break-inside:avoid; page-break-inside:avoid}
.shot.vert{grid-template-columns:230px 1fr}
.shot-media{position:relative}
.frame{position:relative; border-radius:8px; overflow:hidden; background:#0B2231; aspect-ratio:16/9}
.shot.vert .frame{aspect-ratio:9/16}
.frame img{width:100%; height:100%; object-fit:cover}
.media-placeholder{height:100%; display:flex; align-items:center; justify-content:center; text-align:center;
  color:#F7C79A; background:repeating-linear-gradient(135deg,#0E2A3C,#0E2A3C 12px,#123349 12px,#123349 24px);
  font:600 12px/1.5 var(--head); letter-spacing:.08em; text-transform:uppercase; padding:18px}
.tc{position:absolute; top:8px; left:8px; background:rgba(9,31,45,.85); color:#fff; font:600 11px/1 var(--head);
  padding:6px 9px; border-radius:4px; letter-spacing:.04em; backdrop-filter:blur(4px)}
.shot-body{min-width:0}
.shot h4{font:700 17px/1.3 var(--head); margin:2px 0 8px; color:var(--navy); display:flex; gap:9px; align-items:baseline}
.shot h4 .num{font:800 12px/1 var(--head); color:var(--orange); letter-spacing:.06em}
.desc{color:#41525E; font-size:14.5px; margin-bottom:14px}
.lines{border-top:1px solid var(--line); border-bottom:1px solid var(--line); padding:12px 0; display:grid; gap:10px}
.line{display:grid; grid-template-columns:1fr; gap:2px}
.lbl{font:600 10px/1.5 var(--head); letter-spacing:.11em; text-transform:uppercase; color:var(--muted);
  display:flex; gap:8px; align-items:center; flex-wrap:wrap}
.line p{font-size:15px; color:var(--ink)}
.line p.fr{font-weight:500}
.line.ar p{font-family:var(--ar); font-size:17px; line-height:1.9; text-align:right}
.line.ar .lbl{font-family:var(--ar-head); letter-spacing:0; font-size:11.5px; text-transform:none}
.ok{background:#E4F4EC; color:#1D7A4E; font:600 10px/1 ui-monospace,monospace; padding:3px 6px; border-radius:3px; letter-spacing:0}
.warn{background:#FDECDF; color:#B4530D; font:600 10px/1 ui-monospace,monospace; padding:3px 6px; border-radius:3px; letter-spacing:0}
.son{font-size:13px; color:var(--muted); margin-top:10px}
.son strong{color:var(--navy); font:700 10px/1.4 var(--head); letter-spacing:.1em; text-transform:uppercase;
  margin-right:8px}

/* ---------- formats ---------- */
.formats{display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:26px}
.format{background:#fff; border:1px solid var(--line); border-radius:12px; padding:22px 24px; position:relative; overflow:hidden}
.format::before{content:""; position:absolute; top:0; left:0; width:4px; height:100%; background:var(--orange)}
.format h4{font:800 22px/1.2 var(--head); color:var(--navy); margin:0 0 4px}
.format .ratio{font:600 11px/1 var(--head); letter-spacing:.12em; text-transform:uppercase; color:var(--orange); margin-bottom:12px}
.format p{font-size:14.5px; color:#41525E}

/* ---------- safe zone ---------- */
.safezone{display:grid; grid-template-columns:180px 1fr; gap:26px; align-items:center; background:#fff;
  border:1px solid var(--line); border-radius:12px; padding:22px}
.phone{position:relative; width:180px; aspect-ratio:9/16; border-radius:14px; overflow:hidden;
  background:linear-gradient(160deg,#123349,#0B2231); border:6px solid #0A1D29}
.phone .safe{position:absolute; inset:12% 8%; border:1px dashed rgba(242,129,29,.85); border-radius:6px}
.phone .ui{position:absolute; left:8%; right:8%; height:12%; bottom:6%; background:rgba(255,255,255,.08);
  border-radius:5px; border:1px dashed rgba(255,255,255,.35)}
.phone .cap{position:absolute; left:10%; right:10%; bottom:22%; height:9%; background:rgba(242,129,29,.22);
  border:1px solid rgba(242,129,29,.55); border-radius:3px}
.phone span{position:absolute; font:600 8.5px/1 var(--head); color:#fff; letter-spacing:.08em; text-transform:uppercase}
.phone .s1{top:13%; left:10%}
.phone .s2{bottom:32%; left:10%}
.phone .s3{bottom:7.6%; left:10%; color:#BBD3DF}

/* ---------- voix off ---------- */
.vo-grid{display:grid; grid-template-columns:1fr 1fr; gap:22px}
.vo-block{background:#fff; border:1px solid var(--line); border-radius:12px; padding:24px}
.vo-block h4{font:700 13px/1.4 var(--head); letter-spacing:.12em; text-transform:uppercase; color:var(--orange); margin:0 0 4px}
.vo-block .tag{font-size:12px; color:var(--muted); margin-bottom:16px}
.vo-block p{font-size:15.5px; line-height:1.75; color:var(--ink); margin-bottom:12px}
.vo-block.ar p{font-family:var(--ar); font-size:18px; line-height:2.05; text-align:right; direction:rtl}
.vo-block .dot{color:var(--orange); font-weight:700}
details{background:#fff; border:1px solid var(--line); border-radius:10px; padding:14px 18px; margin-top:14px}
summary{cursor:pointer; font-weight:600; color:var(--navy); font-size:14.5px}
details p{font-size:14.5px; color:#41525E; margin-top:10px}

/* ---------- checklists ---------- */
.cols2{display:grid; grid-template-columns:1fr 1fr; gap:22px}
.check{list-style:none; padding:0; margin:0}
.check li{position:relative; padding:8px 0 8px 28px; font-size:14.7px; color:#33424D; border-bottom:1px dashed var(--line)}
.check li:last-child{border:0}
.check li::before{content:""; position:absolute; left:0; top:12px; width:14px; height:14px; border:2px solid var(--navy-3);
  border-radius:3px}
.check li strong{color:var(--navy)}

/* ---------- footer ---------- */
footer{background:var(--navy); color:#B9CDD8; padding:40px 0 52px; font-size:13.5px}
footer .wrap{display:flex; justify-content:space-between; gap:24px; flex-wrap:wrap; align-items:flex-start}
footer strong{color:#fff; font-family:var(--head); letter-spacing:.04em}
footer a{color:#FFD9B3}
.print-btn{position:fixed; right:22px; bottom:22px; z-index:50; background:var(--orange); color:#fff; border:0;
  border-radius:999px; padding:13px 20px; font:700 13px/1 var(--head); cursor:pointer; box-shadow:0 10px 26px rgba(14,42,60,.28)}
.print-btn:hover{background:#d9710f}

/* ---------- responsive ---------- */
@media (max-width:900px){
  .concept,.formats,.vo-grid,.cols2{grid-template-columns:1fr}
  .shot,.shot.vert{grid-template-columns:1fr}
  .shot.vert .frame{aspect-ratio:16/9}
  .meta{grid-template-columns:1fr 1fr}
  .swatches{grid-template-columns:1fr 1fr}
  .shot.vert .shot-media{max-width:320px}
}
@media (max-width:560px){
  .wrap{padding:0 18px}
  section{padding:44px 0}
  .cover{min-height:520px}
  .safezone{grid-template-columns:1fr; justify-items:center; text-align:center}
  .print-btn{right:14px; bottom:14px; padding:11px 16px}
}

/* ---------- impression ---------- */
@media print{
  @page{size:A4; margin:12mm}
  body{background:#fff; font-size:11pt}
  .print-btn{display:none}
  .cover{min-height:250mm; page-break-after:always}
  .cover img{opacity:.5}
  section{page-break-inside:auto; padding:26px 0; border-color:#ddd}
  .sec-head{page-break-after:avoid}
  .shot{page-break-inside:avoid; box-shadow:none; grid-template-columns:238px 1fr; gap:18px}
  .shot.vert{grid-template-columns:168px 1fr}
  .shot img{max-height:120mm}
  .shot.vert .frame{aspect-ratio:9/16; max-height:110mm}
  table{page-break-inside:avoid; font-size:9.5pt}
  .timeline{page-break-inside:avoid}
  .vo-block{page-break-inside:avoid}
  *{-webkit-print-color-adjust:exact; print-color-adjust:exact}
}
"""


def build_html():
    a_cards = "\n".join(shot_card(s, "land") for s in V16)
    b_cards = "\n".join(shot_card(s, "vert") for s in V09)

    swatches = "\n".join(
        f'<div class="sw"><div class="chip" style="background:{c}"></div>'
        f'<div class="txt"><strong>{n}</strong><code>{c}</code><small>{role}<br><em>{use}</em></small></div></div>'
        for c, n, role, use in PALETTE
    )

    decl = "\n".join(
        f"<tr><td><strong>{n}</strong></td><td>{f}</td><td>{d}</td><td>{u}</td></tr>"
        for n, f, d, u in DECLINAISONS
    )

    todo = "\n".join(f"<tr><td><strong>{n}</strong></td><td>{d}</td></tr>" for n, d in A_COMPLETER)

    hooks = "\n".join(
        f'<div class="card"><h4>Accroche {k} · {t}</h4><p class="fr" style="font-weight:600">{fr}</p>'
        f'<p lang="ar" dir="rtl" style="font-family:var(--ar); font-size:17px; color:var(--muted); margin:4px 0 8px">{ar}</p>'
        f'<p>{note}</p></div>'
        for k, t, fr, ar, note in HOOKS
    )

    # script voix off (FR)
    vo_fr = []
    for s in V16:
        vo_fr.append(f'<p><span class="dot">{s["time"][:5]}</span> {esc(s["v_fr"])}</p>')
    vo_ar = []
    for s in V16:
        vo_ar.append(f'<p>{s["v_ar"]}</p>')

    vo_a_len = sum(words(s["v_fr"]) for s in V16) / RATE_FR
    vo_b_len = sum(words(s["v_fr"]) for s in V09) / RATE_FR

    vo_fr_b = []
    for s in V09:
        vo_fr_b.append(f'<p><span class="dot">{s["time"][:5]}</span> {esc(s["v_fr"])}</p>')
    vo_ar_b = []
    for s in V09:
        vo_ar_b.append(f'<p>{s["v_ar"]}</p>')

    return f"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>OPREBATPH — Script &amp; storyboard vidéo · FR / AR</title>
<meta name="description" content="Script, storyboard et spécifications de production de la vidéo institutionnelle OPREBATPH — hygiène, prévention, formation. Versions 16:9 et 9:16, bilingue français / arabe.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<style>{CSS}</style>
</head>
<body>
<button class="print-btn" onclick="window.print()">Imprimer / PDF</button>

<header class="cover">
  <img src="images/01-equipe-chantier.jpg" alt="Équipe OPREBATPH en équipements de protection sur un chantier">
  <div class="inner wrap">
    <div class="kicker">Film institutionnel · Hygiène · Prévention · Formation</div>
    <h1>Chaque geste<br><em>protège.</em></h1>
    <p class="ar-title" lang="ar" dir="rtl">كل تصرف يحمي.</p>
    <p class="sub">Script, storyboard et dossier de production de la vidéo OPREBATPH.
      Deux montages — un master 16:9 de 75 secondes et une version verticale de 40 secondes —
      pensés en français et en arabe.</p>
    <dl class="meta">
      <div><dt>Client</dt><dd>OPREBATPH</dd></div>
      <div><dt>Livrable</dt><dd>Script + storyboard</dd></div>
      <div><dt>Formats</dt><dd>16:9 · 9:16 · 1:1</dd></div>
      <div><dt>Version</dt><dd>{VERSION}</dd></div>
    </dl>
  </div>
</header>

<main>

<!-- 01 CONCEPT -->
<section id="concept">
  <div class="wrap">
    <div class="sec-head">
      <span class="sec-num">01</span>
      <div>
        <h2>Le concept</h2>
        <p class="ar" lang="ar" dir="rtl">الفكرة</p>
      </div>
    </div>

    <div class="concept">
      <div>
        <p class="big-quote">« La prévention ne se voit pas.<br><span>C'est justement pour ça qu'elle sauve.</span> »</p>
        <p class="big-quote-ar" lang="ar" dir="rtl">« الوقاية لا تُرى، ولهذا بالضبط هي التي تُنقذ. »</p>
        <p class="lede">Le film ne vend pas la peur : il montre le professionnalisme. On part d'un geste minuscule —
          fermer la sangle d'un casque — pour arriver à une idée simple : sur un chantier, la sécurité n'est pas
          une contrainte administrative, c'est une méthode de travail. OPREBATPH est la méthode.</p>

        <div class="stack">
          <div class="card">
            <h4>Message clé</h4>
            <p><strong>OPREBATPH réunit l'hygiène, la prévention et la formation en un seul partenaire</strong>, présent
              du premier jour du chantier à la livraison. Une seule équipe, une seule responsabilité, zéro angle mort.</p>
          </div>
          <div class="card">
            <h4>Structure en trois temps</h4>
            <ul>
              <li><strong>Le risque</strong> — on montre le chantier réel, sans dramatiser (plans 01 à 02).</li>
              <li><strong>La réponse</strong> — hygiène, prévention, formation, preuve par le geste (plans 03 à 07).</li>
              <li><strong>Le résultat</strong> — un chantier sûr, une équipe formée, un client serein (plans 08 à 09).</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="stack">
        <div class="card">
          <h4>Ton</h4>
          <p>Posé, concret, jamais anxiogène. Des phrases courtes, des verbes d'action, aucune promesse invérifiable.
            On parle à un chef d'entreprise, pas à un jury.</p>
        </div>
        <div class="card">
          <h4>Cible</h4>
          <p>Dirigeants de PME du bâtiment et des travaux publics, maîtres d'ouvrage, responsables HSE et
            conducteurs de travaux, en Algérie. Décideurs qui n'ont ni le temps ni l'envie d'un discour commercial.</p>
        </div>
        <div class="card">
          <h4>Ce que le spectateur doit retenir</h4>
          <p>« Ils font les trois : hygiène, prévention, formation. Et ils sont sur le terrain. »</p>
          <p lang="ar" dir="rtl" style="direction:rtl; text-align:right; font-family:var(--ar); font-size:17px; margin-top:8px">
            « يقدمون الثلاثة معًا: النظافة، الوقاية، التكوين. وهم حاضرون في الميدان. »</p>
        </div>
      </div>
    </div>

    <h3 style="margin-top:42px">Palette &amp; typographie</h3>
    <div class="swatches">{swatches}</div>
    <div class="card" style="margin-top:16px">
      <h4>Typographie</h4>
      <p><strong>Montserrat SemiBold / Bold</strong> pour les titres et cartons (impact, lisibilité mobile) ·
        <strong>Inter</strong> pour le corps et les sous-titres ·
        <strong>Noto Kufi Arabic</strong> pour les titres arabes et <strong>Noto Naskh Arabic</strong> pour les
        sous-titres arabes. Deux graisses maximum par langue, pas d'italique, pas d'ombrage.</p>
    </div>
  </div>
</section>

<!-- 02 FORMATS -->
<section id="formats">
  <div class="wrap">
    <div class="sec-head">
      <span class="sec-num">02</span>
      <div>
        <h2>Les deux montages</h2>
        <p class="ar" lang="ar" dir="rtl">النسختان</p>
      </div>
    </div>

    <div class="formats">
      <div class="format">
        <h4>Version A — Master</h4>
        <p class="ratio">16:9 · 1920×1080 · 25 ips · 75 s</p>
        <p>Le film de référence : site web, présentation commerciale, YouTube, écran d'accueil.
          Rythme posé, voix off complète, cartons de chapitre.</p>
      </div>
      <div class="format">
        <h4>Version B — Social</h4>
        <p class="ratio">9:16 · 1080×1920 · 25/30 ips · 40 s</p>
        <p>Le film d'accroche : Reels, TikTok, Stories. Même histoire, resserrée sur les gestes,
          textes incrustés lisibles sans son.</p>
      </div>
    </div>

    <h3>Répartition du temps</h3>
    <p style="font-size:13px; color:var(--muted); margin-bottom:8px">Version A · 16:9 · 75 s</p>
    {timeline(V16)}
    <p style="font-size:13px; color:var(--muted); margin-bottom:8px">Version B · 9:16 · 40 s</p>
    {timeline(V09)}

    <div class="safezone" style="margin-top:26px">
      <div class="phone">
        <div class="safe"></div>
        <div class="cap"></div>
        <div class="ui"></div>
        <span class="s1">Zone utile</span>
        <span class="s2">Sous-titres</span>
        <span class="s3">Interface app</span>
      </div>
      <div>
        <h3 style="margin-bottom:8px">Règles de cadrage vertical</h3>
        <p style="color:#41525E; font-size:15px">Le cadre 9:16 est un cadre contraint : il faut tourner pour lui,
          pas recadrer un master horizontal. Trois règles suffisent.</p>
        <ul style="color:#41525E; font-size:15px; margin:12px 0 0; padding-left:18px">
          <li><strong>Zone utile</strong> — tout ce qui compte (visage, geste, logo) reste dans les 80 % centraux.</li>
          <li><strong>Bandeau bas</strong> — 20 % réservés à l'interface de la plateforme : jamais de texte important là.</li>
          <li><strong>Sous-titres</strong> — français en bas de la zone utile, arabe juste au-dessus, deux lignes maximum.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- 03 VERSION A -->
<section id="version-a">
  <div class="wrap">
    <div class="sec-head">
      <span class="sec-num">03</span>
      <div>
        <h2>Version A · 16:9 — 75 secondes</h2>
        <p class="ar" lang="ar" dir="rtl">النسخة أ · 75 ثانية</p>
      </div>
    </div>
    <p class="lede">Neuf plans, un seul fil narratif. Les durées sont des cibles de montage : on peut couper
      0,5 s ici ou là, jamais dépasser 75 secondes sans réécrire la voix off.</p>
    <div class="shots">{a_cards}</div>
  </div>
</section>

<!-- 04 VERSION B -->
<section id="version-b">
  <div class="wrap">
    <div class="sec-head">
      <span class="sec-num">04</span>
      <div>
        <h2>Version B · 9:16 — 40 secondes</h2>
        <p class="ar" lang="ar" dir="rtl">النسخة ب · 40 ثانية</p>
      </div>
    </div>
    <p class="lede">Même histoire, autre grammaire : accroche immédiate, texte à l'écran autonome (la majorité
      des vues se font sans son), une seule idée par plan.</p>
    <div class="shots">{b_cards}</div>
  </div>
</section>

<!-- 05 VOIX OFF -->
<section id="voix-off">
  <div class="wrap">
    <div class="sec-head">
      <span class="sec-num">05</span>
      <div>
        <h2>Script voix off</h2>
        <p class="ar" lang="ar" dir="rtl">نص التعليق الصوتي</p>
      </div>
    </div>
    <p class="lede">À lire d'une traite pour l'enregistrement. Débit cible : 2,5 mots/seconde en français,
      2 mots/seconde en arabe — un débit posé, jamais publicitaire. Les deux langues sont enregistrées
      séparément, avec la même intention.</p>

    <div class="card" style="margin-bottom:26px; border-left:4px solid var(--green)">
      <h4>Contrôle de durée</h4>
      <p>Voix off française : <strong>≈ {vo_a_len:.0f} s de parole sur 75 s</strong> en version A, et
        <strong>≈ {vo_b_len:.0f} s sur 40 s</strong> en version B. Le reste, ce sont des silences : ils laissent
        respirer les images et donnent du poids aux phrases. Résister à la tentation de remplir.</p>
    </div>

    <div class="vo-grid">
      <div class="vo-block">
        <h4>Français · version A (75 s)</h4>
        <p class="tag">Voix posée, médium, légèrement grave · 1 prise par plan</p>
        {"".join(vo_fr)}
      </div>
      <div class="vo-block ar">
        <h4>العربية · النسخة أ</h4>
        <p class="tag">صوت هادئ وواثق · فصحى مبسطة</p>
        {"".join(vo_ar)}
      </div>
      <div class="vo-block">
        <h4>Français · version B (40 s)</h4>
        <p class="tag">Même voix, un peu plus directe, plus proche du micro</p>
        {"".join(vo_fr_b)}
      </div>
      <div class="vo-block ar">
        <h4>العربية · النسخة ب</h4>
        <p class="tag">نفس الصوت · إيقاع أسرع قليلًا</p>
        {"".join(vo_ar_b)}
      </div>
    </div>

    <details>
      <summary>Si la voix off arabe doit être en darja plutôt qu'en arabe standard</summary>
      <p>L'arabe standard fonctionne pour un film institutionnel et reste compris partout. Si OPREBATPH préfère
        la darja algérienne — plus proche des équipes de chantier — garder alors la darja pour la version B
        (réseaux sociaux) et l'arabe standard pour la version A. Ne pas mélanger les deux registres dans un même film.</p>
    </details>
    <details>
      <summary>Musique &amp; ambiance sonore</summary>
      <p>Instrumental corporate à percussions, 100–115 BPM, sans voix. Montée continue jusqu'au plan 06
        (exercice extincteur), puis redescente émotionnelle sur les plans 07 et 08, note tenue sous le carton final.
        Sons réels conservés et mixés bas : chantier, spray, extincteur, pas — ils donnent la crédibilité que
        la musique seule ne donne pas. Niveau final : −14 LUFS, crête à −1 dBTP. Licence commerciale obligatoire,
        titre et référence conservés dans le dossier de livraison.</p>
    </details>
    <details>
      <summary>Sous-titres</summary>
      <p>Deux fichiers par montage : <code>.srt</code> français et <code>.srt</code> arabe, encodés UTF-8.
        Deux lignes maximum, 32 caractères par ligne, 1 à 6 secondes à l'écran. Le carton final et les
        coordonnées ne sont jamais sous-titrés : ils sont déjà à l'image.</p>
    </details>
  </div>
</section>

<!-- 06 HABILLAGE -->
<section id="habillage">
  <div class="wrap">
    <div class="sec-head">
      <span class="sec-num">06</span>
      <div>
        <h2>Habillage graphique</h2>
        <p class="ar" lang="ar" dir="rtl">الهوية البصرية</p>
      </div>
    </div>
    <div class="cols2">
      <div class="card">
        <h4>Cartons de chapitre</h4>
        <p>Bandeau bleu nuit pleine largeur en bas de cadre, filet orange de 4 px sur le bord supérieur du bandeau,
          titre en Montserrat Bold blanc, sous-titre arabe en Noto Kufi sous le titre. Apparition en 0,3 s,
          maintien 2,5 s, disparition en 0,3 s. Un seul carton à l'écran à la fois.</p>
      </div>
      <div class="card">
        <h4>Carton de fin</h4>
        <p>Fond bleu nuit uni (pas de photo), logo centré, filet orange, une ligne de coordonnées.
          Reste affiché au minimum 3 secondes : c'est la seule information que le spectateur doit pouvoir
          noter. Fondu au noir de 0,4 s.</p>
      </div>
      <div class="card">
        <h4>Transitions</h4>
        <p>Coupe franche par défaut. Trois fondus enchaînés seulement : 02→03 (0,3 s), 06→07 (0,4 s),
          08→09 (0,6 s). Aucun effet de style : ni zoom brusque, ni glitch, ni transition « tendance ».
          La sobriété est le message.</p>
      </div>
      <div class="card">
        <h4>Étalonnage</h4>
        <p>Base chaude et naturelle, peaux justes, bleus légèrement désaturés pour ne pas concurrencer le bleu
          de la marque, orange des EPI poussé de 5 à 8 % — c'est la couleur qui doit attirer l'œil.
          Grain très léger (2–4 %) pour éviter l'aspect « image de stock ».</p>
      </div>
    </div>
  </div>
</section>

<!-- 07 PRODUCTION -->
<section id="production">
  <div class="wrap">
    <div class="sec-head">
      <span class="sec-num">07</span>
      <div>
        <h2>Production &amp; livraison</h2>
        <p class="ar" lang="ar" dir="rtl">الإنتاج والتسليم</p>
      </div>
    </div>

    <div class="cols2">
      <div>
        <h3>Avant le tournage</h3>
        <ul class="check">
          <li><strong>Autorisation de tournage</strong> écrite du maître d'ouvrage et du chef de chantier.</li>
          <li><strong>Autorisation d'image</strong> de chaque personne identifiable (équipe, stagiaires, client).</li>
          <li><strong>EPI complets</strong> pour toute l'équipe, y compris le cadreur : un film sur la sécurité avec
            un cadreur sans casque est un contre-sens.</li>
          <li><strong>Chantier propre et rangé</strong> : le décor raconte le sérieux de l'entreprise.</li>
          <li><strong>Deux jours de tournage</strong> : un jour chantier (lumière du matin et de fin de journée),
            une demi-journée salle de formation, une demi-journée pour les inserts EPI.</li>
          <li><strong>Plans de coupe</strong> : 15 à 20 inserts de 3 secondes (mains, outils, panneaux, regards) —
            c'est ce qui permet de sauver un montage.</li>
        </ul>
      </div>
      <div>
        <h3>Après le tournage</h3>
        <ul class="check">
          <li><strong>Montage image</strong> : version A puis version B, jamais l'inverse.</li>
          <li><strong>Enregistrement voix off</strong> FR et AR, en studio, même micro, même séance si possible.</li>
          <li><strong>Mixage</strong> : dialogue −14 LUFS, musique 6 dB sous la voix, sons d'ambiance 12 dB sous la voix.</li>
          <li><strong>Sous-titres</strong> FR et AR relus par un locuteur natif (surtout pour l'arabe).</li>
          <li><strong>Contrôle final</strong> : lecture sur téléphone, sans son, puis avec son — c'est le vrai test.</li>
          <li><strong>Livraison</strong> : MP4 H.264, 8 à 12 Mbit/s, plus une version ProRes du master pour archivage.</li>
        </ul>
      </div>
    </div>

    <h3 style="margin-top:38px">Déclinaisons à livrer</h3>
    <table>
      <thead><tr><th>Version</th><th>Format</th><th>Durée</th><th>Usage</th></tr></thead>
      <tbody>{decl}</tbody>
    </table>

    <div class="card" style="margin-top:24px; border-left:4px solid var(--orange)">
      <h4>Note sur les visuels de ce storyboard</h4>
      <p>Les images de ce document sont des <strong>images de référence générées</strong> : elles fixent le cadre, la
        lumière et l'intention de chaque plan, pas la réalité du tournage. Pour le film final, tourner avec les
        vraies équipes et les vrais chantiers d'OPREBATPH : la crédibilité d'un film de prévention tient à
        l'authenticité des visages et des lieux. Si le tournage n'est pas possible, ces visuels peuvent servir de
        base à une version animée (motion design sur photos), en le signalant clairement.</p>
    </div>
  </div>
</section>

<!-- 08 ANNEXES -->
<section id="annexes">
  <div class="wrap">
    <div class="sec-head">
      <span class="sec-num">08</span>
      <div>
        <h2>Annexes</h2>
        <p class="ar" lang="ar" dir="rtl">الملاحق</p>
      </div>
    </div>

    <h3>Trois accroches à tester</h3>
    <div class="cols2" style="margin-bottom:34px">{hooks}</div>

    <h3>À compléter par OPREBATPH</h3>
    <p style="color:#41525E; margin-bottom:14px; font-size:15px">Rien n'a été inventé dans ce document :
      les informations manquantes sont signalées entre crochets <code>[ ]</code> et doivent être fournies
      avant la version finale.</p>
    <table>
      <thead><tr><th>Élément</th><th>Ce qu'il faut fournir</th></tr></thead>
      <tbody>{todo}</tbody>
    </table>
  </div>
</section>

</main>

<footer>
  <div class="wrap">
    <div>
      <strong>OPREBATPH</strong><br>
      Hygiène · Prévention · Formation<br>
      Script &amp; storyboard — {VERSION}
    </div>
    <div style="text-align:right">
      Document de travail — FR / AR<br>
      Deux montages : 16:9 · 75 s et 9:16 · 40 s<br>
      <span style="color:#7E9AAA">Visuels de référence générés pour le storyboard</span>
    </div>
  </div>
</footer>
</body>
</html>
"""


# ---------------------------------------------------------------------------
# MARKDOWN (script texte seul)
# ---------------------------------------------------------------------------
def build_md():
    out = [
        "# OPREBATPH — Script vidéo (FR / AR)",
        "",
        f"*{VERSION} · hygiène, prévention, formation · deux montages : 16:9 (75 s) et 9:16 (40 s)*",
        "",
        "> Document texte pour validation client et enregistrement de la voix off.",
        "> Version mise en page : `storyboard-oprebatph.html`.",
        "",
        "## Concept",
        "",
        "**Titre : « Chaque geste protège. » — كل تصرف يحمي.**",
        "",
        "Message clé : OPREBATPH réunit l'hygiène, la prévention et la formation en un seul partenaire, "
        "présent du premier jour du chantier à la livraison.",
        "",
        "---",
        "",
        "## Version A — 16:9 · 75 secondes",
        "",
    ]
    for s in V16:
        out += [
            f"### Plan {s['n']} · {s['title']}",
            f"*{s['time']} — {s['dur']} s · visuel : `images/{s['img']}`*" if s.get("img") else f"*{s['time']} — {s['dur']} s · carton graphique*",
            "",
            s["desc"],
            "",
            f"**Texte écran FR** — {plain(s['s_fr'])}",
            f"**نص الشاشة** — {plain(s['s_ar'])}",
            "",
            f"**VO FR** — {s['v_fr']}",
            f"**VO AR** — {s['v_ar']}",
            "",
            f"*Son / montage : {s['son']}*",
            "",
        ]
    out += ["---", "", "## Version B — 9:16 · 40 secondes", ""]
    for s in V09:
        out += [
            f"### Plan {s['n']} · {s['title']}",
            f"*{s['time']} — {s['dur']} s · visuel : `images/{s['img']}`*" if s.get("img") else f"*{s['time']} — {s['dur']} s · carton graphique*",
            "",
            s["desc"],
            "",
            f"**Texte écran FR** — {plain(s['s_fr'])}",
            f"**نص الشاشة** — {plain(s['s_ar'])}",
            "",
            f"**VO FR** — {s['v_fr']}",
            f"**VO AR** — {s['v_ar']}",
            "",
            f"*Son / montage : {s['son']}*",
            "",
        ]
    out += [
        "---",
        "",
        "## Voix off continue — version A (français)",
        "",
        " ".join(s["v_fr"] for s in V16),
        "",
        "## التعليق الصوتي المستمر — النسخة أ",
        "",
        " ".join(s["v_ar"] for s in V16),
        "",
        "## Voix off continue — version B (français)",
        "",
        " ".join(s["v_fr"] for s in V09),
        "",
        "## التعليق الصوتي المستمر — النسخة ب",
        "",
        " ".join(s["v_ar"] for s in V09),
        "",
        "---",
        "",
        "## À compléter avant la version finale",
        "",
    ]
    out += [f"- **{n}** — {d}" for n, d in A_COMPLETER]
    out += [
        "",
        "## Accroches à tester",
        "",
    ]
    out += [f"- **{k} — {t}** : {fr} / {ar}  \n  {note}" for k, t, fr, ar, note in HOOKS]
    out.append("")
    return "\n".join(out)


if __name__ == "__main__":
    (HERE / "storyboard-oprebatph.html").write_text(build_html(), encoding="utf-8")
    (HERE / "script-oprebatph.md").write_text(build_md(), encoding="utf-8")
    # petit contrôle de cohérence
    for name, shots in (("A (16:9)", V16), ("B (9:16)", V09)):
        print(f"Version {name} : {sum(s['dur'] for s in shots)} s, {len(shots)} plans")
    print("OK — storyboard-oprebatph.html + script-oprebatph.md générés.")
