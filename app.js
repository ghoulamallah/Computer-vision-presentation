/* ==========================================================================
   Presentation Controller — Deep Interactivity, Live Demos & Inspector Modal
   ========================================================================== */

const PIXEL_PATCH = {
  r: [
    [118, 37, 58, 135, 173, 151, 117, 87],
    [52, 67, 193, 239, 242, 236, 182, 79],
    [33, 148, 244, 244, 240, 238, 209, 98],
    [40, 182, 241, 243, 244, 238, 223, 108],
    [41, 150, 234, 239, 240, 242, 210, 71],
    [32, 69, 192, 234, 234, 207, 105, 24],
    [29, 24, 60, 102, 102, 60, 24, 22],
    [47, 48, 35, 37, 41, 35, 36, 37]
  ],
  g: [
    [14, 4, 7, 24, 35, 29, 65, 89],
    [5, 13, 59, 83, 89, 79, 59, 59],
    [5, 47, 114, 120, 130, 122, 72, 48],
    [8, 58, 117, 148, 168, 131, 81, 35],
    [20, 31, 91, 133, 149, 124, 76, 15],
    [26, 15, 54, 85, 87, 67, 26, 13],
    [31, 18, 21, 26, 22, 14, 15, 25],
    [47, 47, 34, 34, 37, 34, 37, 39]
  ],
  b: [
    [24, 7, 9, 28, 41, 34, 71, 97],
    [10, 15, 58, 80, 85, 78, 66, 66],
    [9, 47, 104, 106, 115, 110, 73, 54],
    [12, 61, 105, 130, 149, 116, 76, 40],
    [24, 37, 86, 119, 133, 109, 71, 19],
    [32, 22, 59, 83, 83, 65, 28, 17],
    [36, 24, 29, 33, 27, 18, 20, 31],
    [51, 51, 38, 36, 40, 37, 41, 42]
  ]
};

