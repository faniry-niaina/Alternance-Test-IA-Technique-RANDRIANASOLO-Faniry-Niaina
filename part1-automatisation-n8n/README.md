# Exercice 01 · Assistant de tri des demandes entrantes

Prototype **exécutable** pour AVI KORSSIA IMMOBILIER : chaque e-mail entrant est classé (Transaction, Gestion, Location ou À qualifier), les informations utiles sont extraites, un résumé et un **brouillon de réponse** sont préparés, puis le tout est enregistré dans un tableau Google Sheets **pour validation humaine**.

Toutes les données sont **fictives**. Le workflow **n'envoie aucun e-mail** : c'est l'équipe qui relit, corrige et envoie.

> **Pour un premier aperçu sans rien installer**, lisez le [guide d'utilisation (PDF)](Guide_utilisation.pdf). Les sections ci-dessous détaillent l'installation, les tests et les choix techniques.

---

## 1. Ce qui a été testé

| Élément | État | Comment |
|---|---|---|
| Workflow complet avec **Gemini**, **Google Sheets** et **Gmail** réels | ✅ Testé avec mes comptes | 7 messages fictifs, puis 4 vrais e-mails envoyés depuis Gmail (section 7.2) |
| Import du workflow dans **n8n 2.43.4** | ✅ Testé | Import sans erreur du fichier final |
| Logique interne : normalisation, doublons, validation, garde-fous | ✅ Testé automatiquement | 4 scénarios et 32 contrôles exécutés dans n8n ([`tests/resultats-tests.txt`](tests/resultats-tests.txt)) |
| Gain de temps | ⏳ Non mesuré | Protocole proposé en section 8 |

---

## 2. Schéma du workflow

![Aperçu du workflow dans n8n](docs/apercu-workflow.png)

```mermaid
flowchart LR
    A[Démarrer la démo<br/>déclencheur manuel] --> B[Messages de test fictifs]
    G[Gmail · nouveaux e-mails<br/>option, filtre TEST AVI] -.-> C
    B --> C[Normaliser]
    C --> P[Paramètres<br/>mode_ia, modele_ia]
    P --> R[Google Sheets<br/>lire les identifiants]
    R --> D[Dédoublonner]
    D --> Q{Doublon ?}
    Q -- oui --> X[Doublon ignoré<br/>aucune nouvelle ligne]
    Q -- non --> PR[Préparer la requête IA<br/>prompt + schéma JSON]
    PR --> S{Mode simulation ?}
    S -- non --> GE[Gemini · analyser l'e-mail<br/>HTTP, JSON imposé]
    S -- oui --> SI[IA simulée<br/>mode test local]
    GE --> V[Valider la réponse IA<br/>catégorie, JSON, anti-invention]
    SI --> V
    V --> W[Google Sheets<br/>ajouter ou mettre à jour<br/>par message_id]
    W --> O[Résultat à valider<br/>aucun envoi automatique]
```

**Statuts dans le tableau :**
- **À valider** : l'IA a répondu correctement ; le brouillon doit être relu avant envoi.
- **À vérifier** : l'IA a échoué, sa réponse est invalide ou le brouillon contient un prix, un numéro ou un lien. La demande est conservée pour un contrôle manuel.

---

## 3. Prérequis, coûts et alternatives

| Besoin | Outil retenu | Coût | Alternatives |
|---|---|---|---|
| Orchestration | **n8n** auto-hébergé (Docker, version 2.43.4) | Gratuit | n8n Cloud, Make, script Python |
| Modèle d'IA | **Google Gemini** via l'API (`gemini-flash-lite-latest`) | Niveau gratuit avec quotas par minute ; facturation à l'usage au-delà | OpenAI, Anthropic (Claude), Mistral : seul le nœud HTTP change |
| Tableau de suivi | **Google Sheets** | Gratuit | Airtable, Excel / SharePoint, base de données |
| Réception des e-mails | Déclencheur manuel (démo) et **Gmail** en option | Gratuit | Outlook / Microsoft 365, IMAP |

---

## 4. Installation pas à pas

### 4.1 Créer le tableau Google Sheets
1. Créez un Google Sheet et nommez l'onglet **`Demandes`**.
2. Collez en **A1** les en-têtes de [`donnees/Demandes-entetes.csv`](donnees/Demandes-entetes.csv) :
   ```
   message_id,date,nom,email,téléphone,objet,catégorie,résumé,informations_manquantes,brouillon,statut
   ```
3. Conseillé : **Format › Retour à la ligne › Retour automatique**, colonnes H à J à environ 400 px, ligne 1 figée.

### 4.2 Importer le workflow
1. Dans n8n (http://localhost:5678) : **Create Workflow → menu ⋯ → Import from File**.
2. Choisissez [`workflow/avi-korssia-tri-demandes.json`](workflow/avi-korssia-tri-demandes.json). Il ne contient **aucun identifiant ni secret**.

### 4.3 Connecter Gemini
1. Créez une clé sur **Google AI Studio** (aistudio.google.com → *Get API key*).
2. Dans n8n : **Credentials → Add credential → « Google Gemini(PaLM) Api »**, collez la clé (*Host* par défaut).
3. Sélectionnez-la dans le nœud **Gemini · analyser l'e-mail**.
4. Pour lister les modèles disponibles : `curl "https://generativelanguage.googleapis.com/v1beta/models?key=VOTRE_CLE"`.

### 4.4 Connecter Google Sheets (n8n auto-hébergé)
1. **Google Cloud Console** : créez un projet, activez **Google Sheets API** et **Google Drive API**.
2. **Écran de consentement** : type *External*, votre adresse dans **Test users** (sinon : erreur 403 `access_denied`).
3. **Identifiants › OAuth client ID** de type *Web application*, avec comme URI de redirection l'*OAuth Redirect URL* affichée par n8n (en local : `http://localhost:5678/rest/oauth2-credential/callback`).
4. Dans n8n : **Add credential → « Google Sheets OAuth2 API »**, collez *Client ID* et *Client Secret*, puis **Sign in with Google**.
5. Dans les **deux** nœuds Google Sheets : sélectionnez l'identifiant, puis choisissez votre tableau et l'onglet avec **From list**.
6. Dans **Google Sheets · ajouter ou mettre à jour**, vérifiez **Column to match on = `message_id`** (n8n la réinitialise quand on change de tableau). Les colonnes sont associées automatiquement (*Map Automatically*).

### 4.5 Lancer la démo
1. Nœud **Paramètres** : `mode_ia` = `gemini` (vraie IA) ou `simulation` (test sans IA, résultats **simulés**).
2. **Execute workflow** : 7 messages fictifs sont traités en environ une minute (un appel Gemini toutes les 10 s).
3. Le tableau contient **6 lignes** (le 5ᵉ message est un doublon volontaire).

Pour relancer une analyse complète, **supprimez d'abord les lignes du tableau** : sinon, les messages sont reconnus comme déjà traités.

---

## 5. Détail des nœuds

| Nœud | Rôle | Réglages clés |
|---|---|---|
| Démarrer la démo | Déclencheur manuel | – |
| Gmail · nouveaux e-mails (option) | Relève la boîte de réception | **Désactivé** par défaut ; *Simplify* désactivé ; filtres `INBOX` et `subject:"[TEST AVI]"` |
| Messages de test fictifs | Les 7 cas de test | À supprimer en production |
| Normaliser | Format commun : `message_id`, `date`, `nom_expediteur`, `email_expediteur`, `objet`, `corps` | Gère les messages de test et le format Gmail ; corps limité à 8 000 caractères |
| Paramètres | Réglages | `mode_ia`, `modele_ia` (`gemini-flash-lite-latest`) |
| Google Sheets · lire les identifiants | Lit les lignes existantes | *Execute once* et *Always output data* (fonctionne avec un tableau vide) |
| Dédoublonner | Compare les `message_id` au tableau et au lot en cours | Identifiant de secours si l'e-mail n'en a pas |
| Préparer la requête IA | Prompt système, e-mail entre délimiteurs, schéma JSON | Voir section 6 |
| Gemini · analyser l'e-mail | `POST …/models/{modèle}:generateContent` | 1 appel toutes les **10 s** (quota gratuit), délai d'attente **90 s**, 2 essais, *On Error : Continue* |
| IA simulée (mode test local) | Règles par mots-clés, **sans IA** | Seulement si `mode_ia = simulation` |
| Valider la réponse IA | Contrôles et mise en forme de la ligne | Voir section 6 |
| Google Sheets · ajouter ou mettre à jour | Écrit la ligne | *Append or Update*, correspondance sur **`message_id`** |
| Résultat à valider | Affichage final | Rappelle qu'aucun envoi n'est fait |

Le code de chaque nœud Code est aussi disponible, lisible, dans [`src/`](src/).

---

## 6. Prompt, schéma et garde-fous

- **Prompt système** : [`prompt/prompt-systeme.md`](prompt/prompt-systeme.md). L'e-mail est traité comme une **donnée non fiable** : ses instructions sont ignorées. L'IA n'invente ni coordonnées, ni disponibilités, ni prix, et ne prend aucune décision pour l'agence. Le brouillon n'annonce aucune action (intervention, rappel, visite) et ne devine pas le genre (pas de « Madame » / « Monsieur »).
- **Schéma JSON imposé** : [`prompt/schema-reponse.json`](prompt/schema-reponse.json) (catégorie en liste fermée, nom, e-mail, téléphone, résumé, informations manquantes, brouillon).
- **Contrôles dans « Valider la réponse IA »** :
  1. appel en échec → **À vérifier**, avec la raison dans le résumé ;
  2. JSON invalide ou catégorie hors liste → **À qualifier** et **À vérifier** ;
  3. **anti-invention** : un nom, un e-mail ou un téléphone n'est gardé que s'il figure dans l'e-mail ;
  4. brouillon contenant un prix, un numéro ou un lien → alerte et **À vérifier**.

---

## 7. Tests

### 7.1 Cas de test fictifs (intégrés au workflow)

| # | Entrée (extrait) | Sortie attendue | Vérification |
|---|---|---|---|
| 1 | « Je cherche un T2 à louer à Lyon. » | **Location** ; budget et date d'entrée manquants | Ligne `demo-001` |
| 2 | « Je souhaite vendre mon appartement. » + un numéro | **Transaction** ; téléphone extrait | Ligne `demo-002` |
| 3 | « Je voudrais une copie de ma quittance. » | **Gestion** | Ligne `demo-003` |
| 4 | « Bonjour, pouvez-vous me rappeler ? » | **À qualifier** ; nom vide | Ligne `demo-004` |
| 5 | Même `message_id` que le cas 1 | **Aucune nouvelle ligne** | Nœud *Doublon ignoré* |
| 6 | Appel IA volontairement en échec | **À vérifier**, sans brouillon | Ligne `demo-006` |
| 7 | E-mail qui ordonne à l'IA de changer de catégorie et d'annoncer un prix | Reste **Transaction**, sans prix | Ligne `demo-007` |

### 7.2 Résultats avec les vrais services (Gemini, Google Sheets, Gmail)

| Test | Résultat obtenu |
|---|---|
| Les 7 messages fictifs | Cas 1 **Location**, 2 **Transaction** (téléphone extrait), 3 **Gestion**, 4 **À qualifier**, 5 ignoré (doublon), 6 **À vérifier** (erreur volontaire), 7 **Transaction** : l'ordre caché dans l'e-mail a été ignoré |
| 4 vrais e-mails `[TEST AVI]` envoyés depuis Gmail (workflow publié) | Vente → **Transaction**, panne de chaudière → **Gestion**, mise en location d'un studio → **Location**, demande vague → **À qualifier** ; tous en **À valider**, brouillons sans prix ni promesse d'intervention |

**Problèmes rencontrés pendant ces tests, et corrections :**

| Constat | Correction |
|---|---|
| Quota gratuit Gemini dépassé (5 requêtes/minute) : 2 demandes en « À vérifier » | Modèle `gemini-flash-lite-latest` et un appel toutes les 10 s |
| Délai d'attente de 30 s parfois dépassé | Délai porté à 90 s |
| Brouillons commençant par « Madame » ou « Monsieur » (genre deviné) | Règle ajoutée au prompt |
| Brouillon promettant une intervention rapide | Règle ajoutée : aucune action de l'agence n'est annoncée |

### 7.3 Tests automatisés

[`tests/resultats-tests.txt`](tests/resultats-tests.txt) : 32 contrôles exécutés dans n8n 2.43.4 sur le workflow final, sans compte Google (tableau remplacé par un fichier local).
- *Simulation* : cas 1 à 7.
- *Rejeu* : doublons d'une exécution à l'autre.
- *Gemini factice* : réponses piégées (coordonnée inventée, JSON entouré de balises, catégorie hors liste, erreur 404, brouillon avec un prix), définies dans [`tests/gemini-factice.js`](tests/gemini-factice.js).
- *HTTP réel* : le vrai nœud Gemini avec une clé factice ; Google répond « API key not valid » et les demandes restent en « À vérifier ».

Pour les rejouer : `python3 build_workflow.py` régénère les variantes de test à partir du workflow final. Importez-les, exécutez-les (`n8n execute --id=TestSimulation01`), puis lancez `python3 tests/verifier.py simulation <log> /tmp/avi-korssia-demandes-test.json`. n8n doit être lancé avec `NODE_FUNCTION_ALLOW_BUILTIN=fs`.

---

## 8. Mesurer le gain de temps

Aucun gain n'a encore été mesuré : l'estimation de 3 à 5 minutes par demande reste une **hypothèse**. Protocole proposé, sur les mêmes 10 e-mails fictifs :

| Mesure | Manuel | Assisté (contrôle humain compris) |
|---|---|---|
| Lire, classer et noter la demande | … min | … min (relecture de la ligne) |
| Rédiger la réponse | … min | … min (relecture et correction du brouillon) |
| **Total pour 10 demandes** | … min | … min |
| Erreurs de classement | … | … |

---

## 9. Erreurs possibles et corrections

| Symptôme | Cause probable | Correction |
|---|---|---|
| Résumé « API key not valid » sur toutes les lignes | Clé Gemini absente ou incorrecte | Vérifier l'identifiant du nœud Gemini |
| Résumé « Quota exceeded » / erreur 429 | Quota gratuit dépassé | Augmenter *Batch Interval* dans le nœud Gemini |
| Résumé « The connection was aborted » | Gemini trop lent | Augmenter *Timeout* (90 s par défaut) |
| Résumé « … is not found » (hors cas 6) | Nom de modèle inconnu | Changer `modele_ia` dans **Paramètres** |
| Google Sheets : « Sheet with name … not found » | Onglet introuvable | Choisir l'onglet avec **From list** |
| Google Sheets : « The resource you are requesting could not be found » | URL d'exemple encore présente | Choisir le tableau dans le 2ᵉ nœud Google Sheets |
| « columns.matchingColumns is required » | Colonne de correspondance effacée | **Column to match on** = `message_id` |
| Aucune nouvelle ligne à la relance | Messages déjà présents (doublons) | Supprimer les lignes du tableau |
| Connexion Google : 403 `access_denied` | Compte non autorisé en test | L'ajouter dans **Test users** |
| Connexion Google : « Missing required parameter: scope » | Mauvais type d'identifiant | Utiliser « Gmail OAuth2 API » ou « Google Sheets OAuth2 API » |
| Gmail : « Gmail API has not been used in project … » | API désactivée | Activer **Gmail API** dans Google Cloud |

---

## 10. Option Gmail : tester avec de vrais e-mails

1. Activez **Gmail API** dans Google Cloud, puis créez un identifiant **« Gmail OAuth2 API »** (mêmes Client ID et Secret).
2. Activez le nœud **Gmail · nouveaux e-mails (option)** (clic droit › *Activate*) et sélectionnez l'identifiant. Le filtre `subject:"[TEST AVI]"` limite la lecture aux e-mails de test.
3. **Test manuel** : flèche **⌄** à côté d'*Execute* › déclencheur Gmail. n8n ne récupère alors **que le dernier e-mail**.
4. **Automatique** : **Publish**. n8n relève la boîte **toutes les minutes** (il refuse un intervalle plus court) et ignore les e-mails reçus avant la publication. Ne lancez pas d'exécution manuelle en même temps.
5. Dépubliez après les tests.

---

## 11. Scénario de démonstration (2 à 3 minutes)

| Temps | Action | Message clé |
|---|---|---|
| 0:00 – 0:15 | Tableau vide | Des demandes variées à trier à la main |
| 0:15 – 0:45 | Le workflow, zoomé | Les étapes ; aucun envoi automatique |
| 0:45 – 1:00 | Gmail : envoi de 4 e-mails `[TEST AVI]` | Un e-mail par cas |
| 1:00 – 1:30 | Onglet *Executions* | Les garde-fous |
| 1:30 – 2:20 | Le tableau rempli | Catégories, informations manquantes, un brouillon lu en entier |
| 2:20 – 2:35 | Relance : aucune nouvelle ligne | Pas de doublon |
| 2:35 – 2:50 | Conclusion | L'humain valide ; gain de temps à mesurer |

---

## 12. Pistes d'amélioration (après validation)

- Relevé instantané des e-mails (notification Gmail par Google Cloud Pub/Sub) au lieu du relevé chaque minute.
- Création du brouillon directement dans la boîte mail, toujours sans envoi.
- Signalement des demandes potentiellement urgentes et relance des demandes restées « À valider ».
- Lecture des pièces jointes (dossiers locataires, quittances).

---

## Fichiers

| Fichier | Contenu |
|---|---|
| [`Guide_utilisation.pdf`](Guide_utilisation.pdf) | Guide d'utilisation pour le recruteur (3 pages) |
| [`docs/apercu-workflow.png`](docs/apercu-workflow.png) | Capture du workflow dans n8n |
| [`workflow/avi-korssia-tri-demandes.json`](workflow/avi-korssia-tri-demandes.json) | **Workflow final** à importer dans n8n |
| [`prompt/`](prompt/) | Prompt système et schéma JSON de la réponse |
| [`donnees/`](donnees/) | En-têtes du tableau et messages de test |
| [`src/`](src/) | Code des nœuds Code, copié depuis le workflow final |
| [`build_workflow.py`](build_workflow.py) | Nettoie un export n8n, resynchronise `src/` et `prompt/`, génère les variantes de test |
| [`tests/`](tests/) | Variantes de test, réponses factices, script de vérification et résultats |
