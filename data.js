/* =====================================================================
   CONTENU DU PORTFOLIO
   Tout le texte du site est ici : modifiez ce fichier pour mettre à jour
   vos liens, projets, expériences… sans toucher au reste du code.
   ===================================================================== */

/* ---------- 1. LIENS ----------
   Pour ajouter un lien (LinkedIn, Kaggle, Medium…), ajoutez une ligne :
     { label: "LinkedIn", url: "https://www.linkedin.com/in/votre-profil", icon: "linkedin" },
   Icônes disponibles : github, linkedin, mail, kaggle, link, cv            */
const LINKS = [
  { label: "GitHub", url: "https://github.com/Yanis-Fadel", icon: "github" },
  { label: "Email", url: "mailto:yanisfadel004@gmail.com", icon: "mail" },
  { label: "CV", url: "assets/CV_Yanis_Fadel_SOMDA.pdf", icon: "cv" },
];

const EMAIL = "yanisfadel004@gmail.com";

/* ---------- 2. TEXTES DE L'INTERFACE (FR / EN) ---------- */
const I18N = {
  fr: {
    skip: "Aller au contenu",
    "nav.about": "À propos", "nav.skills": "Compétences", "nav.experience": "Expérience",
    "nav.projects": "Projets", "nav.education": "Formation", "nav.contact": "Contact",
    "hero.status": "Recherche un stage PFE de 4 à 6 mois",
    "hero.hello": "Bonjour, je suis",
    "hero.role": "Élève ingénieur Data & IA — ENSIASD",
    "hero.focus": "Je travaille sur",
    "hero.lead": "Je conçois des solutions data et IA de bout en bout : de la donnée brute au modèle évalué rigoureusement, jusqu'à l'application déployée.",
    "hero.cta1": "Voir mes projets", "hero.cta2": "Télécharger mon CV",
    rotator: ["l'IA générative (LLM, RAG)", "le machine learning", "le NLP", "la computer vision", "l'IA embarquée", "le data engineering"],
    "stats.projects": "projets réalisés", "stats.internships": "stages en IA",
    "stats.langs": "langues parlées", "stats.f1": "F1 en NER (CamemBERT)",
    "about.title": "À propos",
    "about.p1": "Élève ingénieur en 3e année de Sciences des Données, Big Data et Intelligence Artificielle à l'ENSIASD (Taroudant, Maroc), diplôme prévu en 2027.",
    "about.p2": "Je pratique l'IA générative (LLM, RAG, agents), le machine learning, le deep learning et la computer vision. J'ai notamment développé un assistant téléphonique IA multilingue en temps réel, déployé un modèle prédictif en production via API REST et Docker, et construit un système de vision qui détecte l'occupation d'un parking.",
    "about.p3": "Ce qui m'importe : des modèles évalués honnêtement, du code testé, et des résultats compréhensibles par les personnes qui vont s'en servir.",
    "about.f1k": "Basé à", "about.f1v": "Taroudant, Maroc",
    "about.f2k": "Recherche", "about.f2v": "Stage PFE · 4–6 mois",
    "about.f3k": "Domaines", "about.f3v": "Data science · NLP · Vision · IA embarquée",
    "about.f4k": "Langues", "about.f4v": "Français · Anglais (B2) · Dioula · Espagnol (notions)",
    "skills.title": "Compétences",
    "skills.lead": "Les outils que j'utilise réellement dans mes projets et stages.",
    "exp.title": "Expérience",
    "projects.title": "Projets",
    "projects.lead": "Cliquez sur un projet pour voir le détail : problème, approche, résultats.",
    "projects.all": "Tous", "projects.more": "Voir le détail", "projects.code": "Code source",
    "projects.private": "Projet d'équipe — code non publié",
    "modal.problem": "Le problème", "modal.approach": "Approche", "modal.results": "Résultats", "modal.stack": "Technologies",
    "edu.title": "Formation",
    "nav.certs": "Certifications", "certs.title": "Certifications",
    "certs.lead": "Certifications et attestations obtenues.",
    "certs.verify": "Vérifier", "certs.view": "Voir l'attestation",
    "contact.title": "Travaillons ensemble",
    "contact.lead": "Je recherche un stage PFE de 4 à 6 mois en data science, data engineering, NLP, computer vision ou IA embarquée. N'hésitez pas à me contacter.",
    "contact.copy": "Copier l'adresse", "contact.copied": "Adresse copiée ✓",
    "footer.top": "Retour en haut ↑",
  },
  en: {
    skip: "Skip to content",
    "nav.about": "About", "nav.skills": "Skills", "nav.experience": "Experience",
    "nav.projects": "Projects", "nav.education": "Education", "nav.contact": "Contact",
    "hero.status": "Looking for a 4–6 month final-year internship",
    "hero.hello": "Hi, I'm",
    "hero.role": "Data & AI Engineering Student — ENSIASD",
    "hero.focus": "I work on",
    "hero.lead": "I build end-to-end data and AI solutions: from raw data to rigorously evaluated models, all the way to deployed applications.",
    "hero.cta1": "See my projects", "hero.cta2": "Download my resume",
    rotator: ["generative AI (LLMs, RAG)", "machine learning", "NLP", "computer vision", "embedded AI", "data engineering"],
    "stats.projects": "projects built", "stats.internships": "AI internships",
    "stats.langs": "languages spoken", "stats.f1": "NER F1 score (CamemBERT)",
    "about.title": "About",
    "about.p1": "Third-year engineering student in Data Science, Big Data and Artificial Intelligence at ENSIASD (Taroudant, Morocco), graduating in 2027.",
    "about.p2": "I work with generative AI (LLMs, RAG, agents), machine learning, deep learning and computer vision. Highlights include a real-time multilingual AI phone assistant, a predictive model deployed to production with a REST API and Docker, and a vision system that tracks parking-lot occupancy.",
    "about.p3": "What I care about: honestly evaluated models, tested code, and results that the people using them can understand.",
    "about.f1k": "Based in", "about.f1v": "Taroudant, Morocco",
    "about.f2k": "Looking for", "about.f2v": "Final-year internship · 4–6 months",
    "about.f3k": "Fields", "about.f3v": "Data science · NLP · Vision · Embedded AI",
    "about.f4k": "Languages", "about.f4v": "French · English (B2) · Dioula · Spanish (basic)",
    "skills.title": "Skills",
    "skills.lead": "The tools I actually use in my projects and internships.",
    "exp.title": "Experience",
    "projects.title": "Projects",
    "projects.lead": "Click a project to see the details: problem, approach, results.",
    "projects.all": "All", "projects.more": "View details", "projects.code": "Source code",
    "projects.private": "Team project — code not published",
    "modal.problem": "The problem", "modal.approach": "Approach", "modal.results": "Results", "modal.stack": "Tech stack",
    "edu.title": "Education",
    "nav.certs": "Certifications", "certs.title": "Certifications",
    "certs.lead": "Certifications and certificates earned.",
    "certs.verify": "Verify", "certs.view": "View certificate",
    "contact.title": "Let's work together",
    "contact.lead": "I'm looking for a 4–6 month final-year internship in data science, data engineering, NLP, computer vision or embedded AI. Feel free to reach out.",
    "contact.copy": "Copy address", "contact.copied": "Address copied ✓",
    "footer.top": "Back to top ↑",
  },
};

