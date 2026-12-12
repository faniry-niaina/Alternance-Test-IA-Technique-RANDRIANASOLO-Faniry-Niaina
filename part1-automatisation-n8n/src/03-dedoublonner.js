// Compare chaque message aux identifiants déjà présents dans le tableau
// et aux autres messages du même lot. Un doublon ne repasse pas par l'IA.
const existants = new Set(
  $input
    .all()
    .map((row) => String(row.json.message_id ?? '').trim())
    .filter(Boolean),
);
const vusDansCeLot = new Set();

// Identifiant de secours si l'e-mail n'en a pas (empreinte simple du contenu)
const empreinte = (texte) => {
  let h = 0;
  for (const c of texte) h = (h * 31 + c.charCodeAt(0)) | 0;
  return (h >>> 0).toString(16);
};

return $('Paramètres').all().map((item) => {
  const m = { ...item.json };
  if (!m.message_id) {
    m.message_id = 'sans-id-' + empreinte(`${m.email_expediteur}|${m.date}|${m.objet}|${m.corps}`);
  }
  const dejaEnregistre = existants.has(m.message_id);
  const dejaDansLeLot = vusDansCeLot.has(m.message_id);
  vusDansCeLot.add(m.message_id);

  return {
    json: {
      ...m,
      doublon: dejaEnregistre || dejaDansLeLot,
      raison_doublon: dejaEnregistre
        ? 'identifiant déjà présent dans le tableau'
        : dejaDansLeLot
          ? 'identifiant présent deux fois dans ce lot'
          : null,
    },
    pairedItem: { item: 0 },
  };
});
