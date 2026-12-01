'use strict';
/* ==========================================================================
   Mat-Riels Informatique — Données du site (démo)
   Catalogue, catégories, wilayas, frais de livraison & codes promo.
   Prix en dinars algériens (DA).
   ========================================================================== */

/* ---------- Catégories ---------- */
const CATEGORIES = [
  { id: 'portables',     label: 'Ordinateurs portables', icon: 'laptop',   blurb: 'Bureautique, étudiant & gaming' },
  { id: 'bureau',        label: 'PC de bureau',          icon: 'desktop',  blurb: 'Tours, SFF & configurations gamer' },
  { id: 'imprimantes',   label: 'Imprimantes',           icon: 'printer',  blurb: "Laser, jet d'encre & multifonctions" },
  { id: 'ecrans',        label: 'Écrans',                icon: 'monitor',  blurb: 'Bureautique, design & gaming' },
  { id: 'peripheriques', label: 'Périphériques',         icon: 'keyboard', blurb: 'Claviers, souris & webcams' },
  { id: 'composants',    label: 'Composants',            icon: 'chip',     blurb: 'SSD, mémoire & cartes graphiques' },
  { id: 'reseau',        label: 'Réseau & énergie',      icon: 'wifi',     blurb: 'Routeurs, switchs & onduleurs' },
  { id: 'stockage',      label: 'Stockage externe',      icon: 'drive',    blurb: 'Disques externes & clés USB' }
];

const BADGES = { best: 'Best-seller', new: 'Nouveau', promo: 'Promo' };
const STOCK_LABELS = { in: 'En stock', low: 'Stock faible', order: 'Sur commande' };