/* ---------- 3. COMPÉTENCES ---------- */
const SKILLS = [
  { icon: "code", title: { fr: "Langages", en: "Languages" }, items: ["Python", "SQL", "Java", "C / C++"] },
  { icon: "brain", title: { fr: "ML & Deep Learning", en: "ML & Deep Learning" },
    items: ["scikit-learn", "XGBoost", "PyTorch", "TensorFlow / Keras", "Transformers", "CNN", "RNN / LSTM / GRU", "Transfer learning", "Hyperparameter tuning"] },
  { icon: "spark", title: { fr: "IA générative", en: "Generative AI" },
    items: ["LLM", "RAG", "LangChain", "Vector DBs", "AI agents", "OpenAI API (Realtime)"] },
  { icon: "eye", title: { fr: "Vision & NLP", en: "Vision & NLP" },
    items: ["OpenCV", "YOLO", "Object detection", "Image classification", "NER", "CamemBERT", "Embeddings"] },
  { icon: "chart", title: { fr: "Data & Analyse", en: "Data & Analytics" },
    items: ["Pandas", "NumPy", "Predictive analytics", "Clustering", "Anomaly detection", "Recommender systems", "Power BI"] },
  { icon: "server", title: { fr: "Dev & Déploiement", en: "Dev & Deployment" },
    items: ["FastAPI", "Flask", "Streamlit", "React.js", "REST APIs", "Docker", "Git / GitHub", "GitHub Actions", "pytest"] },
  { icon: "cloud", title: { fr: "Cloud & Embarqué", en: "Cloud & Embedded" },
    items: ["AWS (EC2, S3, IAM)", "Raspberry Pi", "Arduino", "Jupyter"] },
];

