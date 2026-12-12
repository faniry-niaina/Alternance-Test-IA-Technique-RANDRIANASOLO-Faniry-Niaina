// Met chaque e-mail au même format, qu'il vienne des messages de test
// ou du déclencheur Gmail (option « Simplify » désactivée ou activée).
const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;

const lireDate = (brute) => {
  if (brute === undefined || brute === null || brute === '') return null;
  const valeur = /^\d+$/.test(String(brute)) ? Number(brute) : brute; // Gmail : internalDate en millisecondes
  const d = new Date(valeur);
  return isNaN(d.getTime()) ? null : d.toISOString();
};

return $input.all().map((item) => {
  const m = item.json;
  const expediteur = m.expediteur ?? m.from?.text ?? m.From ?? '';
  const gmailFrom = m.from?.value?.[0];

  const email = (gmailFrom?.address ?? String(expediteur).match(EMAIL_RE)?.[0] ?? '').trim().toLowerCase() || null;
  let nom = (gmailFrom?.name ?? String(expediteur).replace(/<[^>]*>/g, '').replace(/"/g, '')).trim();
  if (!nom || nom.includes('@')) nom = null;

  const corps = String(m.corps ?? m.text ?? m.textPlain ?? m.snippet ?? '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, 8000); // limite de sécurité : un e-mail très long n'est pas envoyé en entier à l'IA

  return {
    json: {
      message_id: String(m.message_id ?? m.id ?? '').trim() || null,
      date: lireDate(m.date ?? m.internalDate),
      nom_expediteur: nom,
      email_expediteur: email,
      objet: String(m.objet ?? m.subject ?? m.Subject ?? '').trim(),
      corps,
      test_forcer_erreur_ia: m.test_forcer_erreur_ia === true,
    },
  };
});