/* ---------- Catalogue ---------- */
const PRODUCTS = [
  /* --- Ordinateurs portables --- */
  {
    id: 'hp-15s', name: 'HP 15s-fq5012nk', brand: 'HP', category: 'portables',
    price: 78900, oldPrice: null, badge: 'best', rating: 4.5, reviews: 128, stock: 'in',
    image: 'assets/images/products/hp-15s.jpg',
    short: 'Core i3-1215U · 8 Go · SSD 512 Go · 15,6" FHD',
    desc: "Le HP 15s est l'ordinateur portable idéal pour les étudiants et les professionnels à la recherche d'un excellent rapport qualité-prix. Châssis fin et léger, clavier confortable avec pavé numérique et autonomie de 8 heures : un compagnon fiable au quotidien, au bureau comme à la maison.",
    specs: [
      ['Processeur', 'Intel Core i3-1215U — 6 cœurs, jusqu\'à 4,4 GHz'],
      ['Mémoire', '8 Go DDR4 3200 MHz'],
      ['Stockage', 'SSD NVMe 512 Go'],
      ['Écran', '15,6" Full HD (1920 × 1080) antireflet'],
      ['Graphismes', 'Intel UHD Graphics'],
      ['Connectique', 'USB-C, 2× USB-A, HDMI, jack 3,5 mm'],
      ['Autonomie', "Jusqu'à 8 heures"],
      ['Poids', '1,69 kg']
    ],
    features: ['Châssis fin de 17,9 mm, facile à transporter', 'Clavier complet avec pavé numérique', 'Wi-Fi 5 et Bluetooth 5.0 intégrés', 'Démarrage en moins de 10 secondes grâce au SSD NVMe']
  },
  {
    id: 'lenovo-ideapad-slim3', name: 'Lenovo IdeaPad Slim 3 15IAU7', brand: 'Lenovo', category: 'portables',
    price: 109900, oldPrice: null, badge: 'new', rating: 4.6, reviews: 94, stock: 'in',
    image: 'assets/images/products/lenovo-ideapad-slim3.jpg',
    short: 'Core i5-1235U · 8 Go · SSD 512 Go · 15,6" FHD',
    desc: "L'IdeaPad Slim 3 combine un processeur Intel Core i5 de 12e génération et un SSD rapide pour une expérience fluide en multitâche. Son écran Full HD anti-reflets et sa webcam avec volet de confidentialité en font un choix parfait pour le télétravail et les études.",
    specs: [
      ['Processeur', 'Intel Core i5-1235U — 10 cœurs, jusqu\'à 4,5 GHz'],
      ['Mémoire', '8 Go DDR4 3200 MHz'],
      ['Stockage', 'SSD NVMe 512 Go'],
      ['Écran', '15,6" Full HD (1920 × 1080) antireflet'],
      ['Graphismes', 'Intel Iris Xe'],
      ['Webcam', 'HD 720p avec volet de confidentialité'],
      ['Autonomie', "Jusqu'à 9 heures — charge rapide"],
      ['Poids', '1,63 kg']
    ],
    features: ['Volet de confidentialité sur la webcam', 'Charge rapide : 80 % en une heure', 'Clavier complet avec pavé numérique', 'Wi-Fi 6 pour une connexion stable']
  },
  {
    id: 'dell-latitude-5440', name: 'Dell Latitude 5440', brand: 'Dell', category: 'portables',
    price: 159000, oldPrice: null, badge: null, rating: 4.7, reviews: 61, stock: 'in',
    image: 'assets/images/products/dell-latitude-5440.jpg',
    short: 'Core i5-1335U · 16 Go · SSD 512 Go · 14" FHD+',
    desc: "Référence des professionnels, le Dell Latitude 5440 offre un châssis robuste certifié MIL-STD, un clavier rétroéclairé exceptionnel et une connectique complète avec Thunderbolt. Conçu pour durer : batterie longue durée, composants accessibles et garantie constructeur.",
    specs: [
      ['Processeur', 'Intel Core i5-1335U — 10 cœurs, jusqu\'à 4,6 GHz'],
      ['Mémoire', '16 Go DDR4 3200 MHz'],
      ['Stockage', 'SSD NVMe 512 Go'],
      ['Écran', '14" WUXGA (1920 × 1200) antireflet'],
      ['Graphismes', 'Intel Iris Xe'],
      ['Connectique', 'Thunderbolt 4, USB-C, 2× USB-A, HDMI 2.0, RJ-45'],
      ['Autonomie', 'Batterie 57 Wh — jusqu\'à 11 heures'],
      ['Poids', '1,47 kg']
    ],
    features: ['Châssis certifié MIL-STD-810H', 'Clavier rétroéclairé anti-éclaboussures', 'Lecteur d\'empreintes + TPM 2.0', 'Thunderbolt 4 avec charge USB-C']
  },
  {
    id: 'asus-tuf-f15', name: 'ASUS TUF Gaming F15 FX507ZC4', brand: 'ASUS', category: 'portables',
    price: 189900, oldPrice: 209900, badge: 'promo', rating: 4.6, reviews: 203, stock: 'in',
    image: 'assets/images/products/asus-tuf-f15.jpg',
    short: 'Core i5-12500H · RTX 3050 · 16 Go · 15,6" FHD 144 Hz',
    desc: "Pensé pour le gaming et la création, le TUF Gaming F15 embarque un processeur Intel Core i5 de 12e génération et une carte graphique GeForce RTX 3050. Écran 144 Hz, châssis renforcé et refroidissement à double ventilateur : la performance sans compromis sur la fiabilité.",
    specs: [
      ['Processeur', 'Intel Core i5-12500H — 12 cœurs, jusqu\'à 4,5 GHz'],
      ['Graphismes', 'NVIDIA GeForce RTX 3050 — 4 Go GDDR6'],
      ['Mémoire', '16 Go DDR4 3200 MHz'],
      ['Stockage', 'SSD NVMe 512 Go'],
      ['Écran', '15,6" Full HD 144 Hz — 3 ms'],
      ['Clavier', 'Rétroéclairé blanc — 1,8 mm de course'],
      ['Refroidissement', 'Double ventilateur + 4 sorties d\'air'],
      ['Poids', '2,2 kg']
    ],
    features: ['144 Hz pour un gaming ultra-fluide', 'Châssis militaire Grade MIL-STD-810H', 'Autonomie jusqu\'à 8 h en usage mixte', 'Mise à niveau facile : RAM + SSD accessibles']
  },
  {
    id: 'acer-nitro-v15', name: 'Acer Nitro V 15 ANV15-51', brand: 'Acer', category: 'portables',
    price: 219000, oldPrice: null, badge: 'new', rating: 4.5, reviews: 87, stock: 'low',
    image: 'assets/images/products/acer-nitro-v15.jpg',
    short: 'Core i5-13420H · RTX 4050 · 16 Go · 15,6" FHD 144 Hz',
    desc: "Le Nitro V 15 signé Acer mise sur la dernière génération : Core i5-13420H et GeForce RTX 4050 avec DLSS 3 pour des performances de pointe dans les jeux récents. Châssis fin, clavier rétroéclairé 4 zones et refroidissement dual-fan pour garder la maîtrise.",
    specs: [
      ['Processeur', 'Intel Core i5-13420H — 8 cœurs, jusqu\'à 4,6 GHz'],
      ['Graphismes', 'NVIDIA GeForce RTX 4050 — 6 Go GDDR6'],
      ['Mémoire', '16 Go DDR5 4800 MHz'],
      ['Stockage', 'SSD NVMe 512 Go'],
      ['Écran', '15,6" Full HD 144 Hz — 3 ms'],
      ['Clavier', 'Rétroéclairé 4 zones RGB'],
      ['Refroidissement', 'Dual fan + quad exhaust'],
      ['Poids', '2,1 kg']
    ],
    features: ['GeForce RTX 4050 avec DLSS 3 et ray tracing', 'DDR5 4800 MHz pour plus de réactivité', 'Wi-Fi 6 + ports complets dont Thunderbolt 4', 'Écran 144 Hz idéalement taillé pour l\'esport']
  },

  /* --- PC de bureau --- */
  {
    id: 'hp-prodesk-400-g9', name: 'HP ProDesk 400 G9', brand: 'HP', category: 'bureau',
    price: 94500, oldPrice: null, badge: null, rating: 4.4, reviews: 52, stock: 'in',
    image: 'assets/images/products/hp-prodesk-400.jpg',
    short: 'Core i3-12100 · 8 Go · SSD 256 Go · Tour SFF',
    desc: "Station de travail compacte et silencieuse, la HP ProDesk 400 G9 répond aux besoins des entreprises et des administrations : démarrage rapide, maintenance aisée et consommation maîtrisée. Livrée sans système d'exploitation, prête à recevoir Windows 11 Pro ou Linux.",
    specs: [
      ['Processeur', 'Intel Core i3-12100 — 4 cœurs, jusqu\'à 4,3 GHz'],
      ['Mémoire', '8 Go DDR4 3200 MHz'],
      ['Stockage', 'SSD NVMe 256 Go'],
      ['Graphismes', 'Intel UHD 730'],
      ['Format', 'Small Form Factor (SFF)'],
      ['Connectique', 'USB-C, 4× USB-A, HDMI, DisplayPort, RJ-45'],
      ['Système', 'FreeDOS — Windows en option'],
      ['Garantie', '12 mois']
    ],
    features: ['Format compact SFF — s\'installe partout', 'Silencieux : 22 dB au repos', 'Châssis ouvrable sans outil', 'Idéal PME, écoles & administrations']
  },
  {
    id: 'pc-titan', name: 'PC Gamer Mat-Riels Titan', brand: 'Mat-Riels', category: 'bureau',
    price: 269000, oldPrice: null, badge: 'best', rating: 4.8, reviews: 41, stock: 'order',
    image: 'assets/images/products/pc-titan.jpg',
    short: 'Ryzen 5 5600 · RTX 4060 8 Go · 16 Go · SSD 1 To',
    desc: "Notre configuration signature, assemblée et testée en atelier à Alger. Ryzen 5 5600, GeForce RTX 4060, 16 Go de mémoire et 1 To de SSD NVMe dans un boîtier à flux d'air optimisé : de quoi faire tourner les derniers jeux en 1080p/1440p et vos logiciels de création.",
    specs: [
      ['Processeur', 'AMD Ryzen 5 5600 — 6 cœurs / 12 threads'],
      ['Graphismes', 'NVIDIA GeForce RTX 4060 — 8 Go GDDR6'],
      ['Mémoire', '16 Go DDR4 3200 MHz (2× 8 Go)'],
      ['Stockage', 'SSD NVMe 1 To — 3 500 Mo/s'],
      ['Carte mère', 'B550 — 4 slots DIMM, PCIe 4.0'],
      ['Refroidissement', 'Ventirad 120 mm + 3 ventilateurs boîtier'],
      ['Alimentation', '650 W certifiée 80+ Bronze'],
      ['Boîtier', 'Tour ATX panneau treillis + éclairage ARGB']
    ],
    features: ['Assemblé, testé 24 h et optimisé dans notre atelier', 'Joue en 1440p à plus de 100 FPS sur les titres récents', 'Évolutif : 3 slots RAM et 2 emplacements M.2 libres', 'Windows 11 installé et activé en option']
  },

  /* --- Imprimantes --- */
  {
    id: 'hp-laserjet-m404dn', name: 'HP LaserJet Pro M404dn', brand: 'HP', category: 'imprimantes',
    price: 89900, oldPrice: 99900, badge: 'promo', rating: 4.7, reviews: 156, stock: 'in',
    image: 'assets/images/products/hp-laserjet-m404dn.jpg',
    short: "Laser monochrome · 38 ppm · recto verso · réseau",
    desc: "L'imprimante laser monochrome de référence pour les bureaux exigents. Jusqu'à 38 pages par minute, impression recto verso automatique et connexion réseau Gigabit Ethernet : des documents nets, une file d'attente qui avance et un coût à la page maîtrisé.",
    specs: [
      ['Technologie', 'Laser monochrome'],
      ['Vitesse', "Jusqu'à 38 pages/minute (A4)"],
      ['Recto verso', 'Automatique'],
      ['Résolution', '1200 × 1200 dpi'],
      ['Connectivité', 'USB 2.0 + Ethernet Gigabit'],
      ['Capacité papier', 'Bac 250 feuilles + bac polyvalent 100 feuilles'],
      ['Toner', 'HP 59A (CF259A) — ~3 000 pages'],
      ['Bac de sortie', '150 feuilles']
    ],
    features: ['Première page imprimée en 6,3 secondes', 'Écran LCD 2 lignes pour un pilotage simple', 'Mode économie d\'énergie HP Auto-On/Auto-Off', 'Toner haute capacité compatible (~10 000 pages)']
  },
  {
    id: 'brother-hll2350dw', name: 'Brother HL-L2350DW', brand: 'Brother', category: 'imprimantes',
    price: 58000, oldPrice: null, badge: null, rating: 4.5, reviews: 112, stock: 'in',
    image: 'assets/images/products/brother-hll2350dw.jpg',
    short: 'Laser monochrome · 30 ppm · Wi-Fi · recto verso',
    desc: "Compacte et connectée, la Brother HL-L2350DW s'imprime depuis l'ordinateur, le smartphone ou la tablette grâce au Wi-Fi. 30 pages par minute, recto verso automatique et toners économiques : la solution laser idéale pour les petits bureaux et le télétravail.",
    specs: [
      ['Technologie', 'Laser monochrome'],
      ['Vitesse', "Jusqu'à 30 pages/minute (A4)"],
      ['Recto verso', 'Automatique'],
      ['Résolution', '2400 × 600 dpi'],
      ['Connectivité', 'USB 2.0 + Wi-Fi N'],
      ['Impression mobile', 'Brother iPrint & Scan, AirPrint, Mopria'],
      ['Capacité papier', 'Bac 250 feuilles'],
      ['Toner', 'TN-2420 (~3 000 pages) / TN-2480 (~8 000 pages)']
    ],
    features: ['Impression sans fil depuis mobile et PC', 'Toner haute capacité jusqu\'à 8 000 pages', 'Format compact — se glisse sur un bureau', 'Très silencieuse en veille']
  },
  {
    id: 'epson-l3250', name: 'Epson EcoTank L3250', brand: 'Epson', category: 'imprimantes',
    price: 46900, oldPrice: null, badge: 'best', rating: 4.6, reviews: 231, stock: 'in',
    image: 'assets/images/products/epson-l3250.jpg',
    short: "Multifonction 3-en-1 · Wi-Fi · cuves d'encre",
    desc: "La multifonction 3-en-1 la plus populaire en Algérie : impression, scan et copie avec des cuves d'encre rechargeables qui réduisent le coût par page jusqu'à 90 %. Wi-Fi intégré, impression depuis le smartphone et jusqu'à 4 500 pages en noir avec un jeu d'encres.",
    specs: [
      ['Fonctions', 'Impression · Scan · Copie'],
      ['Technologie', "Jet d'encre couleur Micro Piezo — cuves rechargeables"],
      ['Vitesse', "Jusqu'à 33 ppm (noir) / 15 ppm (couleur) — brouillon"],
      ['Résolution', '5 760 × 1 440 dpi'],
      ['Connectivité', 'USB 2.0 + Wi-Fi'],
      ['Impression mobile', 'Epson Smart Panel, AirPrint'],
      ['Autonomie encre', "Jusqu'à 4 500 pages noir / 7 500 pages couleur"],
      ['Capacité papier', 'Bac 100 feuilles']
    ],
    features: ["Coût à la page divisé par 10 grâce aux cuves", "Bouteilles d'encre 104 faciles à trouver en Algérie", 'Scan et copie sans ordinateur', 'Compacte et élégante pour la maison ou le bureau']
  },
  {
    id: 'canon-g3420', name: 'Canon PIXMA G3420', brand: 'Canon', category: 'imprimantes',
    price: 42500, oldPrice: null, badge: null, rating: 4.4, reviews: 98, stock: 'low',
    image: 'assets/images/products/canon-g3420.jpg',
    short: "Multifonction 3-en-1 · MegaTank · Wi-Fi",
    desc: "La Canon PIXMA G3420 mise sur la technologie MegaTank : des réservoirs d'encre transparents à fort rendement, une impression photo éclatante et le Wi-Fi pour imprimer depuis n'importe quel appareil. Un excellent choix familial et étudiant.",
    specs: [
      ['Fonctions', 'Impression · Scan · Copie'],
      ['Technologie', "Jet d'encre couleur — réservoirs MegaTank"],
      ['Vitesse', "Jusqu'à 11 ipm (noir) / 6 ipm (couleur)"],
      ['Résolution', '4 800 × 1 200 dpi'],
      ['Connectivité', 'USB 2.0 + Wi-Fi'],
      ['Impression mobile', 'Canon PRINT, AirPrint, Mopria'],
      ['Autonomie encre', "Jusqu'à 6 000 pages noir / 7 000 pages couleur"],
      ['Capacité papier', 'Bac 100 feuilles']
    ],
    features: ['Réservoirs visibles pour surveiller le niveau d\'encre', 'Impression de photos sans marges 10 × 15 cm', 'Écran LED simple et intuitif', 'Encre GI-41 à prix doux']
  },
  {
    id: 'epson-wfc5890', name: 'Epson WorkForce Pro WF-C5890', brand: 'Epson', category: 'imprimantes',
    price: 89900, oldPrice: null, badge: 'new', rating: 4.6, reviews: 37, stock: 'order',
    image: 'assets/images/products/epson-wfc5890.jpg',
    short: "Multifonction 4-en-1 pro · recto verso · ADF",
    desc: "Conçue pour les PME et les cabinets, la WorkForce Pro WF-C5890 imprime, scanne, copie et faxe avec un coût à la page record grâce à ses cuves haute capacité. Recto verso automatique, chargeur ADF 50 pages et connectivité réseau complète : la productivité sans frais cachés.",
    specs: [
      ['Fonctions', 'Impression · Scan · Copie · Fax'],
      ['Technologie', "Jet d'encre pro PrecisionCore — cuves"],
      ['Vitesse', "Jusqu'à 34 ppm (noir) / 34 ppm (couleur)"],
      ['Recto verso', 'Automatique (impression + scan)'],
      ['Connectivité', 'USB, Ethernet, Wi-Fi, Wi-Fi Direct'],
      ['Chargeur ADF', '50 feuilles'],
      ['Autonomie encre', "Jusqu'à 50 000 pages noir / 50 000 couleur (encre XL)"],
      ['Écran', 'Tactile couleur 4,3"']
    ],
    features: ['Coût à la page le plus bas de sa catégorie', 'Chargeur automatique de 50 documents', 'Fonctionnement réseau pour toute l\'équipe', 'Idéale cabinets médicaux, avocats & administrations']
  },

  /* --- Écrans --- */
  {
    id: 'lg-24mp400', name: 'LG 24MP400-B', brand: 'LG', category: 'ecrans',
    price: 21900, oldPrice: null, badge: 'best', rating: 4.5, reviews: 174, stock: 'in',
    image: 'assets/images/products/lg-24mp400.jpg',
    short: '24" Full HD · IPS · 75 Hz · 1 ms MBR',
    desc: "L'écran polyvalent par excellence : dalle IPS 24 pouces Full HD aux couleurs fidèles et aux angles de vision larges, fréquence 75 Hz avec 1 ms Motion Blur Reduction et compatibilité AMD FreeSync. Parfait pour le bureau, les études et le gaming décontracté.",
    specs: [
      ['Dalle', '24" IPS — 16:9'],
      ['Résolution', 'Full HD 1920 × 1080'],
      ['Fréquence', '75 Hz — 1 ms MBR'],
      ['Luminosité', '250 cd/m²'],
      ['Contraste', '1 000:1'],
      ['Synchro', 'AMD FreeSync'],
      ['Connectique', 'HDMI, D-Sub'],
      ['Pied', 'Inclinaison -5° / 15°']
    ],
    features: ['Couleurs fidèles grâce à la dalle IPS', '75 Hz + FreeSync pour un affichage sans déchirure', 'Mode Lecteur et Flicker Safe pour les yeux', 'Design Three-Side Virtually Borderless']
  },
  {
    id: 'dell-p2422h', name: 'Dell P2422H', brand: 'Dell', category: 'ecrans',
    price: 29900, oldPrice: null, badge: null, rating: 4.7, reviews: 89, stock: 'in',
    image: 'assets/images/products/dell-p2422h.jpg',
    short: '24" Full HD IPS · pied réglable en hauteur',
    desc: "L'écran professionnel Dell P2422H se distingue par son pied complet : hauteur, inclinaison, rotation et pivot pour un confort ergonomique total. Dalle IPS ComfortView Plus certifiée TÜV pour réduire la lumière bleue, idéale pour les longues journées de travail.",
    specs: [
      ['Dalle', '24" IPS — 16:9'],
      ['Résolution', 'Full HD 1920 × 1080'],
      ['Fréquence', '60 Hz — 5 ms (GtG)'],
      ['Luminosité', '250 cd/m²'],
      ['Couverture', '99 % sRGB'],
      ['Ergonomie', 'Hauteur 150 mm, pivot, inclinaison, rotation'],
      ['Connectique', 'DisplayPort 1.2, HDMI, VGA'],
      ['Confort', 'ComfortView Plus — TÜV Rheinland']
    ],
    features: ['Pied ergonomique 4-en-1 complet', '99 % sRGB pour un travail couleur précis', 'Flicker-free et faible lumière bleue', 'Hub USB 3.0 intégré']
  },
  {
    id: 'lg-ultragear-27', name: 'LG UltraGear 27GS75Q', brand: 'LG', category: 'ecrans',
    price: 74900, oldPrice: 84900, badge: 'promo', rating: 4.6, reviews: 64, stock: 'in',
    image: 'assets/images/products/lg-ultragear-27.jpg',
    short: '27" QHD · 180 Hz · 1 ms · HDR10',
    desc: "L'écran gaming UltraGear 27GS75Q réunit une dalle IPS 27 pouces QHD (2560 × 1440), 180 Hz et 1 ms GtG avec compatibilité NVIDIA G-Sync et AMD FreeSync Premium. HDR10, 98 % DCI-P3 et deux HDMI 2.0 : l'image compétitive sans sacrifier la beauté des jeux.",
    specs: [
      ['Dalle', '27" IPS — 16:9'],
      ['Résolution', 'QHD 2560 × 1440'],
      ['Fréquence', '180 Hz — 1 ms (GtG)'],
      ['Luminosité', '400 cd/m² — HDR10'],
      ['Couverture', '98 % DCI-P3'],
      ['Synchro', 'NVIDIA G-Sync Compatible · FreeSync Premium'],
      ['Connectique', '2× HDMI 2.0, DisplayPort 1.4'],
      ['Pied', 'Hauteur et inclinaison réglables']
    ],
    features: ['180 Hz pour un avantage compétitif', 'HDR10 et 98 % DCI-P3 pour des images riches', 'Compatible G-Sync et FreeSync Premium', 'Mode Crosshair et Black Stabilizer intégrés']
  },

  /* --- Périphériques --- */
  {
    id: 'logitech-mk270', name: 'Logitech MK270', brand: 'Logitech', category: 'peripheriques',
    price: 5400, oldPrice: null, badge: 'best', rating: 4.6, reviews: 412, stock: 'in',
    image: 'assets/images/products/logitech-mk270.jpg',
    short: 'Clavier + souris sans fil 2,4 GHz',
    desc: "Le combo sans fil le plus vendu au monde : clavier compact avec 8 raccourcis multimédia et souris optique 1000 dpi, reliés par un seul récepteur USB. Jusqu'à 36 mois d'autonomie et une portée fiable de 10 mètres.",
    specs: [
      ['Contenu', 'Clavier sans fil K270 + souris compacte 1000 dpi'],
      ['Connexion', 'Sans fil 2,4 GHz — récepteur USB unique'],
      ['Portée', '10 mètres'],
      ['Autonomie', 'Clavier 36 mois · souris 12 mois'],
      ['Souris', 'Optique 1000 dpi — 3 boutons'],
      ['Clavier', 'Azerty — 8 raccourcis multimédia'],
      ['Résistance', 'Clavier résistant aux éclaboussures'],
      ['Compatibilité', 'Windows, macOS, Linux, Android']
    ],
    features: ['Un seul récepteur pour les deux appareils', 'Jusqu\'à 3 ans d\'autonomie pour le clavier', 'Touches silencieuses et confortables', 'Format compact qui libère le bureau']
  },
  {
    id: 'logitech-g102', name: 'Logitech G102 Lightsync', brand: 'Logitech', category: 'peripheriques',
    price: 4900, oldPrice: null, badge: null, rating: 4.5, reviews: 356, stock: 'in',
    image: 'assets/images/products/logitech-g102.jpg',
    short: 'Souris gaming · 8 000 dpi · RGB Lightsync',
    desc: "La souris gaming au rapport qualité-prix imbattable : capteur 8 000 dpi, 6 boutons programmables, éclairage RGB Lightsync synchronisable et forme symétrique légère (85 g). Un classique adopté par les joueurs algériens.",
    specs: [
      ['Capteur', 'Optique gaming — 200 à 8 000 dpi'],
      ['Boutons', '6 programmables'],
      ['Polling', '1 000 Hz (1 ms)'],
      ['Éclairage', 'RGB Lightsync — 16,8 millions de couleurs'],
      ['Poids', '85 g'],
      ['Câble', 'USB filaire 2 m'],
      ['Forme', 'Symétrique — prise palm/claw'],
      ['Logiciel', 'Logitech G HUB']
    ],
    features: ['Capteur précis jusqu\'à 8 000 dpi', 'RGB synchronisable avec votre setup', 'Switchs Omron 10 millions de clics', 'Légère et rapide pour l\'esport']
  },
  {
    id: 'redragon-kumara', name: 'Redragon Kumara K552', brand: 'Redragon', category: 'peripheriques',
    price: 7900, oldPrice: null, badge: null, rating: 4.4, reviews: 287, stock: 'in',
    image: 'assets/images/products/redragon-kumara.jpg',
    short: 'Clavier mécanique · switchs rouges · rétroéclairé',
    desc: "Le clavier mécanique d'entrée de gamme référence : switchs rouges linéaires, châssis métal, touches flottantes et rétroéclairage rouge. Frappe précise et sensation mécanique authentique pour le gaming comme pour la saisie intensive.",
    specs: [
      ['Type', 'Clavier mécanique filaire USB'],
      ['Switchs', 'Rouges linéaires (Outemu)'],
      ['Rétroéclairage', 'Rouge — 8 modes'],
      ['Anti-ghosting', '19 touches simultanées'],
      ['Châssis', 'Plastique + plaque métallique'],
      ['Layout', 'Azerty 104 touches'],
      ['Câble', 'Tressé 1,8 m — USB doré'],
      ['Durabilité', '50 millions de frappes']
    ],
    features: ['Véritable sensation mécanique à petit prix', 'Châssis robuste à touches flottantes', '8 modes de rétroéclairage', 'Compatible Windows, macOS et Linux']
  },
  {
    id: 'logitech-c270', name: 'Logitech C270 HD', brand: 'Logitech', category: 'peripheriques',
    price: 6900, oldPrice: null, badge: null, rating: 4.3, reviews: 198, stock: 'low',
    image: 'assets/images/products/logitech-c270.jpg',
    short: 'Webcam HD 720p · micro anti-bruit',
    desc: "La webcam HD pour visioconférences, cours en ligne et streaming débutant : 720p à 30 ips, objectif grand angle et micro réduction de bruit. Clip universel qui se fixe sur écran ou portable, plug-and-play en USB.",
    specs: [
      ['Capteur', 'HD 720p — 30 ips'],
      ['Objectif', 'Grand angle 60°'],
      ['Micro', 'Intégré avec réduction de bruit'],
      ['Fixation', 'Clip universel + filet trépied'],
      ['Connexion', 'USB 2.0 — plug and play'],
      ['Compatibilité', 'Windows, macOS, Chrome OS'],
      ['Logiciel', 'Compatible Zoom, Teams, Meet, OBS'],
      ['Câble', '1,5 m']
    ],
    features: ['Installation instantanée sans pilote', 'Micro anti-bruit intégré', 'Correction automatique de la luminosité', 'Se fixe sur écran, portable ou trépied']
  },

  /* --- Composants --- */
  {
    id: 'samsung-980', name: 'Samsung 980 NVMe 1 To', brand: 'Samsung', category: 'composants',
    price: 12900, oldPrice: 14900, badge: 'promo', rating: 4.8, reviews: 265, stock: 'in',
    image: 'assets/images/products/samsung-980.jpg',
    short: 'SSD NVMe PCIe 3.0 · 3 500 Mo/s · 1 To',
    desc: "Le SSD NVMe qui redonne vie à un PC : 3 500 Mo/s en lecture, interface PCIe 3.0 x4 et endurance de 600 To écrits. Installation simple dans un slot M.2, gain immédiat de réactivité pour le système et les applications.",
    specs: [
      ['Capacité', '1 To'],
      ['Interface', 'PCIe Gen 3.0 × 4, NVMe 1.4'],
      ['Lecture séquentielle', '3 500 Mo/s'],
      ['Écriture séquentielle', '3 000 Mo/s'],
      ['Format', 'M.2 2280 — simple face'],
      ['Endurance', '600 To écrits (TBW)'],
      ['Garantie', '5 ans fabricant'],
      ['Logiciel', 'Samsung Magician']
    ],
    features: ['10× plus rapide qu\'un disque dur classique', 'Endurance 600 TBW pour des années d\'usage', 'Faible consommation — idéal portables', 'Logiciel Magician pour cloner et surveiller']
  },
  {
    id: 'kingston-fury', name: 'Kingston Fury Beast 16 Go DDR4', brand: 'Kingston', category: 'composants',
    price: 7900, oldPrice: null, badge: null, rating: 4.7, reviews: 143, stock: 'in',
    image: 'assets/images/products/kingston-fury.jpg',
    short: '16 Go DDR4 3200 MHz CL16 · profil XMP',
    desc: "Barrette mémoire 16 Go DDR4 à 3200 MHz avec dissipateur bas profil, compatible Intel XMP et AMD Ryzen. La mise à niveau la plus simple et la plus efficace pour multitâche, gaming et création de contenu.",
    specs: [
      ['Capacité', '16 Go (1× 16 Go)'],
      ['Type', 'DDR4 UDIMM'],
      ['Fréquence', '3200 MHz (PC4-25600)'],
      ['Latences', 'CL16-18-18 — 1,35 V'],
      ['Profils', 'Intel XMP 2.0 — prêt pour AMD'],
      ['Dissipateur', 'Bas profil — compatibilité grands ventirads'],
      ['Garantie', 'À vie constructeur'],
      ['Compatibilité', 'Intel 300+ series, AMD Ryzen']
    ],
    features: ['Profils XMP plug-and-play', 'Dissipateur bas profil discret', 'Garantie à vie Kingston', 'Fréquence 3200 MHz idéale pour Ryzen']
  },

  /* --- Réseau & énergie --- */
  {
    id: 'tplink-archer-c6', name: 'TP-Link Archer C6', brand: 'TP-Link', category: 'reseau',
    price: 7900, oldPrice: null, badge: 'best', rating: 4.5, reviews: 321, stock: 'in',
    image: 'assets/images/products/tplink-archer-c6.jpg',
    short: 'Routeur Wi-Fi 5 AC1200 · 4 antennes',
    desc: "Le routeur Wi-Fi le plus populaire des foyers algériens : double bande AC1200, 4 antennes externes haute performance et 4 ports Gigabit. Couverture stable pour toute la maison, installation en 5 minutes depuis l'application Tether.",
    specs: [
      ['Standard', 'Wi-Fi 5 (802.11ac) — AC1200'],
      ['Bande', 'Double bande 2,4 + 5 GHz simultanées'],
      ['Antennes', '4 antennes externes fixes'],
      ['Ports', '1 WAN + 4 LAN Gigabit'],
      ['Technologies', 'MU-MIMO, Beamforming'],
      ['Invités', 'Réseau invité séparé'],
      ['Administration', 'Application Tether iOS/Android'],
      ['Sécurité', 'WPA2, pare-feu SPI, contrôle parental']
    ],
    features: ['Couverture renforcée grâce au beamforming', '4 ports Gigabit pour vos appareils fixes', 'Installation guidée en 5 minutes', 'Contrôle parental et réseau invité']
  },
  {
    id: 'apc-ups', name: 'APC Back-UPS 650 VA', brand: 'APC', category: 'reseau',
    price: 24900, oldPrice: null, badge: null, rating: 4.6, reviews: 77, stock: 'in',
    image: 'assets/images/products/apc-ups.jpg',
    short: 'Onduleur 650 VA / 400 W · 4 prises',
    desc: "Indispensable face aux coupures et micro-coupures : l'onduleur APC Back-UPS 650 VA maintient votre PC, box internet ou imprimante sous tension le temps de sauvegarder et d'arrêter proprement. Protection surtension intégrée et batterie remplaçable.",
    specs: [
      ['Puissance', '650 VA / 400 W'],
      ['Prises', '4 prises secourues'],
      ['Autonomie', 'Jusqu\'à 45 min (box + routeur)'],
      ['Batterie', 'Plomb 12 V 7 Ah — remplaçable'],
      ['Protection', 'Surtension + régulation'],
      ['Ports', 'USB pour arrêt automatique du PC'],
      ['Format', 'Tour compact — pose au sol ou sur bureau'],
      ['Garantie', '2 ans']
    ],
    features: ['Protège PC, box et imprimantes des coupures', 'Arrêt automatique du PC via USB', 'Batterie remplaçable par l\'utilisateur', 'Alarme sonore en cas de coupure']
  },

  /* --- Stockage externe --- */
  {
    id: 'wd-my-passport', name: 'WD My Passport 2 To', brand: 'Western Digital', category: 'stockage',
    price: 12900, oldPrice: null, badge: null, rating: 4.5, reviews: 189, stock: 'in',
    image: 'assets/images/products/wd-elements.jpg',
    short: 'Disque externe 2 To · USB 3.0 · 2,5"',
    desc: "Le disque de sauvegarde de poche : 2 To dans un format 2,5 pouces alimenté par USB, avec logiciel de sauvegarde automatique et chiffrement matériel 256 bits. Glissez-le dans une sacoche et emportez toutes vos données.",
    specs: [
      ['Capacité', '2 To'],
      ['Interface', 'USB 3.2 Gen 1 (rétrocompatible USB 2.0)'],
      ['Format', '2,5" — alimentation par USB'],
      ['Vitesse', "Jusqu'à 130 Mo/s"],
      ['Logiciel', 'WD Backup + WD Discovery'],
      ['Sécurité', 'Chiffrement matériel AES 256 bits'],
      ['Compatibilité', 'Windows, macOS (reformatage)'],
      ['Garantie', '3 ans']
    ],
    features: ['Sauvegarde automatique planifiée', 'Chiffrement AES 256 bits intégré', 'Format de poche — 120 g', 'Compatible Windows et macOS']
  }
];

