# Test technique — Alternance Intelligence Artificielle · AVI KORSSIA IMMOBILIER

Candidat : **RANDRIANASOLO Faniry Niaina** · Epitech Lyon, Bachelor Intelligence Artificielle & Data

Ce dépôt contient le code et la documentation des deux exercices du test. Le dossier de candidature (PDF), la vidéo motion design et la vidéo de démonstration du prototype sont joints à l'e-mail de candidature.

## Accès rapide

| Je veux… | Fichier |
|---|---|
| Comprendre et lancer le prototype | [Guide d'utilisation (PDF)](part1-automatisation-n8n/Guide_utilisation.pdf) |
| Importer le workflow dans n8n | [`avi-korssia-tri-demandes.json`](part1-automatisation-n8n/workflow/avi-korssia-tri-demandes.json) |
| Voir le prompt de l'IA | [`prompt-systeme.md`](part1-automatisation-n8n/prompt/prompt-systeme.md) |
| Voir les résultats des tests | [`resultats-tests.txt`](part1-automatisation-n8n/tests/resultats-tests.txt) et [section 7 du README](part1-automatisation-n8n/README.md#7-tests) |
| Lire la documentation de l'exercice 01 | [`part1-automatisation-n8n/README.md`](part1-automatisation-n8n/README.md) |
| Lire la documentation de l'exercice 02 | [`part2-video-motion-design/README.md`](part2-video-motion-design/README.md) |
| Lire les choix créatifs de la vidéo | [Note sur la vidéo (PDF)](part2-video-motion-design/docs/Exercice-02-Note-video-motion-design.pdf) |

## Arborescence

```
├── part1-automatisation-n8n/          Exercice 01 · prototype d'automatisation
│   ├── Guide_utilisation.pdf          guide pas à pas (installation, 3 scénarios, erreurs)
│   ├── README.md                      documentation technique complète
│   ├── docs/                          capture du workflow dans n8n
│   ├── workflow/                      workflow n8n final, à importer
│   ├── prompt/                        prompt système et schéma JSON de la réponse
│   ├── donnees/                       en-têtes du tableau et messages de test fictifs
│   ├── src/                           code des nœuds Code, lisible séparément
│   ├── tests/                         variantes de test, vérification automatique, résultats
│   └── build_workflow.py              outils : nettoyage de l'export, synchronisation, tests
│
└── part2-video-motion-design/         Exercice 02 · vidéo motion design (Remotion)
    ├── README.md                      lancer l'aperçu, modifier, exporter
    ├── docs/                          note sur les choix créatifs et les outils
    ├── src/                           scènes, composants, illustrations, transitions
    └── public/                        logo officiel, polices (licence SIL OFL)
```

## Exercice 01 — Tri des demandes entrantes

![Aperçu du workflow dans n8n](part1-automatisation-n8n/docs/apercu-workflow.png)

- **Ce que fait le prototype :** chaque e-mail est classé (Transaction, Gestion, Location ou À qualifier) par **Google Gemini**, les informations utiles sont extraites, un résumé et un brouillon de réponse sont préparés, puis la demande est enregistrée dans **Google Sheets** au statut « À valider ». Orchestration avec **n8n**.
- **Garde-fous :** aucun envoi automatique ; e-mail traité comme une donnée et non comme une instruction ; réponse de l'IA vérifiée ; coordonnées inventées supprimées ; doublons ignorés ; toute erreur conservée en « À vérifier ».
- **Testé :** de bout en bout avec Gemini, Google Sheets et Gmail réels (7 messages fictifs et 4 vrais e-mails correctement classés), plus 32 contrôles automatiques dans n8n 2.43.4.
- **Limites :** prototype local ; quota gratuit de Gemini (un appel toutes les 10 s) ; relevé Gmail une fois par minute ; gain de temps encore à mesurer.
- Données entièrement fictives.

📄 Documentation complète : [`part1-automatisation-n8n/README.md`](part1-automatisation-n8n/README.md)

## Exercice 02 — Vidéo motion design

- **Format :** 1080 × 1920, 30 FPS, 33 secondes, MP4.
- **Choix créatifs :** une direction « Le Trait ». Une ligne fine, comme sur un plan d'architecte, relie les scènes et rappelle l'élégance du logo, dans la palette imposée (bleu nuit #09072E, bordeaux #7A1E26, blanc, crème).
- **Outils :** Remotion (React / TypeScript), illustrations vectorielles animées, polices sous licence SIL OFL, musique libre de droits (Pixabay, non incluse dans le dépôt).
- **Contenus :** uniquement le nom de l'agence, ses trois activités (Transaction · Gestion · Location) et des informations du site officiel. Aucun avis, chiffre ou prestation inventé.

📄 Documentation complète : [`part2-video-motion-design/README.md`](part2-video-motion-design/README.md)