/* ---------- 4. EXPÉRIENCE ---------- */
const EXPERIENCE = [
  {
    date: { fr: "Juil. – Août 2026", en: "Jul. – Aug. 2026" },
    role: { fr: "Stagiaire Ingénieur IA (PFA)", en: "AI Engineering Intern" },
    org: "HB Development — Tétouan, Maroc",
    bullets: {
      fr: [
        "Assistant téléphonique IA multilingue (FR, EN, AR) qui répond aux appels en temps réel, dans le cadre du projet « Unification de la communication d'entreprise via Issabel ».",
        "Pont asynchrone entre les flux audio RTP (Issabel/Asterisk) et les WebSockets d'OpenAI Realtime pour une conversation speech-to-speech à faible latence.",
        "Système RAG sur la base de connaissances de l'entreprise pour des réponses fiables, sans hallucinations.",
      ],
      en: [
        "Multilingual (FR, EN, AR) AI phone assistant answering calls in real time, as part of an enterprise communication unification project built on Issabel.",
        "Asynchronous bridge between RTP audio streams (Issabel/Asterisk) and OpenAI Realtime WebSockets for low-latency speech-to-speech conversation.",
        "RAG system over the company knowledge base for reliable, hallucination-free answers.",
      ],
    },
    tags: ["OpenAI Realtime", "RAG", "Asterisk", "WebSockets", "asyncio"],
  },
  {
    date: { fr: "Août – Sept. 2025", en: "Aug. – Sep. 2025" },
    role: { fr: "Stagiaire Développeur IA & Web", en: "AI & Web Developer Intern" },
    org: "ESI — Université Nazi Boni, Bobo-Dioulasso, Burkina Faso",
    bullets: {
      fr: [
        "Traitement de données immobilières et modèle Random Forest de haute précision pour l'estimation des prix.",
        "API REST (Flask) exposant le modèle et automatisant les prédictions, déployée avec Docker.",
        "Documentation technique complète et veille sur les architectures IA.",
      ],
      en: [
        "Real-estate data processing and a high-accuracy Random Forest model for price estimation.",
        "Flask REST API serving the model and automating predictions, deployed with Docker.",
        "Full technical documentation and technology watch on AI architectures.",
      ],
    },
    tags: ["Random Forest", "Flask", "Docker", "REST API"],
  },
  {
    date: { fr: "Oct. 2022 – Oct. 2023", en: "Oct. 2022 – Oct. 2023" },
    role: { fr: "Chargé Sportif", en: "Sports Officer" },
    org: "AEBM — Mohammedia, Maroc",
    bullets: {
      fr: ["Organisation d'événements étudiants et coordination de bénévoles.", "Leadership terrain et gestion de projet transversale."],
      en: ["Organised student events and coordinated volunteers.", "Hands-on leadership and cross-functional project management."],
    },
    tags: ["Leadership", "Organisation"],
  },
];

/* ---------- 5. PROJETS ----------
   cat : nlp | ml | vision | genai | embedded | web
   repo : lien GitHub (laisser "" si pas public)
   demo : lien de démo en ligne (Streamlit…) — facultatif               */
const CATEGORIES = {
  llm: { fr: "LLM & IA générative", en: "LLM & GenAI" },
  mlops: { fr: "MLOps", en: "MLOps" },
  ml: { fr: "Machine learning", en: "Machine learning" },
  nlp: { fr: "NLP", en: "NLP" },
  vision: { fr: "Vision", en: "Vision" },
  embedded: { fr: "Embarqué", en: "Embedded" },
  web: { fr: "Web & Mobile", en: "Web & Mobile" },
};