const DETAILS_DB = {
  "s2-sensor": {
    tag: "ÉTAPE 01 · ACQUISITION OPTIQUE",
    title: "Du photon à la matrice numérique",
    body: "Un capteur CMOS ou CCD échantillonne la lumière à travers un filtre de Bayer (matrice RGGB) et convertit l'intensité lumineuse en entiers 8 bits (0–255) par canal.",
    formula: "I : {1..H} × {1..W} × {R,G,B} → [0, 255]³",
    example: "Une caméra 1080p capture 2 073 600 pixels × 3 canaux ≈ 6,22 millions de valeurs par image, à 30 images par seconde."
  },
  "s2-features": {
    tag: "ÉTAPE 02 · EXTRACTION DE CARACTÉRISTIQUES",
    title: "Des bords simples aux motifs sémantiques",
    body: "Avant 2012, les chercheurs utilisaient des filtres conçus à la main (Sobel, SIFT, HOG). Aujourd'hui, les réseaux convolutifs (CNN) et Vision Transformers apprennent automatiquement une hiérarchie de motifs par rétropropagation.",
    formula: "(I * K)(x, y) = Σ_i Σ_j I(x+i, y+j) · K(i, j)",
    example: "Couche 1 : bords et contrastes → Couche 3 : roues, phares, membres → Couche finale : concept 'Cycliste'."
  },
  "s2-ai": {
    tag: "ÉTAPE 03 · INTERPRÉTATION IA",
    title: "Vision par ordinateur vs Intelligence artificielle",
    body: "L'IA englobe l'apprentissage automatique et le deep learning. La vision par ordinateur est le domaine applicatif qui utilise ces modèles pour classifier, localiser ou segmenter des scènes visuelles et guider une action.",
    formula: "Décision = f_θ(I)  appris par minimisation d'une perte L(ŷ, y)",
    example: "Un véhicule autonome détecte un piéton sur un passage clouté (score 0.98) et anticipe un ralentissement."
  },
  "s4-cls": {
    tag: "TÂCHE 01 · CLASSIFICATION",
    title: "Classification d'image globale",
    img: "../assets/street_scene.jpg",
    body: "Le réseau produit un vecteur unique de probabilités sur C classes pour l'image entière. Toute information de position spatiale est agrégée par pooling global.",
    formula: "ŷ = argmax_c P(y = c | I),   sortie ∈ ℝ^C",
    example: "Coût d'annotation : ~1 seconde par image (une étiquette). Limite : impossible de savoir combien de voitures sont présentes ni où elles se trouvent."
  },
  "s4-det": {
    tag: "TÂCHE 02 · DÉTECTION D'OBJETS",
    title: "Détection : « Quoi et Où ? »",
    img: "../assets/street_detection.png",
    body: "Prédit un ensemble variable de K objets. Chaque prédiction associe 4 coordonnées de boîte englobante, une classe et un score de confiance.",
    formula: "Sortie : {(x_k, y_k, w_k, h_k, c_k, p_k)}_{k=1..K}",
    example: "Coût d'annotation : ~30 à 60 s par scène. Limite : les boîtes rectangulaires incluent souvent 30 à 50 % d'arrière-plan."
  },
  "s4-seg": {
    tag: "TÂCHE 03 · SEGMENTATION",
    title: "Segmentation : Compréhension pixel par pixel",
    img: "../assets/street_panoptic.png",
    body: "Assigne une prédiction à chacun des H × W pixels de l'image, permettant d'isoler la silhouette exacte des objets et les régions continues (route, ciel).",
    formula: "Sortie : M ∈ {1..C}^{H × W}  (ou (c, id) en panoptique)",
    example: "Coût d'annotation : 15 à 30 min par scène complexe (d'où l'intérêt de modèles assistés comme SAM)."
  },
  "s5-box": {
    tag: "SORTIE 1 · LOCALISATION",
    title: "Boîte englobante (Bounding Box)",
    body: "Rectangle aligné aux axes encadrant l'objet. Deux conventions coexistent : (x_min, y_min, x_max, y_max) ou centre + dimensions (x_c, y_c, w, h) normalisés entre 0 et 1.",
    formula: "Perte de régression : Smooth-L1 ou CIoU / GIoU Loss",
    example: "Pour le piéton de gauche sur notre scène (1376×768) : x=208, y=340, w=104, h=232 px."
  },
  "s5-cls": {
    tag: "SORTIE 2 · SÉMANTIQUE",
    title: "Étiquette de classe (Class Label)",
    body: "Indique la catégorie de l'objet parmi les K classes connues du jeu d'entraînement (ex. 80 classes pour MS COCO, 20 classes pour PASCAL VOC).",
    formula: "p_c = exp(z_c) / Σ_j exp(z_j)  (Softmax multi-classes)",
    example: "Dans notre scène : Piéton, Cycliste, Voiture, Feu tricolore."
  },
  "s5-conf": {
    tag: "SORTIE 3 · CERTITUDE",
    title: "Score de confiance",
    body: "Produit entre la probabilité qu'une boîte contienne un objet ('objectness') et la probabilité de la classe dominante. Sert à filtrer les fausses alarmes et à trier les boîtes dans la NMS.",
    formula: "Score = P(Objet) × max_c P(Classe_c | Objet) ∈ [0, 1]",
    example: "Un seuil opérationnel à 0.50 élimine les propositions ambiguës avant affichage."
  },
  "s6-p1": { tag: "PIPELINE · ÉTAPE 1", title: "Pré-traitement de l'image", body: "Redimensionnement à la taille attendue par le réseau (ex. 608×608 pour YOLOv3 ou 800 px pour Faster R-CNN) et normalisation des canaux RVB.", formula: "I_norm = (I / 255 − μ) / σ" },
  "s6-p2": { tag: "PIPELINE · ÉTAPE 2", title: "Extraction de caractéristiques (Backbone)", body: "Un réseau CNN (ResNet, Darknet, VGG) réduit la résolution spatiale tout en augmentant le nombre de canaux sémantiques, produisant une ou plusieurs cartes de caractéristiques (FPN).", formula: "H × W × 3  →  (H/32) × (W/32) × C" },
  "s6-p3": { tag: "PIPELINE · ÉTAPE 3", title: "Localisation des boîtes", body: "Régression des décalages (Δx, Δy, Δw, Δh) par rapport à des boîtes de référence (anchors) ou directement depuis les points centres (anchor-free).", formula: "b_x = σ(t_x) + c_x,   b_w = p_w · exp(t_w)" },
  "s6-p4": { tag: "PIPELINE · ÉTAPE 4", title: "Classification des régions", body: "Prédiction simultanée de la distribution de probabilités sur les classes pour chaque boîte candidate.", formula: "Softmax / Sigmoid indépendant par classe" },
  "s6-p5": { tag: "PIPELINE · ÉTAPE 5", title: "Suppression Non-Maximale (NMS)", body: "Élimine les détections redondantes autour d'un même objet : on conserve la boîte de score maximal et on supprime celles de même classe dont IoU > τ_NMS (souvent 0,45–0,50).", formula: "Supprimer B_i si classe(B_i)=classe(B*) et IoU(B*, B_i) > τ" },
  "s7-yolo": {
    tag: "ONE-STAGE · REDMON ET AL. (CVPR 2016)",
    title: "YOLO : Détection unifiée en un seul passage",
    body: "YOLO divise l'image en une grille S×S (7×7 dans YOLOv1). Chaque cellule prédit directement B boîtes, un score de confiance et C classes. Pas de générateur de propositions séparé.",
    formula: "PASCAL VOC 2007 : YOLOv1 = 63,4 % mAP @ 45 FPS | Fast YOLO = 52,7 % mAP @ 155 FPS",
    example: "Sur MS COCO (Titan X, Redmon & Farhadi 2018) : YOLOv3-608 atteint 57,9 % AP₅₀ en 51 ms (~19,6 FPS) contre 198 ms pour RetinaNet-101-800."
  },
  "s7-frcnn": {
    tag: "TWO-STAGE · REN ET AL. (NIPS 2015)",
    title: "Faster R-CNN : Region Proposal Network",
    body: "Faster R-CNN partage les cartes convolutives entre un RPN (générant des propositions en ~10 ms sur GPU, remplaçant Selective Search ~2 s CPU) et une tête Fast R-CNN qui affine classe et boîte.",
    formula: "PASCAL VOC 2007 (VGG-16) : 73,2 % mAP @ ~5–7 FPS | MS COCO (FPN) : 59,1 % AP₅₀",
    example: "Privilégié lorsque la précision géométrique prime sur la latence extrême, et base directe de Mask R-CNN."
  },
  "s7-evo": {
    tag: "ÉVOLUTIONS CLÉS · SSD (2016) & DETR (2020)",
    title: "De la pyramide multi-échelle aux Transformers",
    body: "SSD (Liu et al., ECCV 2016) prédit sur plusieurs cartes de résolutions différentes pour mieux capter petits et grands objets en 1 étape. DETR (Carion et al., ECCV 2020) supprime ancres et NMS grâce à un Transformer et un appariement biparti hongrois.",
    formula: "DETR : Prédiction d'ensemble directe via N requêtes d'objets + coût hongrois"
  },
  "s10-sem": {
    tag: "SEGMENTATION SÉMANTIQUE",
    title: "Classification dense par catégorie",
    img: "../assets/street_semantic.png",
    body: "Chaque pixel est classé dans une catégorie (Voiture, Piéton, Route, Ciel). Deux objets de la même classe qui se touchent fusionnent en un seul masque continu.",
    formula: "Sortie : tenseur H × W d'indices de classes ∈ {1..C}",
    example: "Idéal pour mesurer la surface praticable de la route ou le couvert forestier par satellite."
  },
  "s10-inst": {
    tag: "SEGMENTATION PAR INSTANCE",
    title: "Individualisation de chaque objet",
    img: "../assets/street_instance.png",
    body: "Détecte chaque objet dénombrable et génère un masque binaire propre par instance. L'arrière-plan amorphe (route, ciel, façade) n'est pas segmenté.",
    formula: "Sortie : liste {(masque M_k ∈ {0,1}^{H×W}, classe c_k, score p_k)}",
    example: "Indispensable en robotique (saisir une pièce précise dans un bac) ou pour compter des cellules."
  },
  "s10-pan": {
    tag: "SEGMENTATION PANOPTIQUE · KIRILLOV ET AL. (CVPR 2019)",
    title: "Unification Things + Stuff",
    img: "../assets/street_panoptic.png",
    body: "Chaque pixel reçoit un couple (classe sémantique, ID d'instance). Les régions continues (Stuff : route, trottoir, ciel) reçoivent un ID unique ; chaque objet (Thing : voiture, piéton) garde son propre ID.",
    formula: "Métrique dédiée : Panoptic Quality  PQ = SQ × RQ",
    example: "Représentation complète utilisée dans les systèmes de perception automobile modernes."
  },
  "s11-otsu": {
    tag: "MÉTHODE 1 · OTSU (IEEE TSMC 1979)",
    title: "Seuillage automatique d'Otsu",
    img: "../assets/trad_1_otsu.png",
    body: "Méthode non paramétrique qui cherche exhaustivement le seuil t* minimisant la variance intra-classe (ou maximisant la variance inter-classes σ²_B) de l'histogramme de niveaux de gris.",
    formula: "t* = argmax_t [ w₀(t) · w₁(t) · (μ₀(t) − μ₁(t))² ]",
    example: "Sur nos cellules en microscopie : seuil calculé t* = 87. Rapide (O(256)), mais échoue si l'éclairage varie sur l'image."
  },
  "s11-canny": {
    tag: "MÉTHODE 2 · CANNY (IEEE TPAMI 1986)",
    title: "Détecteur de contours optimal de Canny",
    img: "../assets/trad_2_canny.png",
    body: "Enchaîne 4 étapes : (1) lissage gaussien pour réduire le bruit, (2) gradient de Sobel (magnitude & direction), (3) suppression des non-maxima pour affiner à 1 pixel, (4) seuillage par hystérésis (seuil haut/bas).",
    formula: "G = √(G_x² + G_y²),   θ = arctan2(G_y, G_x)",
    example: "Trace finement les membranes cellulaires, mais produit parfois des contours non fermés."
  },
  "s11-reg": {
    tag: "MÉTHODE 3 · CROISSANCE DE RÉGIONS",
    title: "Agrégation spatiale par homogénéité",
    img: "../assets/trad_3_region.png",
    body: "Part de pixels germes (seeds) et annexe les voisins 4-connexes ou 8-connexes tant qu'un prédicat d'homogénéité (écart d'intensité |I(p) − μ_région| < δ) est satisfait.",
    formula: "P(R_i) = Vrai  si  max|I(p) − μ(R_i)| ≤ δ",
    example: "Produit 11 régions connexes propres sur nos cellules, mais reste sensible au placement des germes et aux ponts de bruit."
  },
  "s11-ws": {
    tag: "MÉTHODE 4 · WATERSHED (VINCENT & SOILLE, IEEE TPAMI 1991)",
    title: "Ligne de partage des eaux (Immersion)",
    img: "../assets/trad_4_watershed.png",
    body: "Modélise la carte de gradient (ou l'opposé de la transformée en distance) comme un relief topographique inondé depuis des marqueurs : les lignes de crête où deux bassins se rencontrent forment les frontières.",
    formula: "Inondation par file de priorité croissante sur −dist(x, y)",
    example: "Sur nos cellules : identifie 6 bassins cellulaires et sépare proprement les cellules proches qui se touchent."
  },
  "s12-enc": { tag: "U-NET · ENCODEUR", title: "Chemin contractant (Contexte)", body: "Série de doubles convolutions 3×3 ReLU et de Max Pooling 2×2. À chaque palier, la résolution spatiale est divisée par 2 et le nombre de canaux est doublé (64 → 128 → 256 → 512).", formula: "Réduction spatiale ×2 · Profondeur sémantique ×2" },
  "s12-bot": { tag: "U-NET · GOULOT D'ÉTRANGLEMENT", title: "Représentation latente globale", body: "Couche la plus profonde où chaque neurone possède un large champ récepteur couvrant une grande partie de l'image, encodant « quoi » se trouve dans la scène.", formula: "1024 canaux haute abstraction sémantique" },
  "s12-skip": { tag: "U-NET · SKIP CONNECTIONS", title: "Ponts de haute résolution", body: "L'innovation clé de Ronneberger et al. (2015) : concatène directement les cartes haute résolution de l'encodeur avec celles du décodeur pour restaurer les bordures nettes perdues au pooling.", formula: "F_dec = Conv([Upsample(F_deep) ; F_enc_skip])" },
  "s12-dec": { tag: "U-NET · DÉCODEUR", title: "Chemin expansif symétrique", body: "Convolutions transposées (up-conv 2×2) remontant progressivement jusqu'à la résolution d'entrée pour sortir une carte de probabilité pixel par pixel.", formula: "Sortie : carte H × W × C classes" },
  "s12-roi": { tag: "MASK R-CNN · HE ET AL. (ICCV 2017)", title: "RoIAlign vs RoIPool", body: "RoIPool arrondissait les coordonnées flottantes sur une grille discrète, introduisant des décalages de pixels catastrophiques pour un masque. RoIAlign supprime tout arrondi et utilise l'interpolation bilinéaire.", formula: "MS COCO (ResNet-101-FPN) : 35,7 mask AP · 37,1 box AP" },
  "s12-fcn": { tag: "MASK R-CNN · BRANCHE MASQUE", title: "Branche FCN parallèle par RoI", body: "Prédit un masque binaire K×m×m (par ex. 28×28) indépendamment pour chaque classe, découplant ainsi la classification de la génération du masque (perte binaire sigmoïde).", formula: "L = L_cls + L_box + L_mask" },
  "s15-mri": {
    tag: "APPLICATION · IMAGERIE MÉDICALE",
    title: "Segmentation volumétrique de lésions cérébrales",
    img: "../assets/brain_mri_segmented.png",
    body: "En radiologie (IRM, scanner CT), U-Net et ses variantes 3D délimitent organes, vaisseaux et tumeurs au millimètre près afin de calculer le volume tumoral et planifier la radiothérapie.",
    formula: "Évaluation standard : Coefficient de Dice & Distance de Hausdorff"
  },
  "s16-p1": { tag: "PILIER 01", title: "Représentation numérique RVB", body: "Une image est un tenseur H×W×3. Les filtres convolutifs et l'auto-attention transforment ces intensités brutes en cartes de caractéristiques hiérarchiques." },
  "s16-p2": { tag: "PILIER 02", title: "Détection d'objets", body: "Faster R-CNN (2 étapes, RPN) vs YOLO/SSD (1 étape temps réel) vs DETR (Transformers end-to-end), avec filtrage des doublons par NMS." },
  "s16-p3": { tag: "PILIER 03", title: "Segmentation pixel par pixel", body: "Sémantique, Instance, Panoptique ; des méthodes classiques (Otsu, Canny, Watershed) à U-Net, Mask R-CNN et aux modèles de fondation SAM / SAM 2." },
  "s16-p4": { tag: "PILIER 04", title: "Évaluation & Impact réel", body: "IoU, Précision, Rappel, F1, mAP, Dice et FPS garantissent une validation scientifique rigoureuse en médecine, conduite autonome, robotique et industrie." }
};

