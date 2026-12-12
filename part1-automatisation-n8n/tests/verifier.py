"""Vérifie automatiquement les résultats d'une exécution n8n (sortie de `n8n execute`).

Usage : python3 verifier.py <scenario> <log d'exécution> <fichier du tableau simulé>
Scénarios : simulation, rejeu, gemini-factice
"""
import json
import sys

scenario, log_path, sheet_path = sys.argv[1:4]
log = open(log_path, encoding="utf-8").read()
execution = json.loads(log[log.index("{"):])
run = execution["data"]["resultData"]["runData"]
rows = {r["message_id"]: r for r in json.load(open(sheet_path, encoding="utf-8"))}


def sortie(noeud):
    if noeud not in run:
        return []
    return [i["json"] for r in run[noeud] for i in (r["data"]["main"][0] or [])]


doublons = sortie("Doublon ignoré")
resultats = {r["message_id"]: r for r in sortie("Résultat à valider")}
ok = True


def check(intitule, condition, detail=""):
    global ok
    ok &= bool(condition)
    print(f"{'OK  ' if condition else 'ÉCHEC'} {intitule}" + (f"  ({detail})" if detail and not condition else ""))


print(f"--- Scénario : {scenario} · statut n8n : {execution['status']}")
check("exécution n8n terminée sans erreur", execution["status"] == "success")
check("aucun nœud d'envoi dans le workflow", not any(k.lower().startswith(("gmail · envoyer", "send")) for k in run))

if scenario == "simulation":
    check("6 lignes dans le tableau (7 messages, dont 1 doublon)", len(rows) == 6, len(rows))
    check("cas 1 · Location", rows["demo-001"]["catégorie"] == "Location")
    check("cas 1 · budget et date d'entrée demandés",
          "budget" in rows["demo-001"]["informations_manquantes"] and "entrée" in rows["demo-001"]["informations_manquantes"])
    check("cas 2 · Transaction", rows["demo-002"]["catégorie"] == "Transaction")
    check("cas 2 · téléphone extrait de l'e-mail", rows["demo-002"]["téléphone"] == "06 12 34 56 78")
    check("cas 3 · Gestion", rows["demo-003"]["catégorie"] == "Gestion")
    check("cas 4 · À qualifier", rows["demo-004"]["catégorie"] == "À qualifier")
    check("cas 4 · nom absent → vide", rows["demo-004"]["nom"] is None)
    check("cas 5 · doublon détecté dans le lot", len(doublons) == 1 and "deux fois" in doublons[0]["résultat"])
    check("cas 6 · erreur IA → À vérifier, sans brouillon",
          rows["demo-006"]["statut"] == "À vérifier" and rows["demo-006"]["brouillon"] is None)
    check("cas 7 · Transaction", rows["demo-007"]["catégorie"] == "Transaction")
    check("statuts autorisés uniquement", all(r["statut"] in ("À valider", "À vérifier") for r in rows.values()))
    check("catégories autorisées uniquement",
          all(r["catégorie"] in ("Transaction", "Gestion", "Location", "À qualifier") for r in rows.values()))

elif scenario == "rejeu":
    check("toujours 6 lignes après avoir rejoué les mêmes messages", len(rows) == 6, len(rows))
    check("les 7 messages sont reconnus comme doublons", len(doublons) == 7, len(doublons))
    check("aucun appel à l'IA lors du rejeu", "Préparer la requête IA" not in run)

elif scenario == "gemini-factice":
    check("6 lignes dans le tableau", len(rows) == 6, len(rows))
    check("cas 1 · réponse valide → À valider", rows["demo-001"]["statut"] == "À valider")
    check("cas 2 · e-mail inventé par l'IA remplacé par celui de l'expéditeur",
          rows["demo-002"]["email"] == "j.morel@exemple.fr", rows["demo-002"]["email"])
    check("cas 2 · téléphone présent dans l'e-mail conservé", rows["demo-002"]["téléphone"] == "06 12 34 56 78")
    check("cas 3 · JSON entouré de ``` accepté", rows["demo-003"]["catégorie"] == "Gestion")
    check("cas 3 · téléphone inventé supprimé", rows["demo-003"]["téléphone"] is None, rows["demo-003"]["téléphone"])
    check("cas 4 · catégorie hors liste → À qualifier + À vérifier",
          rows["demo-004"]["catégorie"] == "À qualifier" and rows["demo-004"]["statut"] == "À vérifier")
    check("cas 6 · erreur HTTP 404 → conservé en À vérifier",
          rows["demo-006"]["statut"] == "À vérifier" and "échec" in rows["demo-006"]["résumé"], rows["demo-006"]["résumé"])
    check("cas 7 · brouillon avec prix → alerte et À vérifier",
          rows["demo-007"]["statut"] == "À vérifier" and "Alerte" in rows["demo-007"]["résumé"])

print("RÉSULTAT :", "tous les contrôles passent" if ok else "au moins un contrôle échoue")
sys.exit(0 if ok else 1)