const PROJECTS = [
  {
    id: "rag", cat: ["llm", "nlp"], year: "2026", featured: true,
    title: { fr: "Assistant Code du travail — RAG évalué (Maroc & France)", en: "Labour-law assistant — evaluated RAG (Morocco & France)" },
    summary: {
      fr: "Assistant qui répond aux questions sur les codes du travail marocain et français en citant les articles, 100 % local, avec chaque étape mesurée.",
      en: "Assistant answering questions on the Moroccan and French labour codes with article citations, fully local, with every stage measured.",
    },
    metric: { value: "60 %", label: { fr: "bon article en 1re position (vs 37 %)", en: "right article ranked first (vs 37%)" } },
    problem: {
      fr: "Un salarié parle de « se faire virer », la loi parle de « licenciement » : il faut retrouver le bon article malgré l'écart de vocabulaire, et ne jamais inventer de référence.",
      en: "Employees say \"get fired\", the law says \"dismissal\": the right article must be found despite the vocabulary gap, without ever inventing a reference.",
    },
    approach: {
      fr: [
        "Découpage des textes officiels en 588 (Maroc) et 4 379 (France) articles avec leur contexte hiérarchique.",
        "Six moteurs comparés : BM25, embeddings, fusion RRF, réécriture de la question et reranking par LLM.",
        "Réponses rédigées par Llama 3.2 en local (Ollama), uniquement à partir des articles retrouvés et avec citations.",
        "Jeu de 68 questions vérifiées + 10 hors sujet, Recall@k, MRR, nDCG et IC à 95 % par bootstrap.",
      ],
      en: [
        "Official texts split into 588 (Morocco) and 4,379 (France) articles with their hierarchical context.",
        "Six retrievers compared: BM25, embeddings, RRF fusion, query rewriting and LLM reranking.",
        "Answers written locally by Llama 3.2 (Ollama), only from retrieved articles and with citations.",
        "68 verified questions + 10 off-topic ones, Recall@k, MRR, nDCG and 95% bootstrap CIs.",
      ],
    },
    results: {
      fr: ["Bon article en 1re position : 60 % au Maroc (37 % sans reranking), 45 % en France (21 %).", "0 % de citation inventée au Maroc, 3 % en France.", "100 % de refus sur les questions hors sujet."],
      en: ["Right article ranked first: 60% in Morocco (37% without reranking), 45% in France (21%).", "0% invented citations in Morocco, 3% in France.", "100% refusal on off-topic questions."],
    },
    stack: ["Python", "Ollama", "Llama 3.2", "BM25", "Embeddings", "Streamlit", "pytest"],
    repo: "https://github.com/Yanis-Fadel/rag-code-travail",
  },
  {
    id: "voice", cat: ["llm", "nlp"], year: "2026", featured: true,
    title: { fr: "Agent vocal de prise de rendez-vous (FR · EN · AR)", en: "Voice agent for booking appointments (FR · EN · AR)" },
    summary: {
      fr: "Assistant vocal qui prend et annule les rendez-vous d'un cabinet médical en français, anglais et arabe, 100 % local (Whisper + Llama 3.2).",
      en: "Voice assistant that books and cancels medical appointments in French, English and Arabic, fully local (Whisper + Llama 3.2).",
    },
    metric: { value: "100 %", label: { fr: "conversations réussies en texte (LLM seul : 5 %)", en: "successful text conversations (LLM alone: 5%)" } },
    problem: {
      fr: "Un LLM seul confirme des créneaux déjà pris, oublie le nom du patient ou change d'avis en cours de route : inacceptable pour un agenda médical.",
      en: "An LLM alone confirms taken slots, forgets the patient's name or changes its mind mid-call: unacceptable for a medical schedule.",
    },
    approach: {
      fr: [
        "Le LLM comprend (sortie JSON contrainte), le code décide : vérifications, agenda SQLite, choix de la réponse.",
        "Analyseurs de dates, heures, ordinaux et noms en trois langues, tolérants aux erreurs de transcription.",
        "Transcription faster-whisper avec vocabulaire du domaine ; API FastAPI et page web avec micro.",
        "Banc de 60 conversations simulées par un faux patient, comparaison LLM seul / LLM + règles.",
      ],
      en: [
        "The LLM understands (constrained JSON output), code decides: checks, SQLite schedule, choice of reply.",
        "Date, time, ordinal and name parsers in three languages, robust to transcription errors.",
        "faster-whisper transcription with domain vocabulary; FastAPI API and web page with microphone.",
        "Benchmark of 60 conversations played by a simulated patient, LLM alone vs LLM + rules.",
      ],
    },
    results: {
      fr: ["100 % de conversations réussies contre 5 % pour le LLM seul.", "Même score en français, anglais et arabe, pour les prises comme pour les annulations.", "4,6 tours en moyenne, 3,4 s par tour sur une carte graphique de 4 Go.", "À la voix, 22 % d'erreurs de transcription tombent sur les noms et les nombres : prochaine étape, épeler le nom et récapituler la date en toutes lettres."],
      en: ["100% successful conversations vs 5% for the LLM alone.", "Same score in French, English and Arabic, for bookings and cancellations.", "4.6 turns on average, 3.4 s per turn on a 4 GB GPU.", "With voice, 22% transcription errors hit names and numbers: next step, spell the name and read the date back in words."],
    },
    stack: ["Python", "Ollama", "Llama 3.2", "faster-whisper", "FastAPI", "SQLite", "pytest"],
    media: { src: "assets/projects/agent-vocal.png", caption: { fr: "Une prise de rendez-vous complète dans l'interface web.", en: "A complete booking in the web interface." } },
    repo: "https://github.com/Yanis-Fadel/agent-vocal-rdv",
  },
  {
    id: "mlops", cat: ["mlops", "ml"], year: "2026", featured: true,
    title: { fr: "MLOps — détection de fraude surveillée", en: "MLOps — monitored fraud detection" },
    summary: {
      fr: "Chaîne complète autour d'un modèle de fraude : MLflow, API, surveillance de la dérive et réentraînement automatique champion/challenger.",
      en: "Full pipeline around a fraud model: MLflow, API, drift monitoring and automatic champion/challenger retraining.",
    },
    metric: { value: "−65 %", label: { fr: "de coût vs modèle figé", en: "cost vs static model" } },
    problem: {
      fr: "Les fraudeurs changent de méthode : un modèle figé se dégrade sans prévenir. Il faut détecter la dérive, réentraîner au bon moment et ne déployer que des modèles meilleurs.",
      en: "Fraudsters adapt: a static model silently degrades. Drift must be detected, retraining triggered at the right time, and only better models deployed.",
    },
    approach: {
      fr: [
        "24 heures de production rejouées avec dérive de concept et dérive des données simulées.",
        "Surveillance par PSI et test KS (référence à la même heure la veille) et rappel glissant.",
        "Trois stratégies comparées : figé, périodique, sur alerte avec validation champion/challenger.",
        "MLflow (suivi + registre), API FastAPI, tableau de bord Streamlit, Docker Compose, CI.",
      ],
      en: [
        "24 hours of production replayed with simulated concept and data drift.",
        "PSI and KS monitoring (same-hour-yesterday reference) plus rolling recall.",
        "Three strategies compared: static, periodic, alert-triggered with champion/challenger validation.",
        "MLflow (tracking + registry), FastAPI, Streamlit dashboard, Docker Compose, CI.",
      ],
    },
    results: {
      fr: ["Coût 5 340 contre 15 170 pour le modèle figé (−65 %).", "Fraudes détectées : 78 % contre 34 %.", "Fausses alertes de dérive : de 24/24 h à 7/24 h grâce à la référence saisonnière."],
      en: ["Cost 5,340 vs 15,170 for the static model (−65%).", "Fraud recall: 78% vs 34%.", "False drift alerts: from 24/24 h to 7/24 h with the seasonal reference."],
    },
    stack: ["MLflow", "FastAPI", "scikit-learn", "Docker", "Streamlit", "GitHub Actions"],
    repo: "https://github.com/Yanis-Fadel/mlops-fraude",
  },
  {
    id: "nlp", cat: ["nlp"], year: "2026", featured: true,
    title: { fr: "Extraction d'entités & classification de documents", en: "Entity extraction & document classification" },
    summary: {
      fr: "Fine-tuning de CamemBERT pour extraire dates, organisations, montants et personnes de documents professionnels français, puis classer leur type.",
      en: "Fine-tuned CamemBERT to extract dates, organisations, amounts and people from French business documents, then classify their type.",
    },
    metric: { value: "0,954", label: { fr: "F1 NER sur documents inédits", en: "NER F1 on unseen documents" } },
    problem: {
      fr: "Contrats, factures, rapports : les informations clés sont noyées dans le texte. Objectif : les extraire automatiquement et reconnaître le type de document.",
      en: "Contracts, invoices, reports: key information is buried in text. Goal: extract it automatically and recognise the document type.",
    },
    approach: {
      fr: [
        "Corpus synthétique de 1 460 documents annotés en BIO, complété par WikiANN (6 000 phrases) pour corriger le sur-apprentissage aux données synthétiques.",
        "Fine-tuning de CamemBERT pour la NER (DATE, ORG, MONTANT, PER).",
        "Classification par régression logistique sur entités + TF-IDF.",
        "Évaluation rigoureuse : 3 graines, sélection sur validation, IC à 95 % par bootstrap, 21 tests pytest, interface Gradio.",
      ],
      en: [
        "Synthetic corpus of 1,460 BIO-annotated documents, enriched with WikiANN (6,000 sentences) to fix overfitting to synthetic data.",
        "Fine-tuned CamemBERT for NER (DATE, ORG, AMOUNT, PER).",
        "Logistic regression classifier on entities + TF-IDF.",
        "Rigorous evaluation: 3 seeds, validation-based selection, 95% bootstrap CIs, 21 pytest tests, Gradio UI.",
      ],
    },
    results: {
      fr: ["F1 NER de 0,954 sur 28 documents réalistes jamais vus (précision 0,933, rappel 0,977).", "+32,5 points de F1 sur de vraies phrases grâce à WikiANN (0,527 → 0,852).", "96,4 % d'accuracy en classification (27/28), contre 71,4 % avec les entités seules."],
      en: ["NER F1 of 0.954 on 28 unseen realistic documents (precision 0.933, recall 0.977).", "+32.5 F1 points on real sentences thanks to WikiANN (0.527 → 0.852).", "96.4% classification accuracy (27/28), vs 71.4% with entities only."],
    },
    stack: ["PyTorch", "Hugging Face", "CamemBERT", "scikit-learn", "seqeval", "Gradio", "pytest"],
    repo: "https://github.com/Yanis-Fadel/nlp-document-classification",
  },
  {
    id: "fraud", cat: ["ml"], year: "2026", featured: true,
    title: { fr: "Détection de fraude bancaire", en: "Credit card fraud detection" },
    summary: {
      fr: "Détection de fraudes sur 284 807 transactions très déséquilibrées (0,17 % de fraudes), avec un seuil de décision optimisé selon le coût métier.",
      en: "Fraud detection on 284,807 highly imbalanced transactions (0.17% fraud), with a decision threshold tuned on business cost.",
    },
    metric: { value: "88,8 %", label: { fr: "des fraudes détectées", en: "of frauds caught" } },
    problem: {
      fr: "Avec 0,17 % de fraudes, un modèle qui dit toujours « non-fraude » obtient 99,8 % d'exactitude… et ne sert à rien. Il faut des métriques et un seuil adaptés.",
      en: "With 0.17% fraud, a model that always says \"not fraud\" scores 99.8% accuracy… and is useless. The right metrics and threshold matter.",
    },
    approach: {
      fr: ["Comparaison régression logistique / gradient boosting en validation croisée stratifiée, métrique PR-AUC.", "Choix du seuil qui minimise un coût métier (fraude manquée vs fausse alerte).", "Application Streamlit pour scorer un lot de transactions, CI GitHub Actions et tests."],
      en: ["Logistic regression vs gradient boosting with stratified cross-validation, PR-AUC metric.", "Threshold chosen to minimise a business cost (missed fraud vs false alarm).", "Streamlit app to score a batch of transactions, GitHub Actions CI and tests."],
    },
    results: {
      fr: ["Rappel de 88,8 % (87 fraudes sur 98) pour une précision de 71,9 %.", "PR-AUC 0,794 · ROC-AUC 0,971 sur le jeu de test.", "Coût divisé par 7,7 par rapport à l'absence de modèle (1 270 contre 9 800)."],
      en: ["88.8% recall (87 of 98 frauds) at 71.9% precision.", "PR-AUC 0.794 · ROC-AUC 0.971 on the test set.", "Cost reduced 7.7× compared with no model (1,270 vs 9,800)."],
    },
    stack: ["scikit-learn", "pandas", "Streamlit", "GitHub Actions", "pytest"],
    repo: "https://github.com/Yanis-Fadel/detection-fraude",
  },
  {
    id: "elec", cat: ["ml"], year: "2026", featured: true,
    title: { fr: "Prévision de consommation électrique", en: "Electricity demand forecasting" },
    summary: {
      fr: "Prévision horaire de la consommation électrique (données PJM) à partir de variables calendaires et de décalages temporels.",
      en: "Hourly electricity demand forecasting (PJM data) using calendar features and time lags.",
    },
    metric: { value: "−43 %", label: { fr: "d'erreur vs référence naïve", en: "error vs naive baseline" } },
    problem: {
      fr: "Les gestionnaires de réseau doivent anticiper la demande heure par heure pour équilibrer production et consommation.",
      en: "Grid operators need to anticipate hourly demand to balance supply and consumption.",
    },
    approach: {
      fr: ["Variables calendaires (heure, jour, saison) et décalages temporels.", "Validation temporelle (TimeSeriesSplit) pour éviter toute fuite du futur.", "Application Streamlit : courbe prévue, pic, creux et énergie totale."],
      en: ["Calendar features (hour, weekday, season) and time lags.", "Time-based validation (TimeSeriesSplit) to avoid any future leakage.", "Streamlit app: forecast curve, peak, trough and total energy."],
    },
    results: {
      fr: ["MAPE de 7,15 % contre 12,08 % pour la référence naïve.", "Erreur réduite de 43 %."],
      en: ["MAPE of 7.15% vs 12.08% for the naive baseline.", "Error reduced by 43%."],
    },
    stack: ["scikit-learn", "pandas", "Streamlit", "GitHub Actions"],
    repo: "https://github.com/Yanis-Fadel/prevision-electricite",
  },
  {
    id: "diab", cat: ["ml"], year: "2026",
    title: { fr: "Estimation du risque de diabète", en: "Diabetes risk estimation" },
    summary: {
      fr: "Modèle interprétable qui estime le risque de diabète à partir de mesures cliniques (dataset Pima), avec une application de saisie.",
      en: "Interpretable model estimating diabetes risk from clinical measurements (Pima dataset), with an input app.",
    },
    metric: { value: "0,81", label: { fr: "AUC sur le jeu de test", en: "test AUC" } },
    problem: {
      fr: "Aider au dépistage en estimant un risque à partir de quelques mesures simples, avec un modèle dont on comprend les décisions.",
      en: "Support screening by estimating risk from a few simple measurements, with a model whose decisions can be understood.",
    },
    approach: {
      fr: ["Comparaison régression logistique, random forest et gradient boosting en validation croisée.", "Traitement des valeurs manquantes codées à 0.", "Importance par permutation pour expliquer le modèle."],
      en: ["Logistic regression vs random forest vs gradient boosting with cross-validation.", "Handling missing values encoded as 0.", "Permutation importance to explain the model."],
    },
    results: {
      fr: ["Régression logistique retenue : AUC 0,844 ± 0,016 en validation croisée.", "Test : AUC 0,813, rappel 70,4 %.", "La glycémie est de loin la variable la plus importante."],
      en: ["Logistic regression selected: AUC 0.844 ± 0.016 in cross-validation.", "Test: AUC 0.813, recall 70.4%.", "Glucose is by far the most important feature."],
    },
    stack: ["scikit-learn", "pandas", "Streamlit", "pytest"],
    repo: "https://github.com/Yanis-Fadel/diabete-risque",
  },
  {
    id: "park", cat: ["vision"], year: "2025", featured: true,
    title: { fr: "ParkVision — occupation de parking par vision", en: "ParkVision — vision-based parking occupancy" },
    summary: {
      fr: "Application Java qui détecte les véhicules dans une vidéo de parking (YOLOv4 + OpenCV) et indique en temps réel les places libres, occupées ou mal utilisées.",
      en: "Java application that detects vehicles in parking-lot video (YOLOv4 + OpenCV) and shows free, occupied and badly-used spaces in real time.",
    },
    metric: { value: "100 %", label: { fr: "places bien classées sur images jamais vues (vs 97,7 %)", en: "spaces correctly classified on unseen frames (vs 97.7%)" } },
    problem: {
      fr: "Savoir en temps réel quelles places sont libres à partir d'une simple caméra, sans capteur au sol.",
      en: "Know in real time which spaces are free from a single camera, without ground sensors.",
    },
    approach: {
      fr: [
        "Détection des véhicules avec YOLOv4 (OpenCV DNN, GPU CUDA si disponible) et suppression des doublons (NMS).",
        "Places calibrées à la souris comme des polygones ; occupation calculée par intersection polygone / boîte, lissée dans le temps.",
        "Tableau de bord JavaFX (taux d'occupation, types de véhicules, alertes), comptes utilisateurs MySQL avec mots de passe hachés, Docker.",
        "Évaluation sur des images annotées à la main et mesure de la vitesse selon la taille d'entrée du réseau.",
      ],
      en: [
        "Vehicle detection with YOLOv4 (OpenCV DNN, CUDA GPU when available) and duplicate suppression (NMS).",
        "Spaces calibrated with the mouse as polygons; occupancy from polygon/box intersection, smoothed over time.",
        "JavaFX dashboard (occupancy rate, vehicle types, alerts), MySQL user accounts with hashed passwords, Docker.",
        "Evaluation on hand-labelled frames and speed measured across network input sizes.",
      ],
    },
    results: {
      fr: ["Sur la moitié test : 100 % des places bien classées, F1 « place libre » de 0,70 à 1,00.", "Seuil de confiance réglé sur une autre moitié des images : un minibus manqué est maintenant vu.", "152 ms par image sur CPU en entrée 320 px, aussi juste qu'en 608 px (540 ms).", "8 défauts de la première version corrigés (mauvaises classes, données aléatoires, mots de passe en clair…) et 21 tests."],
      en: ["On the held-out half: 100% of spaces correctly classified, free-space F1 from 0.70 to 1.00.", "Confidence threshold tuned on the other half: a missed minibus is now detected.", "152 ms per frame on CPU at 320 px input, as accurate as 608 px (540 ms).", "8 defects of the first version fixed (wrong classes, random chart data, plain-text passwords…) and 21 tests."],
    },
    stack: ["Java", "JavaFX", "OpenCV", "YOLOv4", "MySQL", "Docker", "JUnit"],
    media: { src: "assets/projects/parkvision.gif", caption: { fr: "Démo sur une vidéo libre de droits (Pexels) : les voitures sur la route sont détectées mais ne comptent pour aucune place.", en: "Demo on a royalty-free video (Pexels): cars on the road are detected but count for no space." } },
    repo: "https://github.com/Yanis-Fadel/Parkvision",
  },
  {
    id: "plant", cat: ["ml", "web"], year: "2025",
    title: { fr: "Plant Growth Predictor", en: "Plant Growth Predictor" },
    summary: {
      fr: "Application IA complète : agent de prédiction exposé via FastAPI, interface React.js, déployée avec Docker.",
      en: "Full AI application: prediction agent served with FastAPI, React.js front end, deployed with Docker.",
    },
    metric: { value: "Full-stack", label: { fr: "API + front + Docker", en: "API + front end + Docker" } },
    problem: {
      fr: "Donner aux utilisateurs des recommandations de culture fiables et quasi instantanées.",
      en: "Give users reliable, near-instant plant growth recommendations.",
    },
    approach: {
      fr: ["Modèle scikit-learn servi par une API REST FastAPI.", "Interface React.js.", "Pipeline de prédiction automatisé et conteneurisé avec Docker."],
      en: ["scikit-learn model served by a FastAPI REST API.", "React.js interface.", "Automated, Docker-containerised prediction pipeline."],
    },
    results: { fr: ["Application déployée en production avec Docker."], en: ["Application deployed to production with Docker."] },
    stack: ["FastAPI", "React.js", "scikit-learn", "Docker"],
    repo: "https://github.com/Yanis-Fadel/Plant-Growth-Predictor",
  },
  {
    id: "co2", cat: ["ml", "web"], year: "2025",
    title: { fr: "EcoPredict AI — Émissions de CO₂", en: "EcoPredict AI — CO₂ emissions" },
    summary: {
      fr: "Application web Flask qui estime instantanément les émissions de CO₂ à partir de données multi-sources.",
      en: "Flask web app giving instant CO₂ emission estimates from multi-source data.",
    },
    metric: { value: "91 %", label: { fr: "score XGBoost sur le test", en: "XGBoost test score" } },
    problem: {
      fr: "Transformer des données brutes hétérogènes en une estimation fiable et immédiate des émissions.",
      en: "Turn heterogeneous raw data into a reliable, immediate emissions estimate.",
    },
    approach: {
      fr: ["Nettoyage et fusion de plusieurs sources de données.", "Comparaison Random Forest, XGBoost et MLP.", "Intégration du meilleur modèle dans une application Flask."],
      en: ["Cleaning and merging several data sources.", "Random Forest vs XGBoost vs MLP comparison.", "Best model integrated into a Flask app."],
    },
    results: { fr: ["XGBoost atteint 91 % sur le jeu de test."], en: ["XGBoost reaches 91% on the test set."] },
    stack: ["Python", "XGBoost", "scikit-learn", "Pandas", "Flask"],
    repo: "https://github.com/Yanis-Fadel/Prediction_CO2",
  },
  {
    id: "house", cat: ["ml", "web"], year: "2025",
    title: { fr: "Estimation de prix immobiliers", en: "House price estimation" },
    summary: {
      fr: "Réalisé en stage à l'ESI : modèle Random Forest d'estimation de prix exposé par une API Flask et déployé avec Docker.",
      en: "Built during my ESI internship: Random Forest price model served by a Flask API and deployed with Docker.",
    },
    metric: { value: "API", label: { fr: "modèle servi en production", en: "model served in production" } },
    problem: {
      fr: "Automatiser l'estimation de biens immobiliers à partir de leurs caractéristiques.",
      en: "Automate property valuation from its characteristics.",
    },
    approach: {
      fr: ["Traitement et analyse des données immobilières.", "Modèle Random Forest.", "API REST Flask et conteneur Docker."],
      en: ["Real-estate data processing and analysis.", "Random Forest model.", "Flask REST API and Docker container."],
    },
    results: { fr: ["Prédictions automatisées via API, déployées avec Docker."], en: ["Automated predictions through an API, deployed with Docker."] },
    stack: ["scikit-learn", "Flask", "Docker"],
    repo: "https://github.com/Yanis-Fadel/house-price-predictor",
  },
  {
    id: "robot", cat: ["embedded"], year: "2026",
    title: { fr: "Robot mobile à commande PID", en: "PID-controlled mobile robot" },
    summary: {
      fr: "Robot différentiel Arduino qui suit une trajectoire et corrige ses écarts en temps réel grâce à une commande PID.",
      en: "Arduino differential-drive robot that follows a path and corrects deviations in real time with PID control.",
    },
    metric: { value: "PID", label: { fr: "correction en temps réel", en: "real-time correction" } },
    problem: {
      fr: "Faire suivre une trajectoire précise à un robot malgré les différences entre moteurs et les perturbations.",
      en: "Make a robot follow a precise path despite motor mismatch and disturbances.",
    },
    approach: {
      fr: ["Montage : Arduino Uno, 4 moteurs, driver L293D, encodeurs de vitesse, capteur à ultrasons.", "Commande PID à partir des mesures des encodeurs pour ajuster la vitesse des roues."],
      en: ["Build: Arduino Uno, 4 motors, L293D driver, speed encoders, ultrasonic sensor.", "PID control from encoder readings to adjust wheel speeds."],
    },
    results: { fr: ["Suivi de trajectoire plus précis grâce à la correction en boucle fermée."], en: ["More accurate path tracking thanks to closed-loop correction."] },
    stack: ["Arduino", "C/C++", "PID", "L293D", "Encoders"],
    repo: "",
  },
  {
    id: "africa", cat: ["web"], year: "2025",
    title: { fr: "AfricaLegacy — Musée virtuel 3D", en: "AfricaLegacy — 3D virtual museum" },
    summary: {
      fr: "Application mobile Flutter pour explorer le patrimoine culturel africain à travers des objets 3D interactifs.",
      en: "Flutter mobile app to explore African cultural heritage through interactive 3D objects.",
    },
    metric: { value: "iOS + Android", label: { fr: "multiplateforme", en: "cross-platform" } },
    problem: {
      fr: "Rendre le patrimoine africain accessible à tous, depuis un smartphone.",
      en: "Make African heritage accessible to everyone, from a smartphone.",
    },
    approach: {
      fr: ["Développement Flutter/Dart multiplateforme.", "UI/UX : maquettes transformées en interfaces fluides et responsives.", "Tests d'intégration et optimisation des performances."],
      en: ["Cross-platform Flutter/Dart development.", "UI/UX: mockups turned into smooth, responsive interfaces.", "Integration tests and performance optimisation."],
    },
    results: { fr: ["Expérience fluide sur Android et iOS."], en: ["Smooth experience on Android and iOS."] },
    stack: ["Flutter", "Dart", "3D", "Android Studio"],
    repo: "https://github.com/Yanis-Fadel/afrilegacy",
  },
];

