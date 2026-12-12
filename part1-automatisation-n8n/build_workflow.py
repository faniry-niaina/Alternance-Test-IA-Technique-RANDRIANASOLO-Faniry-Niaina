"""Outils autour du workflow final (workflow/avi-korssia-tri-demandes.json).

    python3 build_workflow.py            # resynchronise src/ et prompt/, puis génère les variantes de test
    python3 build_workflow.py --clean F  # nettoie un export n8n F pour le dépôt public, puis fait de même

Le fichier workflow/avi-korssia-tri-demandes.json est la référence : c'est le workflow
utilisé pour la démonstration. Les fichiers de src/ sont des copies lisibles de ses
nœuds Code, et les variantes de tests/ en dérivent (Google Sheets et Gemini simulés).
"""
import copy
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).parent
WORKFLOW = ROOT / "workflow" / "avi-korssia-tri-demandes.json"
SHEET_PLACEHOLDER = "https://docs.google.com/spreadsheets/d/COLLER_ICI_L_IDENTIFIANT_DU_TABLEAU/edit"
GMAIL_SEARCH = 'subject:"[TEST AVI]"'

CODE_NODES = {
    "Messages de test fictifs": "01-messages-fictifs.js",
    "Normaliser": "02-normaliser.js",
    "Dédoublonner": "03-dedoublonner.js",
    "Préparer la requête IA": "04-preparer-requete.js",
    "IA simulée (mode test local)": "05-ia-simulee.js",
    "Valider la réponse IA": "06-valider.js",
}


def node(wf, name):
    return next(n for n in wf["nodes"] if n["name"] == name)


def clean(export):
    """Retire d'un export n8n ce qui est propre au compte de l'auteur."""
    wf = copy.deepcopy(export)
    for key in ("id", "versionId", "active", "meta", "pinData", "shared", "tags", "nodeGroups"):
        wf.pop(key, None)
    wf["pinData"] = {}
    for n in wf["nodes"]:
        n.pop("credentials", None)          # identifiants à reconnecter par l'utilisateur
        n.pop("webhookId", None)
        p = n["parameters"]
        if n["type"] == "n8n-nodes-base.googleSheets":
            p["documentId"] = {"__rl": True, "value": SHEET_PLACEHOLDER, "mode": "url"}
            p["sheetName"] = {"__rl": True, "value": "Demandes", "mode": "name"}
        if n["type"] == "n8n-nodes-base.gmailTrigger":
            # sécurité : seuls les e-mails de test sont lus, jamais toute la boîte de réception
            p.setdefault("filters", {})["q"] = GMAIL_SEARCH
            n["disabled"] = True            # option : à activer volontairement
    return wf


def sync_sources(wf):
    """Copie le code des nœuds dans src/ et le prompt dans prompt/."""
    for name, file in CODE_NODES.items():
        (ROOT / "src" / file).write_text(node(wf, name)["parameters"]["jsCode"], encoding="utf-8")
    code = node(wf, "Préparer la requête IA")["parameters"]["jsCode"]
    prompt = re.search(r"const SYSTEM_PROMPT = `([\s\S]*?)`;", code).group(1)
    (ROOT / "prompt" / "prompt-systeme.md").write_text(
        "# Prompt système du modèle d’IA\n\n"
        "Utilisé dans le nœud **Préparer la requête IA** (champ `systemInstruction` de l’appel Gemini).\n"
        "Le message de l’utilisateur contient l’e-mail placé entre `<<<DEBUT_EMAIL` et `FIN_EMAIL>>>`.\n\n"
        "```text\n" + prompt + "\n```\n\n"
        "La réponse est contrainte par le schéma [`schema-reponse.json`](schema-reponse.json) "
        "(`responseMimeType: application/json` + `responseSchema`).\n",
        encoding="utf-8",
    )


# ---------- variantes de test (Google Sheets et Gemini simulés par un fichier local) ----------
MOCK = "/tmp/avi-korssia-demandes-test.json"
MOCK_READ = f"""const fs = require('fs');
const rows = fs.existsSync('{MOCK}') ? JSON.parse(fs.readFileSync('{MOCK}', 'utf8')) : [];
return rows.length ? rows.map((r) => ({{ json: r }})) : [{{ json: {{}} }}];"""
MOCK_UPSERT = f"""const fs = require('fs');
const rows = fs.existsSync('{MOCK}') ? JSON.parse(fs.readFileSync('{MOCK}', 'utf8')) : [];
for (const it of $input.all()) {{
  const i = rows.findIndex((r) => r.message_id === it.json.message_id);
  if (i >= 0) rows[i] = it.json; else rows.push(it.json);
}}
fs.writeFileSync('{MOCK}', JSON.stringify(rows, null, 2));
return $input.all();"""
FAKE_GEMINI = (ROOT / "tests" / "gemini-factice.js").read_text(encoding="utf-8") if (ROOT / "tests" / "gemini-factice.js").exists() else None


def variant(wf, wid, mode_ia, fake_gemini):
    w = copy.deepcopy(wf)
    w["id"] = wid
    for n in w["nodes"]:
        if n["name"] == "Paramètres":
            n["parameters"]["assignments"]["assignments"][0]["value"] = mode_ia
        if n["name"] == "Google Sheets · lire les identifiants":
            n.update(type="n8n-nodes-base.code", typeVersion=2, parameters={"jsCode": MOCK_READ})
        if n["name"] == "Google Sheets · ajouter ou mettre à jour":
            n.update(type="n8n-nodes-base.code", typeVersion=2, parameters={"jsCode": MOCK_UPSERT})
        if n["name"] == "Gemini · analyser l'e-mail":
            n["parameters"].get("options", {}).pop("batching", None)  # pas d'attente en test
            if fake_gemini:
                for k in ("retryOnFail", "maxTries", "waitBetweenTries", "onError"):
                    n.pop(k, None)
                n.update(type="n8n-nodes-base.code", typeVersion=2,
                         parameters={"jsCode": FAKE_GEMINI, "mode": "runOnceForEachItem"})
    w["name"] += f" [TEST {mode_ia}{' + Gemini factice' if fake_gemini else ''}]"
    return w


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "--clean":
        export = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))
        WORKFLOW.write_text(json.dumps(clean(export), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print("workflow nettoyé →", WORKFLOW.relative_to(ROOT))
    wf = json.loads(WORKFLOW.read_text(encoding="utf-8"))
    sync_sources(wf)
    tests = ROOT / "tests"
    for wid, (mode, fake) in {"TestSimulation01": ("simulation", False), "TestGeminiFake1": ("gemini", True)}.items():
        (tests / f"{wid}.json").write_text(json.dumps(variant(wf, wid, mode, fake), ensure_ascii=False, indent=2) + "\n")
    print("src/, prompt/ et tests/ synchronisés avec le workflow final")