/* ---------- Helpers ---------- */
const fmtDA = n => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n) + '\u00A0DA';
const productById = id => PRODUCTS.find(p => p.id === id);
const catLabel = id => (CATEGORIES.find(c => c.id === id) || { label: 'Catalogue' }).label;
const catById = id => CATEGORIES.find(c => c.id === id);

/* ---------- Wilayas & livraison ---------- */
const WILAYAS = [
  [1,'Adrar'],[2,'Chlef'],[3,'Laghouat'],[4,'Oum El Bouaghi'],[5,'Batna'],[6,'Béjaïa'],[7,'Biskra'],
  [8,'Béchar'],[9,'Blida'],[10,'Bouira'],[11,'Tamanrasset'],[12,'Tébessa'],[13,'Tlemcen'],[14,'Tiaret'],
  [15,'Tizi Ouzou'],[16,'Alger'],[17,'Djelfa'],[18,'Jijel'],[19,'Sétif'],[20,'Saïda'],[21,'Skikda'],
  [22,'Sidi Bel Abbès'],[23,'Annaba'],[24,'Guelma'],[25,'Constantine'],[26,'Médéa'],[27,'Mostaganem'],
  [28,'M\'Sila'],[29,'Mascara'],[30,'Ouargla'],[31,'Oran'],[32,'El Bayadh'],[33,'Illizi'],
  [34,'Bordj Bou Arreridj'],[35,'Boumerdès'],[36,'El Tarf'],[37,'Tindouf'],[38,'Tissemsilt'],[39,'El Oued'],
  [40,'Khenchela'],[41,'Souk Ahras'],[42,'Tipaza'],[43,'Mila'],[44,'Aïn Defla'],[45,'Naâma'],[46,'Aïn Témouchent'],
  [47,'Ghardaïa'],[48,'Relizane'],[49,'Timimoun'],[50,'Bordj Badji Mokhtar'],[51,'Ouled Djellal'],[52,'Béni Abbès'],
  [53,'In Salah'],[54,'In Guezzam'],[55,'Touggourt'],[56,'Djanet'],[57,'El M\'Ghair'],[58,'El Meniaa']
];

const ZONE_A = new Set([16, 9, 35, 42]);                                  // Alger & environs
const ZONE_C = new Set([1, 8, 11, 30, 33, 37, 39, 47, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58]); // Sud

function zoneOf(code) {
  if (ZONE_A.has(code)) return { id: 'A', fee: 500,  delay: '24 – 48 h' };
  if (ZONE_C.has(code)) return { id: 'C', fee: 1200, delay: '72 – 96 h' };
  return { id: 'B', fee: 800, delay: '48 – 72 h' };
}

const FREE_SHIPPING_FROM = 20000;
const PROMOS = { BIENVENUE10: 0.10, ALGERIE5: 0.05 };

function shippingFor(subtotal, wilayaCode) {
  if (subtotal === 0) return 0;
  if (subtotal >= FREE_SHIPPING_FROM) return 0;
  return zoneOf(wilayaCode || 16).fee;
}