const SPEAKER_NOTES = [
  { speaker: "Étudiant 1", duration: "0:35", title: "Slide 01 — Titre : Vision par ordinateur : Détection et Segmentation", script: "Bonjour à toutes et à tous, bonjour Monsieur le Professeur. Aujourd'hui, nous allons explorer comment les machines interprètent notre environnement visuel via la détection d'objets et la segmentation d'images." },
  { speaker: "Étudiant 1", duration: "0:55", title: "Slide 02 — Comment un ordinateur peut-il comprendre ce qu'il voit ?", script: "Une caméra ne fournit qu'un flux numérique brut. La vision par ordinateur extrait des motifs visuels (bords, textures, formes) pour transformer l'image en décision." },
  { speaker: "Étudiant 1", duration: "1:00", title: "Slide 03 — Comment un ordinateur voit-il une image ?", script: "Une image est un tenseur H×W×3 d'entiers RVB entre 0 et 255. Sur ce zoom réel du feu rouge (1376×768 = 3,17 M de valeurs), le centre vaut [244, 168, 149]." },
  { speaker: "Étudiant 1", duration: "1:05", title: "Slide 04 — Classification vs Détection vs Segmentation", script: "Sur la même scène : la classification donne une étiquette globale, la détection localise par boîtes, la segmentation classe chaque pixel individuellement." },
  { speaker: "Étudiant 1", duration: "0:55", title: "Slide 05 — Qu'est-ce que la détection d'objets ?", script: "Chaque prédiction comporte trois éléments : une boîte englobante (x,y,w,h), une classe et un score de confiance p ∈ [0,1]." },
  { speaker: "Étudiant 1", duration: "1:15", title: "Slide 06 — Pipeline de détection et NMS", script: "Entrée → Extraction CNN → Localisation → Classification → NMS. La NMS garde la boîte au score max (0.97) et supprime les doublons si IoU > 0.5." },
  { speaker: "Étudiant 1", duration: "1:25", title: "Slide 07 — YOLO vs Faster R-CNN", script: "Faster R-CNN (2 étapes, RPN) obtient 73,2 % mAP à ~7 FPS sur VOC 2007 ; YOLO (1 étape) atteint 45 FPS à 63,4 %. Sur MS COCO (Titan X), YOLOv3-608 atteint 57,9 % AP50 en 51 ms. SSD et DETR prolongent cette évolution." },
  { speaker: "Étudiant 1 → Passation", duration: "0:45", title: "Slide 08 — Applications & transition vers la segmentation", script: "Essentielle en conduite autonome et ADAS, la boîte rectangulaire reste une approximation. Les bounding boxes indiquent où est l'objet, pas sa forme exacte : je passe la parole pour la segmentation." },
  { speaker: "Étudiant 2", duration: "0:55", title: "Slide 09 — Introduction à la segmentation d'images", script: "La segmentation attribue une classe à chaque pixel pour épouser les contours réels, gérer les chevauchements et mesurer les surfaces." },
  { speaker: "Étudiant 2", duration: "1:15", title: "Slide 10 — Les trois types de segmentation", script: "Sémantique (catégories fusionnées), Instance (individus séparés sans le fond), Panoptique (Kirillov et al., 2019 : Things + Stuff)." },
  { speaker: "Étudiant 2", duration: "1:10", title: "Slide 11 — Techniques traditionnelles", script: "Sorties Python authentiques sur cellules : Otsu (1979), Canny (1986), Croissance de régions, Watershed (Vincent & Soille, 1991)." },
  { speaker: "Étudiant 2", duration: "1:25", title: "Slide 12 — Deep Learning pour la segmentation", script: "FCN (2015), U-Net (encodeur-décodeur + skip connections pour le médical), DeepLabv3+ (convolutions atroces) et Mask R-CNN (branche FCN + RoIAlign, 35,7 mask AP sur COCO)." },
  { speaker: "Étudiant 2", duration: "1:10", title: "Slide 13 — SAM et SAM 2", script: "SAM (2023, SA-1B >1 Md masques) segmente en zero-shot par prompt. SAM 2 (2024) ajoute la mémoire en flux vidéo (~6× plus rapide en image, 3× moins d'interactions)." },
  { speaker: "Étudiant 2", duration: "1:20", title: "Slide 14 — Métriques d'évaluation", script: "IoU = |A∩B|/|A∪B|. Détection : Précision, Rappel, F1, mAP, FPS. Segmentation : mIoU, Dice = 2|A∩B|/(|A|+|B|), Mask AP." },
  { speaker: "Étudiant 2", duration: "1:05", title: "Slide 15 — Applications et défis réels", script: "Imagerie médicale (IRM), véhicules autonomes, robotique, agriculture, industrie — face aux défis d'occlusions, faible lumière, petits objets, annotation et biais." },
  { speaker: "Étudiant 2", duration: "0:55", title: "Slide 16 — Conclusion et Questions", script: "Synthèse en 4 piliers : Pixels RVB, Détection, Segmentation, Évaluation & Impact. Merci pour votre attention — des questions ?" },
  { speaker: "Annexe", duration: "Réf.", title: "Slide 17 — Bibliographie scientifique", script: "Références primaires vérifiées." }
];