/* ---------- 6. FORMATION ---------- */
const EDUCATION = [
  {
    date: "2024 – 2027",
    school: { fr: "ENSIASD — École Nationale Supérieure de l'IA et des Sciences des Données", en: "ENSIASD — National School of AI and Data Science" },
    degree: { fr: "Cycle ingénieur — Sciences des Données, Big Data et IA", en: "Engineering degree — Data Science, Big Data and AI" },
    place: { fr: "Taroudant, Maroc", en: "Taroudant, Morocco" },
  },
  {
    date: "2024",
    school: { fr: "Faculté des Sciences et Techniques (FST)", en: "Faculty of Science and Technology (FST)" },
    degree: { fr: "DEUST (Bac+2) — Mathématiques, Informatique et Physique", en: "DEUST (2-year degree) — Mathematics, Computer Science and Physics" },
    place: { fr: "Mohammedia, Maroc", en: "Mohammedia, Morocco" },
  },
  {
    date: "2022",
    school: { fr: "Lycée Privé Moderne de Toussiana", en: "Lycée Privé Moderne de Toussiana" },
    degree: { fr: "Baccalauréat scientifique — Mathématiques et Sciences", en: "Scientific baccalaureate — Mathematics and Science" },
    place: { fr: "Toussiana, Burkina Faso", en: "Toussiana, Burkina Faso" },
  },
];

/* ---------- 7. CERTIFICATIONS & ATTESTATIONS ----------
   La section n'apparaît sur le site que si cette liste contient au moins un élément.
   Pour en ajouter une, copiez ce modèle dans la liste (entre les crochets) :

  {
    date: "2026",
    title: { fr: "Nom de la certification", en: "Certification name" },
    org: "Organisme (ex. AWS, Coursera, Kaggle)",
    url: "https://lien-de-verification",        // facultatif : mettre "" si aucun
    file: "assets/certifs/mon-attestation.pdf",  // facultatif : PDF ou image dans assets/certifs/
  },
*/
const CERTIFICATIONS = [
];