(() => {
  const stage = document.getElementById("deck-stage");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const progressBar = document.getElementById("progress-bar");
  const slideCounter = document.getElementById("hud-counter");
  const notesDrawer = document.getElementById("notes-drawer");
  const notesBody = document.getElementById("notes-body");
  const gridOverlay = document.getElementById("grid-overlay");
  const gridThumbs = document.getElementById("grid-thumbs");
  const timerEl = document.getElementById("hud-timer");
  const modal = document.getElementById("detail-modal");
  const modalBody = document.getElementById("modal-body");

  let current = 0;
  let timerSeconds = 0;
  let timerRunning = false;
  let timerInterval = null;
  let activeChannel = "rgb";

  function fitStage() {
    const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = `scale(${scale})`;
  }
  window.addEventListener("resize", fitStage);
  fitStage();

  /* ---- Interactive Detail Modal ---- */
  function openDetail(key) {
    const item = DETAILS_DB[key];
    if (!item || !modal || !modalBody) return;
    modalBody.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;margin-bottom:16px;">
        <div>
          <div style="font-family:var(--font-mono);font-size:12px;letter-spacing:0.14em;color:var(--accent-cyan);margin-bottom:6px;">${item.tag}</div>
          <h3 class="serif-title" style="font-size:32px;">${item.title}</h3>
        </div>
        <button class="modal-close" id="modal-close-btn">Fermer (Échap)</button>
      </div>
      ${item.img ? `<div class="media-frame" style="margin-bottom:18px;max-height:360px;"><img src="${item.img}" style="width:100%;max-height:360px;object-fit:contain;background:#0d141f;" /></div>` : ""}
      <p style="font-size:17px;line-height:1.58;color:var(--text-silver);margin-bottom:16px;">${item.body}</p>
      ${item.formula ? `<div class="formula-box" style="margin-bottom:14px;">${item.formula}</div>` : ""}
      ${item.example ? `<div style="padding:12px 16px;border-left:3px solid var(--accent-emerald);background:var(--bg-surface-alt);border-radius:6px;font-size:15px;color:var(--text-silver);"><strong style="color:var(--accent-emerald);">Exemple :</strong> ${item.example}</div>` : ""}
    `;
    modal.classList.add("open");
    document.getElementById("modal-close-btn")?.addEventListener("click", closeDetail);
  }

  function closeDetail() {
    modal?.classList.remove("open");
  }

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeDetail();
  });

  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-detail]");
    if (target) {
      e.stopPropagation();
      openDetail(target.getAttribute("data-detail"));
    }
  });

  /* ---- Slide 01 Hero Layer Toggles ---- */
  const heroCard = document.getElementById("s1-hero-card");
  document.querySelectorAll("[data-hero-mode]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll("[data-hero-mode]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.getAttribute("data-hero-mode");
      if (!heroCard) return;
      heroCard.classList.remove("hide-boxes", "hide-masks");
      if (mode === "det") heroCard.classList.add("hide-masks");
      if (mode === "seg") heroCard.classList.add("hide-boxes");
    });
  });

  /* ---- Slide 03 Interactive RGB Pixel Matrix & Channel Switcher ---- */
  let selectedCell = { r: 3, c: 4 };

  function renderPixelMatrix() {
    const container = document.getElementById("pixel-matrix-grid");
    const inspector = document.getElementById("pixel-inspector");
    if (!container) return;
    container.innerHTML = "";

    const updateInspector = (r, c) => {
      selectedCell = { r, c };
      const R = PIXEL_PATCH.r[r][c];
      const G = PIXEL_PATCH.g[r][c];
      const B = PIXEL_PATCH.b[r][c];
      if (inspector) {
        inspector.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;">
            <span style="width:26px;height:26px;border-radius:5px;background:rgb(${R},${G},${B});border:1px solid rgba(255,255,255,0.45);display:inline-block;"></span>
            <div>
              <div style="font-size:11px;color:var(--text-muted);font-family:var(--font-mono);">PIXEL (${r}, ${c})</div>
              <div style="font-size:16px;font-family:var(--font-mono);color:var(--text-ivory);">
                <span style="color:var(--accent-coral);">R:${R}</span> &nbsp;
                <span style="color:var(--accent-emerald);">G:${G}</span> &nbsp;
                <span style="color:var(--accent-cyan);">B:${B}</span>
              </div>
            </div>
          </div>`;
      }
    };

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const R = PIXEL_PATCH.r[r][c];
        const G = PIXEL_PATCH.g[r][c];
        const B = PIXEL_PATCH.b[r][c];
        let bg = `rgb(${R},${G},${B})`;
        let txt = `${R}<span style="opacity:0.78;font-size:9px">${G},${B}</span>`;
        let lum = 0.299 * R + 0.587 * G + 0.114 * B;
        if (activeChannel === "r") { bg = `rgb(${R},18,28)`; txt = `R<br>${R}`; lum = R * 0.6; }
        if (activeChannel === "g") { bg = `rgb(18,${G},28)`; txt = `G<br>${G}`; lum = G * 0.8; }
        if (activeChannel === "b") { bg = `rgb(18,28,${B})`; txt = `B<br>${B}`; lum = B * 0.5; }

        const cell = document.createElement("div");
        cell.className = "pixel-cell" + (selectedCell.r === r && selectedCell.c === c ? " selected" : "");
        cell.style.backgroundColor = bg;
        cell.style.color = lum > 135 ? "#0d141f" : "#f4f1ea";
        cell.innerHTML = txt;
        cell.addEventListener("click", () => {
          container.querySelectorAll(".pixel-cell").forEach(x => x.classList.remove("selected"));
          cell.classList.add("selected");
          updateInspector(r, c);
        });
        container.appendChild(cell);
      }
    }
    updateInspector(selectedCell.r, selectedCell.c);
  }

  document.querySelectorAll("[data-channel]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-channel]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeChannel = btn.getAttribute("data-channel");
      renderPixelMatrix();
    });
  });

  /* ---- Slide 06 Interactive NMS Toggle ---- */
  const nmsBefore = document.getElementById("nms-before-group");
  const nmsStatus = document.getElementById("nms-status-label");
  document.querySelectorAll("[data-nms-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-nms-mode]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.getAttribute("data-nms-mode");
      if (!nmsBefore || !nmsStatus) return;
      if (mode === "after") {
        nmsBefore.style.opacity = "0.08";
        nmsStatus.textContent = "Doublons supprimés (IoU > 0.5) → 1 boîte retenue";
      } else {
        nmsBefore.style.opacity = "1";
        nmsStatus.textContent = "3 propositions chevauchantes sur la même voiture";
      }
    });
  });

  /* ---- Slide 13 Interactive SAM Prompt Switcher ---- */
  const samCaption = document.getElementById("sam-live-caption");
  const samCyc = document.getElementById("sam-cyc-layer");
  const samCar = document.getElementById("sam-car-layer");
  document.querySelectorAll("[data-sam-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-sam-mode]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const m = btn.getAttribute("data-sam-mode");
      if (!samCaption || !samCyc || !samCar) return;
      if (m === "point") {
        samCyc.style.opacity = "1"; samCar.style.opacity = "0.18";
        samCaption.textContent = "Prompt Point positif (x=698, y=406) → masque instantané du cycliste";
      } else if (m === "box") {
        samCyc.style.opacity = "0.18"; samCar.style.opacity = "1";
        samCaption.textContent = "Prompt Boîte [792, 364, 986, 488] → masque exact de la voiture";
      } else {
        samCyc.style.opacity = "1"; samCar.style.opacity = "1";
        samCaption.textContent = "SAM 2 (Streaming Memory) : suivi temporel simultané multi-objets en vidéo";
      }
    });
  });

  /* ---- Slide 14 Live Interactive IoU & Dice Simulator ---- */
  const iouSlider = document.getElementById("iou-slider");
  const iouPredRect = document.getElementById("iou-pred-rect");
  const iouInterRect = document.getElementById("iou-inter-rect");
  const iouLiveVal = document.getElementById("iou-live-val");
  const diceLiveVal = document.getElementById("dice-live-val");
  const iouVerdict = document.getElementById("iou-verdict");

  function updateIoUSim(dx) {
    // GT box: x=30, y=30, w=110, h=110
    const gtX = 30, gtY = 30, W = 110, H = 110;
    const prX = gtX + dx, prY = gtY + Math.round(dx * 0.35);
    if (iouPredRect) {
      iouPredRect.setAttribute("x", prX);
      iouPredRect.setAttribute("y", prY);
    }
    const ix1 = Math.max(gtX, prX), iy1 = Math.max(gtY, prY);
    const ix2 = Math.min(gtX + W, prX + W), iy2 = Math.min(gtY + H, prY + H);
    const iw = Math.max(0, ix2 - ix1), ih = Math.max(0, iy2 - iy1);
    if (iouInterRect) {
      iouInterRect.setAttribute("x", ix1);
      iouInterRect.setAttribute("y", iy1);
      iouInterRect.setAttribute("width", iw);
      iouInterRect.setAttribute("height", ih);
    }
    const inter = iw * ih;
    const union = 2 * W * H - inter;
    const iou = union > 0 ? inter / union : 0;
    const dice = (2 * W * H) > 0 ? (2 * inter) / (2 * W * H) : 0;
    if (iouLiveVal) iouLiveVal.textContent = iou.toFixed(2);
    if (diceLiveVal) diceLiveVal.textContent = dice.toFixed(2);
    if (iouVerdict) {
      if (iou >= 0.5) {
        iouVerdict.textContent = "TP (Vrai Positif ≥ 0.50)";
        iouVerdict.style.color = "var(--accent-emerald)";
      } else {
        iouVerdict.textContent = "FP (Faux Positif < 0.50)";
        iouVerdict.style.color = "var(--accent-coral)";
      }
    }
  }

  iouSlider?.addEventListener("input", (e) => updateIoUSim(Number(e.target.value)));
  document.querySelectorAll("[data-iou-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      const dx = Number(btn.getAttribute("data-iou-preset"));
      if (iouSlider) iouSlider.value = dx;
      updateIoUSim(dx);
    });
  });

  /* ---- Slide Navigation ---- */
  function updateNotes() {
    const n = SPEAKER_NOTES[current] || SPEAKER_NOTES[0];
    notesBody.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <strong style="color:var(--text-ivory);font-size:15px;">${n.title}</strong>
        <span style="font-family:var(--font-mono);font-size:12.5px;color:var(--accent-cyan);">${n.speaker} · ~${n.duration}</span>
      </div>
      <p style="color:var(--text-silver);font-size:14.5px;line-height:1.5;">${n.script}</p>`;
  }

  function goTo(idx) {
    const next = Math.max(0, Math.min(slides.length - 1, idx));
    if (next === current && slides[current].classList.contains("active")) return;
    closeDetail();
    slides.forEach((s, i) => {
      s.classList.remove("active", "prev-exit");
      if (i === current && i !== next) s.classList.add("prev-exit");
    });
    current = next;
    slides[current].classList.add("active");
    progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
    slideCounter.textContent = `${String(current + 1).padStart(2, "0")} / ${slides.length}`;
    updateNotes();
    refreshGridSelection();
  }

  function replaySlide() {
    const active = slides[current];
    active.classList.remove("active");
    void active.offsetWidth;
    active.classList.add("active");
  }

  function buildGrid() {
    if (!gridThumbs) return;
    gridThumbs.innerHTML = "";
    slides.forEach((s, i) => {
      const title = s.getAttribute("data-title") || `Diapositive ${i + 1}`;
      const spk = s.getAttribute("data-speaker") || "";
      const card = document.createElement("div");
      card.className = "thumb-card";
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:12px;color:var(--accent-cyan);margin-bottom:6px;">
          <span>#${String(i + 1).padStart(2, "0")}</span><span>${spk}</span>
        </div>
        <div style="font-family:var(--font-serif);font-size:19px;color:var(--text-ivory);line-height:1.25;">${title}</div>`;
      card.addEventListener("click", () => {
        goTo(i);
        gridOverlay.classList.remove("open");
      });
      gridThumbs.appendChild(card);
    });
  }

  function refreshGridSelection() {
    if (!gridThumbs) return;
    Array.from(gridThumbs.children).forEach((el, i) => el.classList.toggle("active", i === current));
  }

  function toggleTimer() {
    timerRunning = !timerRunning;
    if (timerRunning) {
      timerInterval = setInterval(() => {
        timerSeconds++;
        const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
        const s = String(timerSeconds % 60).padStart(2, "0");
        timerEl.textContent = `${m}:${s}`;
      }, 1000);
    } else {
      clearInterval(timerInterval);
    }
  }

  document.getElementById("btn-prev")?.addEventListener("click", () => goTo(current - 1));
  document.getElementById("btn-next")?.addEventListener("click", () => goTo(current + 1));
  document.getElementById("btn-replay")?.addEventListener("click", replaySlide);
  document.getElementById("btn-notes")?.addEventListener("click", () => notesDrawer.classList.toggle("open"));
  document.getElementById("btn-grid")?.addEventListener("click", () => gridOverlay.classList.toggle("open"));
  document.getElementById("btn-timer")?.addEventListener("click", toggleTimer);
  document.getElementById("btn-theme")?.addEventListener("click", (e) => {
    document.body.classList.toggle("theme-light");
    e.currentTarget.textContent = document.body.classList.contains("theme-light") ? "Ardoise" : "Papier";
  });
  document.getElementById("btn-fs")?.addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });
  document.getElementById("btn-close-grid")?.addEventListener("click", () => gridOverlay.classList.remove("open"));

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      if (modal?.classList.contains("open")) return;
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      if (modal?.classList.contains("open")) return;
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key.toLowerCase() === "n") {
      notesDrawer.classList.toggle("open");
    } else if (e.key.toLowerCase() === "g") {
      gridOverlay.classList.toggle("open");
    } else if (e.key.toLowerCase() === "r") {
      replaySlide();
    } else if (e.key.toLowerCase() === "f") {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    } else if (e.key === "Escape") {
      closeDetail();
      gridOverlay.classList.remove("open");
      notesDrawer.classList.remove("open");
    }
  });

  renderPixelMatrix();
  updateIoUSim(34);
  buildGrid();
  goTo(0);
})();
